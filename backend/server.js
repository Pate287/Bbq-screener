const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const pg = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// PostgreSQL connection pool
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

// Utility: Hash email for voting verification
function hashEmail(email) {
  return crypto.createHash('sha256').update(email.toLowerCase()).digest('hex');
}

// Utility: Get current month in YYYY-MM format
function getCurrentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

// Utility: Calculate trending score with decay
async function calculateTrendingScores() {
  const query = `
    UPDATE restaurants r SET
      trending_score = (
        SELECT 
          (COALESCE(r2.platform_votes, 0) * 1.0) +
          (COALESCE(r2.google_review_count, 0) * 0.1) +
          (COALESCE(r2.google_rating, 0) * 5)
        FROM restaurants r2 WHERE r2.id = r.id
      ),
      trending_direction = CASE
        WHEN (SELECT COUNT(*) FROM votes WHERE restaurant_id = r.id AND vote_month = $1) > 
             (SELECT COUNT(*) FROM vote_history WHERE restaurant_id = r.id AND recorded_at > NOW() - INTERVAL '7 days') THEN 'up'
        ELSE 'down'
      END
  `;
  
  await pool.query(query, [getCurrentMonth()]);
}

// GET /api/restaurants - Get top 25 restaurants
app.get('/api/restaurants', async (req, res) => {
  try {
    await calculateTrendingScores();
    
    const query = `
      SELECT id, name, city, google_rating, platform_votes, trending_score, trending_direction
      FROM restaurants
      ORDER BY trending_score DESC
      LIMIT 25
    `;
    
    const result = await pool.query(query);
    res.json({
      success: true,
      data: result.rows,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/restaurants/:id - Get single restaurant details
app.get('/api/restaurants/:id', async (req, res) => {
  try {
    const query = `
      SELECT * FROM restaurants WHERE id = $1
    `;
    
    const result = await pool.query(query, [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Restaurant not found' });
    }
    
    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching restaurant:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/restaurants/city/:city - Get restaurants by city
app.get('/api/restaurants/city/:city', async (req, res) => {
  try {
    const query = `
      SELECT id, name, city, google_rating, platform_votes, trending_score
      FROM restaurants
      WHERE city ILIKE $1
      ORDER BY trending_score DESC
    `;
    
    const result = await pool.query(query, [req.params.city]);
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching by city:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/vote - Vote for a restaurant
app.post('/api/vote', async (req, res) => {
  const { restaurant_id, email } = req.body;
  
  if (!restaurant_id || !email) {
    return res.status(400).json({ success: false, error: 'Missing restaurant_id or email' });
  }
  
  try {
    const email_hash = hashEmail(email);
    const vote_month = getCurrentMonth();
    
    // Check if user already voted for this restaurant this month
    const checkQuery = `
      SELECT id FROM votes 
      WHERE restaurant_id = $1 AND email_hash = $2 AND vote_month = $3
    `;
    const existing = await pool.query(checkQuery, [restaurant_id, email_hash, vote_month]);
    
    if (existing.rows.length > 0) {
      return res.status(400).json({ 
        success: false, 
        error: 'You have already voted for this restaurant this month'
      });
    }
    
    // Insert vote
    const insertQuery = `
      INSERT INTO votes (restaurant_id, email_hash, vote_month)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    await pool.query(insertQuery, [restaurant_id, email_hash, vote_month]);
    
    // Update restaurant vote count
    const updateQuery = `
      UPDATE restaurants 
      SET platform_votes = platform_votes + 1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING platform_votes
    `;
    const result = await pool.query(updateQuery, [restaurant_id]);
    
    // Record vote history snapshot
    const historyQuery = `
      INSERT INTO vote_history (restaurant_id, platform_votes)
      SELECT id, platform_votes FROM restaurants WHERE id = $1
    `;
    await pool.query(historyQuery, [restaurant_id]);
    
    res.json({ 
      success: true, 
      message: 'Vote recorded', 
      new_vote_count: result.rows[0].platform_votes 
    });
  } catch (error) {
    console.error('Error recording vote:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/cities - Get list of cities with restaurant counts
app.get('/api/cities', async (req, res) => {
  try {
    const query = `
      SELECT DISTINCT city, COUNT(*) as count
      FROM restaurants
      GROUP BY city
      ORDER BY count DESC
    `;
    
    const result = await pool.query(query);
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching cities:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/health - Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'healthy' });
});

// POST /api/ads - Submit ad inquiry (admin should verify/approve)
app.post('/api/ads', async (req, res) => {
  const { title, description, advertiser_name, advertiser_email, ad_type } = req.body;
  
  if (!title || !advertiser_name || !advertiser_email || !ad_type) {
    return res.status(400).json({ success: false, error: 'Missing required fields' });
  }
  
  try {
    const query = `
      INSERT INTO ads (title, description, advertiser_name, advertiser_email, ad_type, active)
      VALUES ($1, $2, $3, $4, $5, false)
      RETURNING id
    `;
    
    const result = await pool.query(query, [title, description, advertiser_name, advertiser_email, ad_type]);
    res.json({ 
      success: true, 
      message: 'Ad submitted for review',
      ad_id: result.rows[0].id
    });
  } catch (error) {
    console.error('Error submitting ad:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /api/ads - Get active ads
app.get('/api/ads', async (req, res) => {
  try {
    const query = `
      SELECT id, title, image_url, link_url, ad_type
      FROM ads
      WHERE active = true AND (end_date IS NULL OR end_date > NOW())
      ORDER BY created_at DESC
    `;
    
    const result = await pool.query(query);
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching ads:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`BBQ Screener API running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
