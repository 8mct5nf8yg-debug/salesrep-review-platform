-- Create companies table
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  industry text,
  website text,
  logo_url text,
  description text,
  created_at timestamp with time zone default now()
);

-- Create sales_reps table
create table if not exists public.sales_reps (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  first_name text not null,
  last_name text not null,
  slug text unique not null,
  title text,
  linkedin_url text,
  email text,
  headshot_url text,
  created_at timestamp with time zone default now()
);

-- Create profiles table (links to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamp with time zone default now()
);

-- Create reviews table
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  sales_rep_id uuid references public.sales_reps(id) on delete cascade,
  reviewer_id uuid references public.profiles(id) on delete cascade,
  rating integer not null check (rating >= 1 and rating <= 5),
  title text not null,
  review_text text not null,
  pros text,
  cons text,
  would_recommend boolean default true,
  verified boolean default false,
  helpful_count integer default 0,
  created_at timestamp with time zone default now()
);

-- Create indexes for better query performance
create index if not exists idx_sales_reps_company on public.sales_reps(company_id);
create index if not exists idx_sales_reps_slug on public.sales_reps(slug);
create index if not exists idx_companies_slug on public.companies(slug);
create index if not exists idx_reviews_sales_rep on public.reviews(sales_rep_id);
create index if not exists idx_reviews_reviewer on public.reviews(reviewer_id);
