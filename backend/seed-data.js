const pg = require('pg');
const restaurants = require('./seed-restaurants');
require('dotenv').config();

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

async function seed() {
  try {
    console.log('🔥 Seeding 50 Texas BBQ restaurants...');
    
    let count = 0;
    for (const r of restaurants) {
      await pool.query(
        'INSERT INTO restaurants (name, city, google_rating, google_review_count) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING',
        [r.name, r.city, r.google_rating, r.google_review_count]
      );
      count++;
    }
    
    console.log(`✅ Seeded ${count} restaurants`);
    
    // Verify
    const result = await pool.query('SELECT COUNT(*) as count FROM restaurants');
    console.log(`📊 Total restaurants in DB: ${result.rows[0].count}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding:', error);
    process.exit(1);
  }
}

seed();
