# Quick Start Guide

## ✅ What's Done

I've already completed these steps for you:

1. ✅ **Dependencies Installed** - All npm packages are ready
2. ✅ **Environment File Created** - `.env.local` is set up
3. ✅ **Combined SQL File** - All migrations in one file: `scripts/000_complete_setup.sql`
4. ✅ **Helper Scripts** - Setup checker added to package.json

## 🚀 What You Need to Do

### Step 1: Get Supabase Credentials (5 minutes)

1. Go to [supabase.com](https://supabase.com) and create an account
2. Click **New Project**
3. Fill in the details:
   - Name: `RepReview` (or anything)
   - Database Password: (save this)
   - Region: (pick closest)
4. Wait 2-3 minutes for setup to complete
5. Once ready, go to **Settings** > **API**
6. Copy these two values:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

### Step 2: Update Environment Variables (1 minute)

1. Open `.env.local` in your editor
2. Replace the placeholder values with your actual credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-actual-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.actual-key-here
```

### Step 3: Set Up Database (2 minutes)

1. In Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **New query**
3. Open `scripts/000_complete_setup.sql` from this project
4. Copy ALL the content and paste into the SQL Editor
5. Click **Run** (or press Ctrl/Cmd + Enter)
6. Wait for "Success. No rows returned"

This creates:
- 4 tables (companies, sales_reps, profiles, reviews)
- All security policies
- 6 sample companies
- 6 sample sales reps
- 149 realistic reviews

### Step 4: Configure Auth (Optional, 1 minute)

For easier local development:

1. In Supabase, go to **Authentication** > **Providers**
2. Ensure **Email** is enabled
3. Go to **Authentication** > **URL Configuration**
4. Add Site URL: `http://localhost:3000`
5. Add Redirect URL: `http://localhost:3000/**`
6. **Optional:** Disable email confirmation for testing:
   - Go to **Authentication** > **Email Auth**
   - Uncheck **Enable email confirmations**

### Step 5: Run the App! (30 seconds)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Test It Out

### Without Login:
- ✓ Browse the homepage
- ✓ Click "Browse Reps" to see all 6 reps
- ✓ Click on "Jerry King" or any rep to see their profile
- ✓ Check out the 30 reviews for Jerry
- ✓ Try searching for "Salesforce" or "Gong"

### With Login:
1. Click **Sign up**
2. Enter any email (test@example.com) and password
3. You'll be logged in automatically (if email confirmation is disabled)
4. Click **Write Review** to submit a review

## 🔧 Troubleshooting

### "Invalid API key" error
- Make sure `.env.local` has the correct values
- Restart the dev server: Stop (Ctrl+C) and run `npm run dev` again

### No data showing
- Verify you ran the complete SQL script
- Check **Table Editor** in Supabase to see if data exists
- Should see: 6 companies, 6 sales_reps, 149 reviews

### Can't sign up
- Enable Email provider in Supabase Authentication
- Add localhost URLs in URL Configuration
- Disable email confirmation for local testing

### Port 3000 in use
```bash
npm run dev -- -p 3001
```

## 📋 Verify Setup

Run this to check your configuration:

```bash
npm run setup
```

This will verify:
- ✓ Environment variables are set
- ✓ Dependencies are installed
- ✓ All files are in place

## 🎉 You're All Set!

Your sales rep review platform is ready to go. The complete setup should take about 10 minutes total.

Need more details? Check out:
- `SETUP.md` - Detailed setup guide
- `README.md` - Full project documentation
