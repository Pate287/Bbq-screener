const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// SQLite database (stored in /tmp for Vercel)
const dbPath = process.env.DB_PATH || path.join('/tmp', 'bbq-screener.db');
const db = new sqlite3.Database(dbPath);

// Initialize database
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS restaurants (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT DEFAULT 'TX',
      google_rating REAL,
      google_review_count INTEGER DEFAULT 0,
      google_maps_url TEXT,
      description TEXT,
      platform_votes INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      trending_score REAL DEFAULT 0,
      trending_direction TEXT DEFAULT 'neutral'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS votes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      restaurant_id INTEGER NOT NULL REFERENCES restaurants(id),
      email_hash TEXT NOT NULL,
      vote_month TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(restaurant_id, email_hash, vote_month)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS vote_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      restaurant_id INTEGER NOT NULL REFERENCES restaurants(id),
      platform_votes INTEGER,
      google_rating REAL,
      trending_score REAL,
      recorded_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS ads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      advertiser_name TEXT NOT NULL,
      advertiser_email TEXT NOT NULL,
      image_url TEXT,
      link_url TEXT,
      ad_type TEXT,
      position INTEGER,
      active BOOLEAN DEFAULT 1,
      start_date DATETIME,
      end_date DATETIME,
      cost_monthly REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed restaurants if empty
  db.get('SELECT COUNT(*) as count FROM restaurants', (err, row) => {
    if (!err && row.count === 0) {
      const restaurants = require('./seed-restaurants');
      const stmt = db.prepare(
        'INSERT INTO restaurants (name, city, google_rating, google_review_count) VALUES (?, ?, ?, ?)'
      );
      restaurants.forEach(r => {
        stmt.run([r.name, r.city, r.google_rating, r.google_review_count]);
      });
      stmt.finalize();
      console.log('✅ Seeded 50 restaurants');
    }
  });
});

function hashEmail(email) {
  return crypto.createHash('sha256').update(email.toLowerCase()).digest('hex');
}

function getCurrentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

// GET /api/restaurants
app.get('/api/restaurants', (req, res) => {
  db.all(
    `SELECT id, name, city, google_rating, platform_votes, trending_score, trending_direction
     FROM restaurants ORDER BY trending_score DESC LIMIT 25`,
    (err, rows) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      res.json({ success: true, data: rows || [], timestamp: new Date().toISOString() });
    }
  );
});

// GET /api/restaurants/:id
app.get('/api/restaurants/:id', (req, res) => {
  db.get('SELECT * FROM restaurants WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
    if (!row) {
      return res.status(404).json({ success: false, error: 'Restaurant not found' });
    }
    res.json({ success: true, data: row });
  });
});

// GET /api/restaurants/city/:city
app.get('/api/restaurants/city/:city', (req, res) => {
  db.all(
    `SELECT id, name, city, google_rating, platform_votes, trending_score
     FROM restaurants WHERE city LIKE ? ORDER BY trending_score DESC`,
    [`%${req.params.city}%`],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      res.json({ success: true, data: rows || [] });
    }
  );
});

// POST /api/vote
app.post('/api/vote', (req, res) => {
  const { restaurant_id, email } = req.body;

  if (!restaurant_id || !email) {
    return res.status(400).json({ success: false, error: 'Missing restaurant_id or email' });
  }

  const email_hash = hashEmail(email);
  const vote_month = getCurrentMonth();

  // Check existing vote
  db.get(
    'SELECT id FROM votes WHERE restaurant_id = ? AND email_hash = ? AND vote_month = ?',
    [restaurant_id, email_hash, vote_month],
    (err, row) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }

      if (row) {
        return res.status(400).json({
          success: false,
          error: 'You have already voted for this restaurant this month'
        });
      }

      // Insert vote
      db.run(
        'INSERT INTO votes (restaurant_id, email_hash, vote_month) VALUES (?, ?, ?)',
        [restaurant_id, email_hash, vote_month],
        function(err) {
          if (err) {
            return res.status(500).json({ success: false, error: err.message });
          }

          // Update vote count
          db.run(
            'UPDATE restaurants SET platform_votes = platform_votes + 1, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [restaurant_id],
            (err) => {
              if (err) {
                return res.status(500).json({ success: false, error: err.message });
              }

              // Record history
              db.run(
                'INSERT INTO vote_history (restaurant_id, platform_votes) SELECT id, platform_votes FROM restaurants WHERE id = ?',
                [restaurant_id],
                (err) => {
                  db.get('SELECT platform_votes FROM restaurants WHERE id = ?', [restaurant_id], (err, row) => {
                    res.json({
                      success: true,
                      message: 'Vote recorded',
                      new_vote_count: row?.platform_votes || 0
                    });
                  });
                }
              );
            }
          );
        }
      );
    }
  );
});

// GET /api/cities
app.get('/api/cities', (req, res) => {
  db.all(
    'SELECT DISTINCT city, COUNT(*) as count FROM restaurants GROUP BY city ORDER BY count DESC',
    (err, rows) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      res.json({ success: true, data: rows || [] });
    }
  );
});

// GET /api/health
app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'healthy' });
});

// POST /api/ads
app.post('/api/ads', (req, res) => {
  const { title, description, advertiser_name, advertiser_email, ad_type } = req.body;

  if (!title || !advertiser_name || !advertiser_email || !ad_type) {
    return res.status(400).json({ success: false, error: 'Missing required fields' });
  }

  db.run(
    'INSERT INTO ads (title, description, advertiser_name, advertiser_email, ad_type, active) VALUES (?, ?, ?, ?, ?, 0)',
    [title, description, advertiser_name, advertiser_email, ad_type],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      res.json({ success: true, message: 'Ad submitted for review', ad_id: this.lastID });
    }
  );
});

// GET /api/ads
app.get('/api/ads', (req, res) => {
  db.all(
    `SELECT id, title, image_url, link_url, ad_type FROM ads
     WHERE active = 1 AND (end_date IS NULL OR end_date > datetime('now'))
     ORDER BY created_at DESC`,
    (err, rows) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      res.json({ success: true, data: rows || [] });
    }
  );
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`BBQ Screener API running on port ${PORT}`);
  console.log(`Database: ${dbPath}`);
});

module.exports = app;
