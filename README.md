# RepReview - Sales Representative Review Platform

A Yelp-style review platform for B2B tech sales representatives. Allows buyers to research and review sales reps at various SaaS companies.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4.1
- **UI Components:** Radix UI + shadcn/ui
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Package Manager:** pnpm

## Getting Started

### Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- A Supabase account (free tier works)

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to finish setting up (this takes a few minutes)
3. Once ready, go to **Project Settings** > **API**
4. Copy your **Project URL** and **anon/public key**

### 3. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.local.example .env.local
   ```

2. Open `.env.local` and add your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### 4. Set Up Database Schema

Run the SQL migration scripts in your Supabase SQL Editor in order:

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Run each file from the `scripts/` folder in order:

   ```sql
   -- Run these in order:
   scripts/001_create_tables.sql
   scripts/002_enable_rls.sql
   scripts/003_create_profile_trigger.sql
   scripts/004_seed_data.sql
   scripts/005_add_headshot_column.sql
   scripts/006_add_snowflake_and_reviews.sql
   ```

### 5. Configure Authentication (Optional)

If you want email authentication to work:

1. Go to **Authentication** > **Providers** in Supabase
2. Enable **Email** provider
3. Configure email templates as needed
4. For development, you can enable **Disable email confirmations** under **Authentication** > **URL Configuration**

### 6. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── auth/                # Authentication pages (login, signup)
│   ├── browse/              # Browse all reps
│   ├── companies/           # Browse companies
│   ├── company/[slug]/      # Individual company pages
│   ├── rep/[slug]/          # Individual rep profile pages
│   ├── search/              # Search functionality
│   ├── submit-review/       # Review submission form
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── components/              # React components
│   ├── ui/                  # Reusable UI components (shadcn)
│   ├── header.tsx           # Navigation header
│   ├── search-hero.tsx      # Homepage hero section
│   ├── featured-reps.tsx    # Featured reps section
│   ├── review-form.tsx      # Review submission form
│   └── stats-section.tsx    # Platform statistics
├── lib/                     # Utility functions
│   └── supabase/            # Supabase client configuration
├── scripts/                 # Database migration scripts
├── styles/                  # Global styles
└── public/                  # Static assets
```

## Features

- ✅ Browse sales representatives and companies
- ✅ Search by rep name or company
- ✅ View detailed rep profiles with ratings and reviews
- ✅ User authentication (email-based)
- ✅ Submit and manage reviews
- ✅ Rating distribution charts
- ✅ Recommendation statistics
- ✅ Responsive design with glass-morphism UI
- ✅ Row-level security for data protection

## Database Schema

### Tables

- **companies**: Company profiles (Salesforce, HubSpot, etc.)
- **sales_reps**: Sales representative profiles
- **profiles**: User profiles (linked to Supabase Auth)
- **reviews**: Review data with ratings, text, pros/cons

### Sample Data

The seed scripts include 6 companies and 6 sales reps with 149 total reviews:
- Salesforce, HubSpot, Gong, Outreach, ZoomInfo, Snowflake

## Building for Production

```bash
pnpm build
pnpm start
```

## Deployment

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Radix UI](https://www.radix-ui.com)
