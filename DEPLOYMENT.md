# Production Deployment Guide

## TL;DR - 2 Hour Deploy

```bash
# Backend (30 min)
1. Railway: Create PostgreSQL DB + get connection string
2. Run schema: psql $DATABASE_URL < backend/schema.sql
3. Seed data: cd backend && npm install && node seed-data.js
4. Deploy: Push code to GitHub → Railway auto-deploys
5. Get API URL from Railway dashboard

# Frontend (20 min)
1. Vercel: Import GitHub repo
2. Set NEXT_PUBLIC_API_URL to your Railway API domain
3. Deploy: Auto-deploys on push
4. Get Vercel domain (auto-assigned)

# Go Live (10 min)
1. Test: Visit Vercel URL, try voting
2. Tweet launch with #TexasBBQ
3. Done! ✅
```

---

## Detailed: Backend Deployment (Railway)

### Prerequisites
- GitHub account (for source control)
- Railway account ([railway.app](https://railway.app))
- Git CLI installed

### Step 1: Create Railway Project

1. Login to [railway.app](https://railway.app)
2. New Project → Add Service
3. Select "PostgreSQL"
4. Wait for deployment (2-3 min)

### Step 2: Configure Database

In Railway dashboard:
1. Click on PostgreSQL service
2. Go to "Connect" tab
3. Copy "Postgres Connection URL"
4. Save as `DATABASE_URL` in `.env`

### Step 3: Initialize Database

```bash
cd ~/bbq-screener/backend

# Create .env file
cat > .env << EOF
DATABASE_URL=<paste_railway_url_here>
NODE_ENV=production
PORT=3001
EOF

# Install dependencies
npm install

# Run schema
psql $DATABASE_URL < schema.sql

# Seed restaurants
node seed-data.js
```

Expect output:
```
✅ Seeded 50 restaurants
📊 Total restaurants in DB: 50
```

### Step 4: Deploy to Railway

**Option A: GitHub (Recommended)**

```bash
cd ~/bbq-screener

# Initialize git repo
git init
git add .
git commit -m "Initial BBQ Screener deployment"

# Push to GitHub
git remote add origin https://github.com/<your-username>/bbq-screener.git
git push -u origin main
```

In Railway dashboard:
1. Project → Add Service
2. Select "GitHub repo"
3. Choose your `bbq-screener` repo
4. Click Deploy
5. Add environment variables:
   - `DATABASE_URL` = your PostgreSQL connection string
   - `NODE_ENV` = production

**Option B: Railway CLI**

```bash
npm install -g @railway/cli
railway link <your-project-id>
railway up
```

### Step 5: Get API Endpoint

In Railway dashboard:
- Click on Node.js service
- Go to "Settings" tab
- Copy "Public Domain" (e.g., `api-prod-xyz.up.railway.app`)
- This is your `NEXT_PUBLIC_API_URL` for frontend

**Test it:**
```bash
curl https://<your-api-domain>/api/health
# Expected: {"success":true,"status":"healthy"}
```

---

## Detailed: Frontend Deployment (Vercel)

### Prerequisites
- GitHub repo pushed (see Backend step above)
- Vercel account ([vercel.com](https://vercel.com))

### Step 1: Import Project to Vercel

1. Login to [vercel.com](https://vercel.com)
2. New Project → "Import Git Repository"
3. Select your `bbq-screener` repo
4. Root Directory: `frontend`
5. Click "Deploy"

### Step 2: Configure Environment Variables

In Vercel dashboard (before deploying):
1. Project Settings → Environment Variables
2. Add new variable:
   - Name: `NEXT_PUBLIC_API_URL`
   - Value: `https://<your-railway-api-domain>`
   - Environments: Production, Preview, Development
3. Click "Save"

### Step 3: Deploy

Click "Deploy" button. Wait 2-3 minutes.

Expected output:
```
✅ Deployment Complete
📍 Vercel Domain: https://bbq-screener-<random>.vercel.app
```

**Test it:**
1. Visit the Vercel URL
2. See "Top 25 Texas BBQ" with 50 restaurants
3. Click a "Vote" button
4. Enter your email
5. Vote should save ✅

---

## Post-Deploy Checklist

- [ ] Backend health check passes (`/api/health`)
- [ ] Frontend loads without errors
- [ ] Can vote and see vote count increment
- [ ] Trending scores calculate correctly
- [ ] Email validation works
- [ ] Duplicate vote prevention works
- [ ] No CORS errors in console
- [ ] Mobile responsive looks good

---

## Custom Domain (Optional)

### Add Domain to Vercel

1. Vercel Project Settings → Domains
2. Add custom domain (e.g., `bbq-screener.com`)
3. Update DNS records at registrar
4. Wait 5-10 minutes for propagation

### Add Domain to Railway (Optional)

1. Railway Project → Settings
2. Add custom domain
3. Update DNS records at registrar

---

## Monitoring

### Daily Checks

1. **Uptime:** Visit Vercel URL, check /api/health
2. **Errors:** Check Railway logs for crashes
3. **Database:** `psql $DATABASE_URL "SELECT COUNT(*) FROM votes;"`
4. **Votes:** Does vote count increment? Try voting.

### Performance

- **Slow homepage?** Check query times in Railway logs
- **API timeout?** Database overwhelmed? Check connections
- **Frontend slow?** Vercel/Tailwind build time

### Maintenance

- **Weekly:** Backup database
- **Weekly:** Review vote patterns (any spam?)
- **Monthly:** Clean up old vote history (archive)
- **Monthly:** Review ad performance

---

## Scaling (When You Hit Growth)

### Database Bottleneck
- Railway free tier: ~1M votes/month
- Upgrade to $5/mo paid tier for 10M votes/month
- Add indexes for trending query

### API Bottleneck
- Add caching (Redis)
- Optimize queries
- Add query timeouts

### Frontend Bottleneck
- Vercel auto-scales (no action needed)
- May need Pro tier for faster builds

---

## Troubleshooting

**"Restaurants not showing"**
```bash
psql $DATABASE_URL "SELECT COUNT(*) FROM restaurants;"
# Should return: 50
```

**"Votes not saving"**
- Check Railway logs: Rails → Logs tab
- Verify DATABASE_URL in env vars
- Check: `SELECT COUNT(*) FROM votes;`

**"CORS error: blocked by policy"**
- Frontend env var incorrect
- Fix: `NEXT_PUBLIC_API_URL` must match Railway domain exactly

**"Database connection refused"**
- DATABASE_URL malformed
- Copy directly from Railway "Connect" tab
- Test locally: `psql $DATABASE_URL "SELECT 1;"`

**"Vote says already voted, but I'm a new user"**
- This is the 1-vote-per-email-per-month rule working correctly
- Try different email or different restaurant

---

## Support Commands

**Check API is running:**
```bash
curl https://<api-domain>/api/health
```

**Check database connection:**
```bash
psql $DATABASE_URL "SELECT version();"
```

**Monitor logs (Railway):**
```bash
railway logs -f
```

**Monitor logs (Vercel):**
- Vercel dashboard → Deployments → Runtime Logs

---

## Cost Breakdown

| Service | Price | When to Upgrade |
|---------|-------|-----------------|
| Railway (Free) | $0 | 1M votes/month |
| Railway (Starter) | $5/mo | After free tier maxed |
| Vercel (Free) | $0 | Always free for this |
| Domain | $12/yr | After proven traffic |
| **Total** | **$0-5/mo** | Ad revenue > costs |

---

**All set?** You're live. 🚀 Tweet the launch and start selling ads.
