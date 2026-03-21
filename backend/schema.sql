-- BBQ Screener PostgreSQL Schema
CREATE TABLE IF NOT EXISTS restaurants (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(2) DEFAULT 'TX',
  google_rating FLOAT,
  google_review_count INT DEFAULT 0,
  google_maps_url TEXT,
  description TEXT,
  platform_votes INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  trending_score FLOAT DEFAULT 0,
  trending_direction VARCHAR(10) DEFAULT 'neutral' -- 'up', 'down', 'neutral'
);

CREATE TABLE IF NOT EXISTS votes (
  id SERIAL PRIMARY KEY,
  restaurant_id INT NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  email_hash VARCHAR(64) NOT NULL,
  vote_month VARCHAR(7) NOT NULL, -- YYYY-MM format
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(restaurant_id, email_hash, vote_month)
);

CREATE TABLE IF NOT EXISTS vote_history (
  id SERIAL PRIMARY KEY,
  restaurant_id INT NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  platform_votes INT,
  google_rating FLOAT,
  trending_score FLOAT,
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ads (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  advertiser_name VARCHAR(255) NOT NULL,
  advertiser_email VARCHAR(255) NOT NULL,
  image_url TEXT,
  link_url TEXT,
  ad_type VARCHAR(50), -- 'sidebar', 'homepage_sponsor'
  position INT,
  active BOOLEAN DEFAULT true,
  start_date TIMESTAMP,
  end_date TIMESTAMP,
  cost_monthly FLOAT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_restaurants_city ON restaurants(city);
CREATE INDEX idx_restaurants_trending_score ON restaurants(trending_score DESC);
CREATE INDEX idx_votes_restaurant_id ON votes(restaurant_id);
CREATE INDEX idx_votes_vote_month ON votes(vote_month);
CREATE INDEX idx_vote_history_restaurant_id ON vote_history(restaurant_id);
