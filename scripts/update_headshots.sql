-- Update headshot URLs for all sales reps with actual images

UPDATE public.sales_reps
SET headshot_url = '/headshots/jerry.jpeg'
WHERE slug = 'jerry-king-snowflake';

UPDATE public.sales_reps
SET headshot_url = '/headshots/sarah.jpeg'
WHERE slug = 'sarah-johnson-hubspot';

UPDATE public.sales_reps
SET headshot_url = '/headshots/emily.jpeg'
WHERE slug = 'emily-rodriguez-outreach';

UPDATE public.sales_reps
SET headshot_url = '/headshots/john.jpeg'
WHERE slug = 'john-smith-salesforce';

UPDATE public.sales_reps
SET headshot_url = '/headshots/michael.jpeg'
WHERE slug = 'michael-chen-gong';

UPDATE public.sales_reps
SET headshot_url = '/headshots/david.jpeg'
WHERE slug = 'david-williams-zoominfo';
