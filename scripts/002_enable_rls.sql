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
