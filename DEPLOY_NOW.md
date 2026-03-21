# 🚀 BBQ Screener - DEPLOY NOW (Step-by-Step)

**Total time: 30 minutes**

---

## PART 1: Push to GitHub (5 min)

You've got the repo at: `Pate287/Bbq-screener`

```bash
cd ~/bbq-screener

# If not already done:
git remote add origin https://github.com/Pate287/Bbq-screener.git
git branch -M main
git push -u origin main
```

**If prompted for password:** Use a GitHub personal access token:
1. Go to https://github.com/settings/tokens/new
2. Select `repo` scope
3. Copy token
4. Paste as password when git asks

---

## PART 2: Railway Setup (15 min)

### Step 1: Create PostgreSQL Database

1. Go to https://railway.app
2. Log in with GitHub (use Smokymosii@gmail.com)
3. Click "New Project"
4. Select "Provision PostgreSQL"
5. Wait 1-2 min for database to spin up

### Step 2: Get Connection String

1. Click on "PostgreSQL" service
2. Go to "Connect" tab
3. Copy the "Postgres Connection URL"
4. Keep it safe (you'll need it twice)

### Step 3: Setup Backend Service

1. In same Railway project, click "New"
2. Select "GitHub Repo"
3. Choose your `Pate287/Bbq-screener` repo
4. Railway will auto-detect it's a Node.js project
5. In Settings → Environment Variables, add:
   ```
   DATABASE_URL=<paste_your_postgres_url_here>
   NODE_ENV=production
   PORT=3001
   ```
6. Click "Deploy"
7. Wait 3-5 min for build

### Step 4: Get Backend URL

Once deployed:
1. Click "Deployment" tab
2. Look for "Public Domain" (e.g., `https://api-prod-xyz.up.railway.app`)
3. **Copy this URL** — you'll need it for Vercel

### Step 5: Verify Backend is Running

```bash
curl https://<your-railway-domain>/api/health
```

Expected output:
```json
{"success":true,"status":"healthy"}
```

If you get an error, check Railway logs:
1. Click "Deployments" tab
2. View logs for errors
3. Common issue: DATABASE_URL not set correctly

---

## PART 3: Vercel Setup (10 min)

### Step 1: Connect to Vercel

1. Go to https://vercel.com
2. Log in with GitHub (use Smokymosii@gmail.com)
3. Click "Add New..." → "Project"
4. Select "Pate287/Bbq-screener" from your repos
5. Click "Import"

### Step 2: Configure Project

When asked:
- **Root Directory:** `./frontend`
- **Framework:** "Next.js"
- **Build Command:** Already set
- **Output Directory:** Already set

### Step 3: Add Environment Variable

Before deploying:
1. Go to "Settings" → "Environment Variables"
2. Add new variable:
   - Name: `NEXT_PUBLIC_API_URL`
   - Value: `https://<your-railway-domain>` (the API URL from Step 4 above)
   - Environments: Select all (Production, Preview, Development)
3. Click "Save"

### Step 4: Deploy

1. Click "Deploy"
2. Wait 2-3 min
3. Should see "Congratulations! Your site is deployed"

### Step 5: Get Frontend URL

1. You'll see a link like: `https://bbq-screener-xyz.vercel.app`
2. **Save this URL** — this is your live site!

---

## PART 4: Test It (5 min)

### Test 1: Homepage Loads

1. Visit your Vercel URL: `https://bbq-screener-xyz.vercel.app`
2. Should see:
   - Header "BBQ SCREENER"
   - "Top 25 Texas BBQ"
   - 25 restaurant cards with names, cities, ratings

### Test 2: Vote Works

1. Click "Vote" button on any restaurant
2. Enter your email
3. Click "Vote Now"
4. Should see:
   - Vote count increase by 1
   - "Your email is hashed and never stored" message

### Test 3: Check Different Restaurant

1. Click vote on a different restaurant
2. Enter same email
3. Should work (different restaurant = allowed)

### Test 4: Try Same Restaurant Again

1. Click vote on same restaurant as Step 2
2. Enter same email
3. Should get error: "You have already voted for this restaurant this month"

✅ **If all 4 tests pass — you're live!**

---

## PART 5: Go Public (Optional, Right Now)

### Tweet Launch

```
🌶️ Just launched: BBQ SCREENER

Vote for the best Texas BBQ with your email. 
No crypto, no BS. Pure democracy.

Top restaurants this week:
#1 Franklin (Austin)
#2 Louie Mueller (Taylor)
#3 Smitty's (Lockhart)

Vote daily: https://bbq-screener-xyz.vercel.app

#TexasBBQ #Texas #BBQ
```

### Reach Out to Brands

Email to: marketing@webergrills.com, info@traegergrills.com, etc.

```
Subject: Featured Sponsor - BBQ Screener ($5K/week)

Hi [Brand],

BBQ Screener just launched — a DexScreener-style ranking platform 
for Texas BBQ restaurants with 50+ iconic spots.

Initial reach: 50K+ users expected in Week 1.

Featured sponsor placement: $5K/week
Sidebar ad: $2K/month

Interested?

Visit: https://bbq-screener-xyz.vercel.app
```

---

## Troubleshooting

### "Restaurants not loading"
- Check Railway backend is running: `curl <your-api>/api/health`
- Check Vercel env var is set correctly (exact URL, no trailing slash)
- Refresh page (hard refresh: Ctrl+Shift+R)

### "Voting doesn't work"
- Check browser console for errors (F12)
- Check NEXT_PUBLIC_API_URL is correct
- Try different email

### "CORS error"
- Likely NEXT_PUBLIC_API_URL is wrong
- Must be exact Railway domain with https://

### "Database error"
- Check Railway DATABASE_URL env var
- Make sure it has `?schema=public` at end (Railway adds this automatically)

### Backend won't deploy
- Check Dockerfile in repo
- Check `backend/server.js` exists
- Check `backend/package.json` has `"start": "node server.js"`

---

## Success Metrics (Track Daily)

- Unique voters
- Total votes this week
- Top 3 trending restaurants
- City breakdown (Austin vs Houston vs Dallas)

---

## Next Steps (Week 2)

- Monitor vote patterns
- Reach out to 10 BBQ brands for ad sales
- Add leaderboards by city
- Create creator profiles for top voters
- Email weekly digest

---

## You're Live! 🚀

**Timeline:**
- Now: Database + Backend on Railway ✅
- Now: Frontend on Vercel ✅
- Now: Test voting ✅
- Now: Tweet launch ✅

**URL to share:** `https://bbq-screener-xyz.vercel.app` (replace xyz with your Vercel domain)

Questions? Check DEPLOYMENT.md or QUICKSTART.md

Go get those ad sales! 💰
