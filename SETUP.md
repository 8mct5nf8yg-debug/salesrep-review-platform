# Quick Setup Guide

Follow these steps to get the project running locally:

## Step 1: Install Dependencies

```bash
pnpm install
```

Don't have pnpm? Install it first:
```bash
npm install -g pnpm
```

## Step 2: Set Up Supabase

### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click **New Project**
3. Fill in:
   - **Name:** RepReview (or any name)
   - **Database Password:** (save this somewhere safe)
   - **Region:** Choose closest to you
4. Click **Create new project** and wait 2-3 minutes

### Get Your API Keys

1. Once the project is ready, go to **Settings** (gear icon) > **API**
2. You'll see:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

### Update Environment Variables

1. Open `.env.local` in this project
2. Replace the placeholder values:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

## Step 3: Set Up the Database

### Run Migration Scripts

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **New query**
3. Copy and paste the content from each script file (in order):

   **Script 1:** `scripts/001_create_tables.sql`
   - Click **Run** (or press Ctrl/Cmd + Enter)
   - Wait for "Success. No rows returned"

   **Script 2:** `scripts/002_enable_rls.sql`
   - Paste and run

   **Script 3:** `scripts/003_create_profile_trigger.sql`
   - Paste and run

   **Script 4:** `scripts/004_seed_data.sql`
   - Paste and run (adds companies and reps)

   **Script 5:** `scripts/005_add_headshot_column.sql`
   - Paste and run

   **Script 6:** `scripts/006_add_snowflake_and_reviews.sql`
   - Paste and run (adds 149 sample reviews)

### Verify the Data

1. Go to **Table Editor** in Supabase
2. You should see:
   - 6 companies
   - 6 sales_reps
   - 149 reviews

## Step 4: Configure Email Auth (Optional but Recommended)

1. In Supabase, go to **Authentication** > **Providers**
2. Find **Email** and make sure it's enabled
3. For local development, go to **Authentication** > **URL Configuration**
4. Under **Site URL**, add: `http://localhost:3000`
5. Under **Redirect URLs**, add: `http://localhost:3000/**`
6. **For easier testing:** Go to **Authentication** > **Email Auth** and enable:
   - ☑️ **Enable Email Provider**
   - ☑️ **Confirm email** → DISABLE this for local dev (so you don't need to check email)

## Step 5: Run the Development Server

```bash
pnpm dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## Step 6: Test It Out

### Browse Without Login:
- Visit the homepage
- Click "Browse Reps" to see all reps
- Click on a rep to see their profile and reviews
- Try the search functionality

### Test Authentication:
1. Click **Sign up** in the header
2. Enter an email and password
3. You should be redirected to the homepage (logged in)
4. Click **Write Review** to test the review form

## Troubleshooting

### "Invalid API key" error
- Double-check your `.env.local` file
- Make sure you copied the **anon/public** key (not the service role key)
- Restart the dev server after changing `.env.local`

### No data showing up
- Make sure you ran all 6 SQL scripts in order
- Check **Table Editor** in Supabase to verify data exists
- Check browser console for errors

### Can't sign up/login
- Make sure email provider is enabled in Supabase
- Check that Site URL and Redirect URLs are configured
- For local dev, disable email confirmation requirement

### Port 3000 already in use
Run on a different port:
```bash
pnpm dev -- -p 3001
```

## Next Steps

- Create an account and submit a test review
- Explore the codebase in the `app/` and `components/` directories
- Customize the styling in `app/globals.css`
- Add more seed data or real data to the database
