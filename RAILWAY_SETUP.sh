#!/bin/bash
# BBQ Screener - Railway Setup Script
# This script helps you set up the PostgreSQL database on Railway

echo "🚀 BBQ Screener - Railway Setup"
echo "================================"
echo ""
echo "STEP 1: Go to https://railway.app"
echo "STEP 2: Sign up or log in with GitHub (Smokymosii@gmail.com)"
echo "STEP 3: Create new project → Add PostgreSQL"
echo ""
echo "STEP 4: Once PostgreSQL is created:"
echo "  - Go to PostgreSQL service → Connect tab"
echo "  - Copy the PostgreSQL Connection URL"
echo "  - Paste it below:"
echo ""
read -p "Enter your Railway PostgreSQL Connection URL: " DB_URL

if [ -z "$DB_URL" ]; then
  echo "❌ No URL provided. Exiting."
  exit 1
fi

echo ""
echo "✅ Testing connection..."
psql "$DB_URL" -c "SELECT version();" > /dev/null 2>&1

if [ $? -ne 0 ]; then
  echo "❌ Connection failed. Check your URL and try again."
  exit 1
fi

echo "✅ Connection successful!"
echo ""
echo "STEP 5: Running database schema..."
psql "$DB_URL" < backend/schema.sql

if [ $? -ne 0 ]; then
  echo "❌ Schema import failed."
  exit 1
fi

echo "✅ Schema created!"
echo ""
echo "STEP 6: Seeding 50 restaurants..."

# Set up backend for seeding
cd backend
npm install > /dev/null 2>&1

# Create .env for seeding
cat > .env << EOF
DATABASE_URL=$DB_URL
NODE_ENV=production
PORT=3001
EOF

node seed-data.js

if [ $? -ne 0 ]; then
  echo "❌ Seeding failed."
  exit 1
fi

echo ""
echo "✅ Database ready!"
echo ""
echo "NEXT STEPS:"
echo "1. Save your DATABASE_URL for later"
echo "2. Push code to GitHub: Pate287/Bbq-screener"
echo "3. Go to https://railway.app → Add Node.js service"
echo "4. Connect to your GitHub repo"
echo "5. Add environment variable: DATABASE_URL=$DB_URL"
echo "6. Deploy!"
echo ""
