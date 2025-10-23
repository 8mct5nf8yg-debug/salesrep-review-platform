-- Add headshot_url column to sales_reps table
ALTER TABLE public.sales_reps 
ADD COLUMN IF NOT EXISTS headshot_url text;
