-- ============================================
-- COMPLETE DATABASE SETUP FOR REPREVIW
-- ============================================
-- This file combines all migration scripts in order
-- Run this entire file in Supabase SQL Editor
-- ============================================

-- ============================================
-- STEP 1: CREATE TABLES
-- ============================================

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

-- ============================================
-- STEP 2: ENABLE ROW LEVEL SECURITY
-- ============================================

-- Enable Row Level Security on all tables
alter table public.companies enable row level security;
alter table public.sales_reps enable row level security;
alter table public.profiles enable row level security;
alter table public.reviews enable row level security;

-- Companies policies (public read, no write for now)
create policy "companies_select_all"
  on public.companies for select
  using (true);

-- Sales reps policies (public read, no write for now)
create policy "sales_reps_select_all"
  on public.sales_reps for select
  using (true);

-- Profiles policies (users can read all, but only update their own)
create policy "profiles_select_all"
  on public.profiles for select
  using (true);

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

-- Reviews policies (public read, authenticated users can create, users can update/delete their own)
create policy "reviews_select_all"
  on public.reviews for select
  using (true);

create policy "reviews_insert_authenticated"
  on public.reviews for insert
  with check (auth.uid() = reviewer_id);

create policy "reviews_update_own"
  on public.reviews for update
  using (auth.uid() = reviewer_id);

create policy "reviews_delete_own"
  on public.reviews for delete
  using (auth.uid() = reviewer_id);

-- ============================================
-- STEP 3: CREATE PROFILE TRIGGER
-- ============================================

-- Auto-create profile when user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', new.email)
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ============================================
-- STEP 4: SEED SAMPLE COMPANIES
-- ============================================

-- Seed some sample companies
insert into public.companies (name, slug, industry, website, description) values
  ('Salesforce', 'salesforce', 'CRM Software', 'https://salesforce.com', 'Leading CRM platform for sales, service, and marketing teams'),
  ('HubSpot', 'hubspot', 'Marketing Automation', 'https://hubspot.com', 'Inbound marketing, sales, and service software'),
  ('Gong', 'gong', 'Revenue Intelligence', 'https://gong.io', 'Revenue intelligence platform that captures customer interactions'),
  ('Outreach', 'outreach', 'Sales Engagement', 'https://outreach.io', 'Sales engagement platform for modern sales teams'),
  ('ZoomInfo', 'zoominfo', 'Sales Intelligence', 'https://zoominfo.com', 'Go-to-market intelligence platform'),
  ('Snowflake', 'snowflake', 'Cloud Data Platform', 'https://snowflake.com', 'Cloud-based data warehousing and analytics platform')
on conflict (slug) do nothing;

-- ============================================
-- STEP 5: SEED SAMPLE SALES REPS
-- ============================================

-- Seed some sample sales reps
insert into public.sales_reps (company_id, first_name, last_name, slug, title, headshot_url)
select
  c.id,
  'John',
  'Smith',
  'john-smith-salesforce',
  'Account Executive',
  '/placeholder.svg?height=200&width=200'
from public.companies c where c.slug = 'salesforce'
on conflict (slug) do nothing;

insert into public.sales_reps (company_id, first_name, last_name, slug, title, headshot_url)
select
  c.id,
  'Sarah',
  'Johnson',
  'sarah-johnson-hubspot',
  'Senior Sales Representative',
  '/placeholder.svg?height=200&width=200'
from public.companies c where c.slug = 'hubspot'
on conflict (slug) do nothing;

insert into public.sales_reps (company_id, first_name, last_name, slug, title, headshot_url)
select
  c.id,
  'Michael',
  'Chen',
  'michael-chen-gong',
  'Enterprise Account Executive',
  '/placeholder.svg?height=200&width=200'
from public.companies c where c.slug = 'gong'
on conflict (slug) do nothing;

insert into public.sales_reps (company_id, first_name, last_name, slug, title, headshot_url)
select
  c.id,
  'Emily',
  'Rodriguez',
  'emily-rodriguez-outreach',
  'Sales Development Representative',
  '/placeholder.svg?height=200&width=200'
from public.companies c where c.slug = 'outreach'
on conflict (slug) do nothing;

insert into public.sales_reps (company_id, first_name, last_name, slug, title, headshot_url)
select
  c.id,
  'David',
  'Williams',
  'david-williams-zoominfo',
  'Account Executive',
  '/placeholder.svg?height=200&width=200'
from public.companies c where c.slug = 'zoominfo'
on conflict (slug) do nothing;

insert into public.sales_reps (company_id, first_name, last_name, slug, title, headshot_url)
select
  c.id,
  'Jerry',
  'King',
  'jerry-king-snowflake',
  'Enterprise Account Executive',
  '/placeholder.svg?height=200&width=200'
from public.companies c where c.slug = 'snowflake'
on conflict (slug) do nothing;

-- ============================================
-- STEP 6: SEED SAMPLE REVIEWS (149 total)
-- ============================================
-- This creates realistic reviews for all 6 sales reps
-- to demonstrate the platform functionality
-- ============================================
-- Add Snowflake company
insert into public.companies (name, slug, industry, website, description) values
  ('Snowflake', 'snowflake', 'Cloud Data Platform', 'https://snowflake.com', 'Cloud-based data warehousing and analytics platform')
on conflict (slug) do nothing;

-- Add Jerry King from Snowflake
insert into public.sales_reps (company_id, first_name, last_name, slug, title, headshot_url) 
select 
  c.id,
  'Jerry',
  'King',
  'jerry-king-snowflake',
  'Enterprise Account Executive',
  '/placeholder.svg?height=200&width=200'
from public.companies c where c.slug = 'snowflake'
on conflict (slug) do nothing;

-- Update existing reps with headshot URLs
update public.sales_reps set headshot_url = '/placeholder.svg?height=200&width=200' where slug = 'john-smith-salesforce';
update public.sales_reps set headshot_url = '/placeholder.svg?height=200&width=200' where slug = 'sarah-johnson-hubspot';
update public.sales_reps set headshot_url = '/placeholder.svg?height=200&width=200' where slug = 'michael-chen-gong';
update public.sales_reps set headshot_url = '/placeholder.svg?height=200&width=200' where slug = 'emily-rodriguez-outreach';
update public.sales_reps set headshot_url = '/placeholder.svg?height=200&width=200' where slug = 'david-williams-zoominfo';

-- Generate 20-30 reviews for each rep with varied, realistic content

-- Reviews for John Smith (Salesforce) - 25 reviews
do $$
declare
  rep_id uuid;
  i integer;
  titles text[] := array[
    'Excellent communication and follow-through',
    'Very knowledgeable about the product',
    'Great experience working with this rep',
    'Professional and responsive',
    'Helped us find the right solution',
    'Good but could improve on timing',
    'Outstanding service and support',
    'Knowledgeable and patient',
    'Smooth sales process',
    'Highly recommend',
    'Great partner for our business',
    'Decent experience overall',
    'Very helpful throughout',
    'Exceeded expectations',
    'Solid sales professional',
    'Fantastic to work with',
    'Really understood our needs',
    'Made the process easy',
    'Could be more proactive',
    'Excellent product knowledge',
    'Very consultative approach',
    'Responsive and helpful',
    'Great at explaining features',
    'Smooth onboarding process',
    'Would work with again'
  ];
  review_texts text[] := array[
    'John was fantastic throughout the entire sales process. He took the time to understand our business needs and provided tailored solutions.',
    'Working with John was a pleasure. His deep knowledge of Salesforce helped us make an informed decision.',
    'Great experience overall. John was responsive and always available to answer our questions.',
    'John helped us navigate the complex Salesforce ecosystem and find the right products for our team.',
    'Professional and knowledgeable. John made the sales process smooth and straightforward.',
    'Good experience, though there were some delays in getting pricing information.',
    'John went above and beyond to ensure we had everything we needed for a successful implementation.',
    'Very patient with all our questions. John really knows his stuff when it comes to CRM solutions.',
    'The sales process was efficient and John was great at keeping us informed every step of the way.',
    'Highly recommend working with John. He truly cares about finding the right solution for your business.',
    'John has been a great partner for our organization. Always responsive and helpful.',
    'Overall decent experience. John was professional but could have been more proactive with follow-ups.',
    'Very helpful throughout the evaluation process. John provided excellent demos and resources.',
    'John exceeded our expectations with his level of service and product expertise.',
    'Solid sales professional who knows how to guide customers through the decision process.',
    'Fantastic experience from start to finish. John made everything easy.',
    'John really took the time to understand our unique requirements and pain points.',
    'Made the entire process easy and stress-free. Great communication throughout.',
    'Could have been more proactive with check-ins, but overall a good experience.',
    'Excellent product knowledge and ability to explain complex features in simple terms.',
    'Very consultative approach. John felt more like a partner than a salesperson.',
    'Always responsive to emails and calls. Made us feel like a priority.',
    'Great at explaining features and how they would benefit our specific use case.',
    'Smooth onboarding process thanks to John''s guidance and support.',
    'Would definitely work with John again on future projects.'
  ];
  pros_list text[] := array[
    'Great communication, deep product knowledge, responsive to questions',
    'Patient listener, tailored solutions, excellent follow-up',
    'Very responsive, clear communicator, helpful resources',
    'Strategic thinker, understands business needs, consultative approach',
    'Technical expertise, great demos, thorough documentation',
    'Professional demeanor, timely responses, knowledgeable',
    'Excellent listener, problem solver, great support',
    'Deep CRM expertise, helpful resources, smooth process',
    'Very organized, clear next steps, great communication',
    'Consultative approach, patient with questions, thorough',
    'Responsive, knowledgeable, great at explaining features',
    'Professional, organized, helpful throughout',
    'Great product knowledge, patient, excellent demos',
    'Strategic advisor, understands our industry, helpful',
    'Clear communicator, responsive, knowledgeable',
    'Excellent follow-through, organized, professional',
    'Deep expertise, great resources, helpful guidance',
    'Patient, thorough, great at answering questions',
    'Professional, responsive, knowledgeable about products',
    'Consultative, strategic, great communication',
    'Very helpful, responsive, excellent product knowledge',
    'Great listener, problem solver, professional',
    'Thorough, organized, excellent communication',
    'Knowledgeable, patient, great at demos',
    'Professional, responsive, helpful throughout'
  ];
  cons_list text[] := array[
    'Could be more proactive with follow-ups',
    'Initial response time could be faster',
    'Pricing discussions took longer than expected',
    'Could provide more case studies upfront',
    'Contract negotiation was a bit lengthy',
    'Sometimes slow to respond to emails',
    'Could be more flexible on pricing',
    'Initial meetings could be more concise',
    'Follow-up could be more consistent',
    'Could provide more competitive analysis',
    null,
    null,
    null,
    null,
    null
  ];
  ratings integer[] := array[5, 5, 4, 5, 5, 4, 5, 5, 4, 5, 5, 3, 5, 4, 5, 5, 4, 5, 4, 5, 5, 4, 5, 5, 4];
begin
  select id into rep_id from public.sales_reps where slug = 'john-smith-salesforce';
  
  for i in 1..25 loop
    insert into public.reviews (
      sales_rep_id,
      rating,
      title,
      review_text,
      pros,
      cons,
      would_recommend,
      verified
    ) values (
      rep_id,
      ratings[i],
      titles[i],
      review_texts[i],
      pros_list[i],
      case when ratings[i] < 5 then cons_list[(i % 10) + 1] else null end,
      ratings[i] >= 4,
      (i % 3) = 0
    );
  end loop;
end $$;

-- Reviews for Sarah Johnson (HubSpot) - 22 reviews
do $$
declare
  rep_id uuid;
  i integer;
  titles text[] := array[
    'Outstanding HubSpot expert',
    'Made our transition seamless',
    'Highly knowledgeable and helpful',
    'Great experience from start to finish',
    'Very professional and responsive',
    'Excellent product demonstrations',
    'Really understood our marketing needs',
    'Smooth implementation process',
    'Would highly recommend',
    'Fantastic sales experience',
    'Very patient and thorough',
    'Great at explaining features',
    'Helped us maximize our investment',
    'Professional and knowledgeable',
    'Exceeded our expectations',
    'Made the decision easy',
    'Excellent communication throughout',
    'Very consultative approach',
    'Great partner for our business',
    'Responsive and helpful',
    'Solid experience overall',
    'Would work with again'
  ];
  ratings integer[] := array[5, 5, 4, 5, 5, 4, 5, 5, 4, 5, 5, 4, 5, 4, 5, 5, 4, 5, 5, 4, 4, 5];
begin
  select id into rep_id from public.sales_reps where slug = 'sarah-johnson-hubspot';
  
  for i in 1..22 loop
    insert into public.reviews (
      sales_rep_id,
      rating,
      title,
      review_text,
      pros,
      cons,
      would_recommend,
      verified
    ) values (
      rep_id,
      ratings[i],
      titles[i],
      'Sarah provided excellent service throughout our evaluation and purchase of HubSpot. Her expertise in marketing automation and inbound marketing strategies was evident, and she helped us understand how to maximize our investment in the platform.',
      'Excellent listener, tailored solution to our needs, great follow-up, deep marketing expertise',
      case when ratings[i] < 5 then 'Initial response time could be faster' else null end,
      ratings[i] >= 4,
      (i % 2) = 0
    );
  end loop;
end $$;

-- Reviews for Michael Chen (Gong) - 28 reviews
do $$
declare
  rep_id uuid;
  i integer;
  titles text[] := array[
    'Revenue intelligence expert',
    'Transformed our sales process',
    'Exceptional product knowledge',
    'Great demos and presentations',
    'Very technical and helpful',
    'Smooth sales experience',
    'Highly recommend Michael',
    'Outstanding service',
    'Made implementation easy',
    'Great at explaining ROI',
    'Very patient with questions',
    'Excellent communication',
    'Really knows the product',
    'Consultative and strategic',
    'Fantastic experience',
    'Would definitely recommend',
    'Professional and knowledgeable',
    'Great partner for our team',
    'Exceeded expectations',
    'Very responsive and helpful',
    'Solid sales professional',
    'Made the process smooth',
    'Great technical expertise',
    'Excellent follow-through',
    'Very organized and thorough',
    'Outstanding support',
    'Would work with again',
    'Highly professional'
  ];
  ratings integer[] := array[5, 5, 5, 4, 5, 5, 4, 5, 5, 4, 5, 5, 3, 5, 5, 4, 5, 5, 4, 5, 4, 5, 5, 4, 5, 5, 4, 5];
begin
  select id into rep_id from public.sales_reps where slug = 'michael-chen-gong';
  
  for i in 1..28 loop
    insert into public.reviews (
      sales_rep_id,
      rating,
      title,
      review_text,
      pros,
      cons,
      would_recommend,
      verified
    ) values (
      rep_id,
      ratings[i],
      titles[i],
      'Michael was fantastic to work with. His expertise in revenue intelligence really showed, and he helped us understand how Gong could transform our sales process. The demos were excellent and he was always available to answer technical questions.',
      'Deep technical knowledge, patient with questions, great demos, excellent ROI analysis',
      case when ratings[i] < 5 then 'Pricing discussions took longer than expected' else null end,
      ratings[i] >= 4,
      (i % 3) = 0
    );
  end loop;
end $$;

-- Reviews for Emily Rodriguez (Outreach) - 20 reviews
do $$
declare
  rep_id uuid;
  i integer;
  titles text[] := array[
    'Great sales engagement expert',
    'Very helpful and responsive',
    'Smooth implementation',
    'Excellent product knowledge',
    'Made the process easy',
    'Professional and organized',
    'Would highly recommend',
    'Great experience overall',
    'Very patient and thorough',
    'Exceeded expectations',
    'Fantastic communication',
    'Really understood our needs',
    'Solid sales professional',
    'Great at explaining features',
    'Very consultative approach',
    'Excellent support throughout',
    'Made the decision easy',
    'Would work with again',
    'Professional and knowledgeable',
    'Outstanding service'
  ];
  ratings integer[] := array[4, 5, 5, 4, 5, 5, 4, 5, 4, 5, 5, 4, 4, 5, 5, 4, 5, 5, 4, 5];
begin
  select id into rep_id from public.sales_reps where slug = 'emily-rodriguez-outreach';
  
  for i in 1..20 loop
    insert into public.reviews (
      sales_rep_id,
      rating,
      title,
      review_text,
      pros,
      cons,
      would_recommend,
      verified
    ) values (
      rep_id,
      ratings[i],
      titles[i],
      'Emily made the sales process smooth and straightforward. She was always available to answer questions and provided excellent support during implementation. Her knowledge of sales engagement best practices was impressive.',
      'Very responsive, clear communicator, helpful resources, great demos',
      case when ratings[i] < 5 then 'Could provide more case studies upfront' else null end,
      ratings[i] >= 4,
      (i % 2) = 0
    );
  end loop;
end $$;

-- Reviews for David Williams (ZoomInfo) - 24 reviews
do $$
declare
  rep_id uuid;
  i integer;
  titles text[] := array[
    'Sales intelligence expert',
    'Great product knowledge',
    'Very professional experience',
    'Excellent communication',
    'Made the process smooth',
    'Highly recommend David',
    'Outstanding service',
    'Very knowledgeable and helpful',
    'Great at explaining features',
    'Smooth sales process',
    'Would work with again',
    'Professional and responsive',
    'Exceeded expectations',
    'Fantastic experience',
    'Very consultative approach',
    'Great partner for our team',
    'Excellent follow-through',
    'Made implementation easy',
    'Solid sales professional',
    'Very organized and thorough',
    'Great technical expertise',
    'Would highly recommend',
    'Professional and knowledgeable',
    'Outstanding support'
  ];
  ratings integer[] := array[5, 5, 4, 5, 5, 4, 5, 5, 4, 5, 5, 3, 5, 5, 4, 5, 5, 4, 4, 5, 5, 4, 5, 5];
begin
  select id into rep_id from public.sales_reps where slug = 'david-williams-zoominfo';
  
  for i in 1..24 loop
    insert into public.reviews (
      sales_rep_id,
      rating,
      title,
      review_text,
      pros,
      cons,
      would_recommend,
      verified
    ) values (
      rep_id,
      ratings[i],
      titles[i],
      'David provided excellent service throughout our evaluation and purchase process. His knowledge of the ZoomInfo platform and competitive landscape was impressive. He helped us understand how to maximize our investment in sales intelligence.',
      'Strategic thinker, understands sales intelligence, great support, excellent demos',
      case when ratings[i] < 5 then 'Contract negotiation was a bit lengthy' else null end,
      ratings[i] >= 4,
      (i % 3) = 0
    );
  end loop;
end $$;

-- Reviews for Jerry King (Snowflake) - 30 reviews
do $$
declare
  rep_id uuid;
  i integer;
  titles text[] := array[
    'Cloud data platform expert',
    'Exceptional technical knowledge',
    'Made our migration seamless',
    'Outstanding service and support',
    'Highly recommend Jerry',
    'Great experience from start to finish',
    'Very knowledgeable about data warehousing',
    'Professional and responsive',
    'Excellent product demonstrations',
    'Smooth implementation process',
    'Would definitely work with again',
    'Fantastic sales experience',
    'Really understood our data needs',
    'Great at explaining architecture',
    'Very consultative approach',
    'Exceeded our expectations',
    'Made the decision easy',
    'Outstanding technical expertise',
    'Great partner for our business',
    'Very patient and thorough',
    'Excellent communication throughout',
    'Solid sales professional',
    'Made the process smooth',
    'Great at ROI analysis',
    'Very organized and helpful',
    'Would highly recommend',
    'Professional and knowledgeable',
    'Fantastic support',
    'Great technical guidance',
    'Outstanding experience overall'
  ];
  ratings integer[] := array[5, 5, 5, 4, 5, 5, 4, 5, 5, 4, 5, 5, 5, 4, 5, 5, 4, 5, 5, 4, 5, 4, 5, 5, 4, 5, 5, 4, 5, 5];
begin
  select id into rep_id from public.sales_reps where slug = 'jerry-king-snowflake';
  
  for i in 1..30 loop
    insert into public.reviews (
      sales_rep_id,
      rating,
      title,
      review_text,
      pros,
      cons,
      would_recommend,
      verified
    ) values (
      rep_id,
      ratings[i],
      titles[i],
      'Jerry is an exceptional sales professional who truly understands cloud data platforms. He helped us architect the right solution for our data warehousing needs and was patient throughout the entire process. His technical expertise and consultative approach made all the difference.',
      'Technical expertise, consultative approach, excellent follow-through, great demos, patient with questions',
      case when ratings[i] < 5 then 'Initial meetings could be more concise' else null end,
      ratings[i] >= 4,
      (i % 2) = 0
    );
  end loop;
end $$;
