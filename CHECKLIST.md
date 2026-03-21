# ✅ BBQ Screener - Live Deployment Checklist

**Status: READY TO DEPLOY**  
**Estimated time: 30 minutes**  
**Cost: $0 today (free tiers, $25-30/mo after)**

---

## PRE-DEPLOYMENT

- [ ] You have GitHub repo: `Pate287/Bbq-screener`
- [ ] You have Railway account (Smokymosii@gmail.com)
- [ ] You have Vercel account (Smokymosii@gmail.com)
- [ ] You've read DEPLOY_NOW.md (or have it open)

---

## GITHUB (5 min)

- [ ] Clone/navigate to `~/bbq-screener`
- [ ] Run `git push -u origin main` (push code to GitHub)
- [ ] Verify repo shows all files at `github.com/Pate287/Bbq-screener`

---

## RAILWAY SETUP (15 min)

### Database
- [ ] Go to https://railway.app (login with Smokymosii@gmail.com)
- [ ] Create new project → Add PostgreSQL
- [ ] Copy PostgreSQL Connection URL
- [ ] Verify connection works: `psql <url> -c "SELECT 1;"`

### Backend Service
- [ ] In Railway: Click "New" → "GitHub Repo"
- [ ] Select `Pate287/Bbq-screener`
- [ ] Add env var: `DATABASE_URL=<your_postgres_url>`
- [ ] Add env var: `NODE_ENV=production`
- [ ] Add env var: `PORT=3001`
- [ ] Click Deploy
- [ ] Wait for build complete (3-5 min)
- [ ] Copy Public Domain URL (e.g., `https://api-prod-xyz.up.railway.app`)

### Backend Verification
- [ ] Test health endpoint: `curl <your-api-url>/api/health`
- [ ] Expected response: `{"success":true,"status":"healthy"}`

---

## VERCEL SETUP (10 min)

### Import Project
- [ ] Go to https://vercel.com (login with Smokymosii@gmail.com)
- [ ] Click "Add New" → "Project"
- [ ] Select `Pate287/Bbq-screener`
- [ ] Root directory: `./frontend`
- [ ] Click "Import"

### Configure Environment
- [ ] Go to "Settings" → "Environment Variables"
- [ ] Add: `NEXT_PUBLIC_API_URL` = `https://<your-railway-api-url>`
- [ ] Make sure no trailing slash
- [ ] Select all environments (Production, Preview, Development)
- [ ] Click "Save"

### Deploy
- [ ] Click "Deploy"
- [ ] Wait 2-3 minutes for deployment
- [ ] Copy Vercel domain (e.g., `https://bbq-screener-xyz.vercel.app`)

---

## TESTING (5 min)

### Homepage Test
- [ ] Visit your Vercel URL
- [ ] See "BBQ SCREENER" header
- [ ] See "Top 25 Texas BBQ"
- [ ] See 25 restaurant cards

### Voting Test
- [ ] Click "Vote" on first restaurant
- [ ] Enter your email
- [ ] Click "Vote Now"
- [ ] See vote count increase

### Duplicate Vote Test
- [ ] Try voting for same restaurant with same email
- [ ] Get error: "You have already voted for this restaurant this month"

### Different Restaurant Test
- [ ] Vote for different restaurant with same email
- [ ] Should work fine

✅ **If all tests pass — you're LIVE!**

---

## GO PUBLIC

### Tweet Launch
- [ ] Tweet with your Vercel URL and #TexasBBQ
- [ ] Include top 3 restaurants

### Ad Sales (Optional)
- [ ] Email 10 BBQ brands (Weber, Traeger, Royal Oak, etc.)
- [ ] Offer: $5K/week homepage sponsor or $2K/month sidebar ads
- [ ] Link to your live site

---

## MONITORING (Daily)

- [ ] Check site loads: Visit Vercel URL
- [ ] Check API health: `curl <api-url>/api/health`
- [ ] Check votes flowing: Try voting
- [ ] Check trending updates: Refresh homepage

---

## NEXT WEEK PLAN

- [ ] Monitor vote patterns
- [ ] Collect first ad sales
- [ ] Reach out to BBQ influencers
- [ ] Add leaderboards by city
- [ ] Create weekly email digest

---

## COSTS

| Item | Cost | When |
|------|------|------|
| Railway (free tier) | $0 | Now |
| Vercel (free tier) | $0 | Now |
| Custom domain | $12/yr | Later (optional) |
| Railway paid (after 1M votes) | $5/mo | Week 2+ |
| **Total** | **$0 now** | **Ad revenue covers costs** |

---

## Emergency Support

**If something breaks:**

1. Check DEPLOY_NOW.md "Troubleshooting" section
2. Check Railway logs: Project → Deployments → View logs
3. Check Vercel logs: Project → Deployments → Runtime logs
4. Check env vars are set correctly (no typos, no trailing slashes)
5. Common fix: Restart Railway service

---

## Timeline

| Time | Action | Status |
|------|--------|--------|
| **Now** | Push to GitHub | Go |
| **+5 min** | Railway PostgreSQL ready | Go |
| **+15 min** | Backend deployed | Go |
| **+25 min** | Frontend deployed | Go |
| **+30 min** | Test voting | GO LIVE |
| **+35 min** | Tweet launch | LIVE 🚀 |

---

**Your call: Ready to deploy?**

Once you confirm, I can:
1. Monitor deployment progress in real-time
2. Help troubleshoot any issues
3. Verify everything is working
4. Help with ad sales outreach

Let's go live! 🌶️
