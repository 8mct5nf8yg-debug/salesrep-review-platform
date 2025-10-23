# Database Setup Instructions - DO THIS NOW

## Step 1: Create Supabase Project (3 minutes)

1. Open your browser and go to: **https://supabase.com**

2. Click **Start your project** or **Sign In**

3. Sign up with:
   - GitHub (recommended - fastest)
   - OR Email

4. Once logged in, click **New Project**

5. Fill in the form:
   ```
   Name: RepReview
   Database Password: [CREATE A STRONG PASSWORD - SAVE IT!]
   Region: [Pick closest to you - e.g., US West, US East, EU West]
   ```

6. Click **Create new project**

7. **WAIT 2-3 minutes** - You'll see a progress indicator. The database is being created.

## Step 2: Get Your API Credentials (1 minute)

Once your project shows "Active":

1. Look at the left sidebar, click the **Settings** icon (gear/cog)

2. Click **API** in the settings menu

3. You'll see two important values:

   **Project URL:**
   ```
   https://xxxxxxxxxxxxx.supabase.co
   ```

   **anon public key:** (under "Project API keys")
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M[...very long string...]
   ```

4. **COPY BOTH VALUES** - You'll need them in the next step

## Step 3: Update Your Local .env.local File (1 minute)

1. Open this file in your code editor:
   ```
   /Users/jared.lauritsen/Documents/salesrep-review-platform/.env.local
   ```

2. Replace the placeholder values with your actual values:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M...
   ```

3. Save the file

## Step 4: Run the Database Setup SQL (2 minutes)

1. In your Supabase dashboard (still open in browser), look at the left sidebar

2. Click **SQL Editor** (it has a bracket icon `<>`)

3. Click **New query** button (top right)

4. Open this file on your computer:
   ```
   /Users/jared.lauritsen/Documents/salesrep-review-platform/scripts/000_complete_setup.sql
   ```

5. **Copy ALL the content** from that file (it's a big file - make sure you get everything)

6. **Paste it into the Supabase SQL Editor**

7. Click **RUN** (or press Cmd+Enter on Mac, Ctrl+Enter on Windows)

8. You should see: **"Success. No rows returned"** at the bottom

9. **Verify the data was created:**
   - Click **Table Editor** in the left sidebar
   - You should see 4 tables: `companies`, `sales_reps`, `profiles`, `reviews`
   - Click `companies` - you should see 6 companies
   - Click `reviews` - you should see 149 reviews

## Step 5: Optional - Configure Email Auth (30 seconds)

For easier local testing:

1. Click **Authentication** in the left sidebar

2. Click **Providers** tab

3. Find **Email** and make sure it's **Enabled** (toggle should be on)

4. Click **URL Configuration** tab

5. Add these URLs:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/**`

6. **For local development only:**
   - Click **Email Auth** in the left sidebar under Authentication
   - Scroll down and **DISABLE** "Enable email confirmations"
   - This lets you test signup without checking email

## Step 6: You're Done! Run the App

Back in your terminal, run:

```bash
cd /Users/jared.lauritsen/Documents/salesrep-review-platform
npm run dev
```

Then open: **http://localhost:3000**

---

## Quick Verification Checklist

✅ Supabase project created
✅ API credentials copied
✅ .env.local file updated
✅ SQL script ran successfully
✅ 4 tables created (companies, sales_reps, profiles, reviews)
✅ 6 companies visible in Table Editor
✅ 149 reviews visible in Table Editor
✅ Email provider enabled
✅ localhost URLs added

## Troubleshooting

**"Success. No rows returned" - Is that good?**
- YES! That's perfect. It means the SQL ran without errors.

**I see "ERROR" when running SQL**
- Read the error message
- Most common: You already ran it before - that's OK, it won't duplicate data
- If it says "relation already exists" - that's fine, ignore it

**Tables are empty after running SQL**
- Make sure you copied the ENTIRE 000_complete_setup.sql file
- The file is very long (687 lines) - scroll all the way to the bottom
- Try running it again - it's safe to run multiple times

**Can't find SQL Editor**
- Look for the `<>` icon in the left sidebar
- Or look for "SQL" text

---

**Total Time: ~10 minutes**

Once you complete these steps, come back and tell me if it worked!
