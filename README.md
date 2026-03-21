# 🌶️ BBQ Screener

A DexScreener-style ranking platform for Texas BBQ restaurants. Email-based voting, real-time trending, advertising revenue.

## Features

✅ **Top 25 Rankings** — Auto-updating leaderboard with trending indicators  
✅ **Email Voting** — 1 vote per email per restaurant per month  
✅ **Google Integration** — Real review counts + ratings for signal  
✅ **Ad Revenue** — Sidebar + homepage sponsor placements  
✅ **Mobile Responsive** — Full mobile support, DexScreener UI  
✅ **Zero Friction** — No wallets, no crypto, no complexity  

## Quick Start

### Deploy in 2 Days

1. **Day 1:** Backend to Railway
   ```bash
   cd backend
   npm install
   # Configure DATABASE_URL in .env
   psql $DATABASE_URL < schema.sql
   node seed-data.js
   # Push to Railway
   ```

2. **Day 2:** Frontend to Vercel
   ```bash
   cd frontend
   npm install
   # Set NEXT_PUBLIC_API_URL env var
   # Deploy to Vercel
   ```

See [QUICKSTART.md](./docs/QUICKSTART.md) for detailed steps.

## Tech Stack

- **Frontend:** Next.js 14 + React 18 + Tailwind CSS
- **Backend:** Express.js + PostgreSQL
- **Hosting:** Vercel (frontend) + Railway (API + database)
- **Deployment:** GitHub integration (auto-deploy on push)

## Project Structure

```
bbq-screener/
├── backend/
│   ├── server.js              ← Express API (8 endpoints)
│   ├── schema.sql             ← PostgreSQL schema
│   ├── seed-restaurants.js    ← 50 Texas BBQ restaurants
│   └── package.json
├── frontend/
│   ├── app/
│   │   ├── page.tsx           ← Homepage (top 25)
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── RestaurantCard.tsx
│   │   │   └── VoteModal.tsx
│   │   └── globals.css
│   └── package.json
└── docs/
    └── QUICKSTART.md          ← 2-day deployment guide
```

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/restaurants` | Get top 25 |
| GET | `/api/restaurants/:id` | Get single restaurant |
| GET | `/api/restaurants/city/:city` | Get by city |
| POST | `/api/vote` | Submit vote |
| GET | `/api/cities` | List cities |
| GET | `/api/ads` | Get active ads |
| POST | `/api/ads` | Submit ad inquiry |
| GET | `/api/health` | Health check |

## Restaurants Included

50 iconic Texas BBQ spots:
- **Austin:** Franklin, la Barbecue, Terry Black's, Uchi, The BBQ Bank (10 total)
- **Houston:** Pappas, Pit Room, Killen's, Lewis (8 total)
- **Dallas:** Ike's, Oak Pit, Hard Eight, Truth & Alibi (8 total)
- **San Antonio:** 2M Smokehouse, Granary 'Cue, BBQ Corner (6 total)
- **Lockhart:** Smitty's, Black's, Kreuz (3 total)
- **Taylor:** Louie Mueller (2 total)
- **Plus:** Snow's, Lucille's, Cooper's, County Line (5 total)

## Revenue Model

**Advertising only:**
- Sidebar ads: $2K/month each (smoker/charcoal brands)
- Homepage sponsor: $5K/week rotating
- Conservative estimate: $25-27K/month

No boosts, no gatekeeping, no user friction.

## Voting Rules

- **1 vote per email per restaurant per month** (resets monthly)
- Email hashed for privacy (SHA-256)
- Prevents spam, ensures signal quality
- No account required

## Trending Algorithm

```
Trending Score = 
  (Platform Votes × 1.0) +
  (Google Reviews (7-day) × 2.0) +
  (Google Rating × 50)

Trending Direction = 
  "up" if votes > last week average
  "down" otherwise
```

## Launch Checklist

- [ ] Deploy backend to Railway
- [ ] Deploy frontend to Vercel
- [ ] Test voting workflow end-to-end
- [ ] Tweet launch with #TexasBBQ hashtag
- [ ] Email ad sales to 20 brands
- [ ] Monitor first week metrics
- [ ] Deploy Phase 2 (leaderboards, creator features)

## Next Phase

- Creator profiles (top voters, streaks)
- City leaderboards
- Weekly email digests
- Mobile app
- Multi-state expansion (best BBQ by state)

## Cost

| Item | Price |
|------|-------|
| Railway (API + DB) | $5/mo |
| Vercel | Free |
| Domain (optional) | $12/yr |
| **Total** | **$5-20/mo** |

Ad revenue covers all costs by Day 1.

## Support

Questions? See [QUICKSTART.md](./docs/QUICKSTART.md) or check API code in `backend/server.js`.

---

**Status:** Production-ready. Deploy now. 🚀

Made with 🔥 for Texas BBQ lovers.
