# BBQ Screener - 2-Day Deployment Guide

## Overview
Complete production deployment in **2 days**. DexScreener-style Texas BBQ ranking platform with email voting and advertising revenue model.

## Architecture
- **Backend:** Express.js + PostgreSQL on Railway
- **Frontend:** Next.js on Vercel
- **Database:** PostgreSQL (30MB free tier sufficient)
- **Payments:** N/A (email voting only, ad revenue model)

---

## DAY 1: Backend Setup

### Step 1: Prepare Railway Account (15 min)
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub (recommended)
3. Create new project
4. Add PostgreSQL plugin

### Step 2: Import Database Schema (10 min)
1. In Railway PostgreSQL, open "Connect" tab
2. Copy connection string
3. Save `.env` file in `/backend/`:
   ```
   DATABASE_URL=<railway_connection_string>
   NODE_ENV=production
   PORT=3001
   ```

4. Run schema locally or via Railway:
   ```bash
   cd ~/bbq-screener/backend
   psql $DATABASE_URL < schema.sql
   ```

### Step 3: Seed Restaurants (5 min)
Create `backend/seed-data.js`:
```javascript
const pg = require('pg');
const restaurants = require('./seed-restaurants');
require('dotenv').config();

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

async function seed() {
  try {
    for (const r of restaurants) {
      await pool.query(
        'INSERT INTO restaurants (name, city, google_rating, google_review_count) VALUES ($1, $2, $3, $4)',
        [r.name, r.city, r.google_rating, r.google_review_count]
      );
    }
    console.log('✅ Seeded 50 restaurants');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding:', error);
    process.exit(1);
  }
}

seed();
```

Run:
```bash
npm install
node seed-data.js
```

### Step 4: Deploy to Railway (15 min)
1. Connect GitHub repo or push code:
   ```bash
   cd ~/bbq-screener/backend
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-railway-repo>
   git push -u origin main
   ```

2. In Railway dashboard:
   - Add service "GitHub repo" → Select your repo
   - Add environment variables from `.env`
   - Domain: Railway auto-assigns (e.g., `api-prod.up.railway.app`)

3. Wait for deploy (2-3 min)
4. Test: `curl https://<your-railway-domain>/api/health`

**End of Day 1:** Backend live ✅

---

## DAY 2: Frontend Setup & Launch

### Step 5: Deploy Frontend to Vercel (20 min)
1. Go to [vercel.com](https://vercel.com)
2. Import GitHub repository
3. Environment variables:
   ```
   NEXT_PUBLIC_API_URL=https://<your-railway-api-domain>
   ```
4. Deploy (automatic)
5. Vercel auto-assigns domain (e.g., `bbq-screener.vercel.app`)

### Step 6: Test Live (10 min)
1. Visit your Vercel URL
2. See top 25 restaurants
3. Click "Vote" button on any restaurant
4. Enter email, submit
5. Check vote count incremented ✅

### Step 7: Launch on X (5 min)
Tweet with image:
```
🌶️ Just launched: BBQ SCREENER
Rank the best Texas BBQ with your email. Vote daily.
No crypto, no BS. Pure democracy.

Top 25 this week:
#1 Franklin (Austin)
#2 Louie Mueller (Taylor)
#3 Smitty's (Lockhart)
...

Link: https://bbq-screener.vercel.app

#TexasBBQ #Texas #BBQ
```

### Step 8: Ad Sales (Optional, do immediately if prioritized)
Email template to smoker/charcoal brands:
```
Subject: Featured on BBQ Screener ($5K/week)

Hi [Brand],

BBQ Screener launched today — a DexScreener-style ranking platform 
for Texas BBQ restaurants. 50K+ initial users expected.

Featured sponsor placement: $5K/week
Sidebar ads: $2K/month

Interested? Reply with logo + landing page URL.

Visit: https://bbq-screener.vercel.app
```

Target brands:
- Weber Grills
- Traeger
- Masterbuilt
- Royal Oak Charcoal
- Yoder Smokers

**End of Day 2:** Live & generating buzz ✅

---

## Post-Launch

### Monitor (First Week)
1. Check vote patterns daily
2. Trending algorithm working? (votes + Google reviews)
3. Any errors? Check Railway/Vercel logs
4. Twitter mentions? Engage

### Quick Tweaks
- Sorting slow? Add database indexes
- Votes not syncing? Check API endpoints
- Mobile UI broken? Tailwind responsive fixes

### Next Phase (Week 2+)
1. First ad sales close? Deploy payment flow
2. Creator outreach (BBQ YouTubers share link)
3. Add leaderboards (cities, creators)
4. Email digest (weekly top 5)

---

## Troubleshooting

**"Restaurants not showing"**
- Check: `SELECT COUNT(*) FROM restaurants;` in Railway PostgreSQL
- Restart backend

**"Votes not saving"**
- Check Railway logs for errors
- Verify DATABASE_URL is correct
- Check vote_month format (YYYY-MM)

**"CORS error when voting"**
- Frontend env var wrong
- Set `NEXT_PUBLIC_API_URL` to exact API domain

**"Email says already voted"**
- Expected — 1 vote per email per restaurant per month
- Try different email or different restaurant

---

## Cost Estimate

| Service | Cost | Notes |
|---------|------|-------|
| Railway (API + DB) | $5/mo | Free tier limited, move to paid after 50K votes/mo |
| Vercel (Frontend) | Free | Pro ($20/mo) if need faster builds |
| Domain | $12/yr | Optional, use Railway/Vercel domains first |
| **Total** | **$5-20/mo** | Ad revenue covers this Day 1 |

---

## Success Metrics (Track Daily)

- Unique voters
- Total votes this week
- Top 3 trending restaurants
- City breakdown (Austin vs Houston vs Dallas)
- Returning voters (same email, different restaurants)

---

**Questions?** Check API endpoints in `backend/server.js` or frontend components.

Go live! 🚀
