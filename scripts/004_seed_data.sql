-- Seed some sample companies
insert into public.companies (name, slug, industry, website, description) values
  ('Salesforce', 'salesforce', 'CRM Software', 'https://salesforce.com', 'Leading CRM platform for sales, service, and marketing teams'),
  ('HubSpot', 'hubspot', 'Marketing Automation', 'https://hubspot.com', 'Inbound marketing, sales, and service software'),
  ('Gong', 'gong', 'Revenue Intelligence', 'https://gong.io', 'Revenue intelligence platform that captures customer interactions'),
  ('Outreach', 'outreach', 'Sales Engagement', 'https://outreach.io', 'Sales engagement platform for modern sales teams'),
  ('ZoomInfo', 'zoominfo', 'Sales Intelligence', 'https://zoominfo.com', 'Go-to-market intelligence platform')
on conflict (slug) do nothing;

-- Seed some sample sales reps
insert into public.sales_reps (company_id, first_name, last_name, slug, title) 
select 
  c.id,
  'John',
  'Smith',
  'john-smith-salesforce',
  'Account Executive'
from public.companies c where c.slug = 'salesforce'
on conflict (slug) do nothing;

insert into public.sales_reps (company_id, first_name, last_name, slug, title) 
select 
  c.id,
  'Sarah',
  'Johnson',
  'sarah-johnson-hubspot',
  'Senior Sales Representative'
from public.companies c where c.slug = 'hubspot'
on conflict (slug) do nothing;

insert into public.sales_reps (company_id, first_name, last_name, slug, title) 
select 
  c.id,
  'Michael',
  'Chen',
  'michael-chen-gong',
  'Enterprise Account Executive'
from public.companies c where c.slug = 'gong'
on conflict (slug) do nothing;

insert into public.sales_reps (company_id, first_name, last_name, slug, title) 
select 
  c.id,
  'Emily',
  'Rodriguez',
  'emily-rodriguez-outreach',
  'Sales Development Representative'
from public.companies c where c.slug = 'outreach'
on conflict (slug) do nothing;

insert into public.sales_reps (company_id, first_name, last_name, slug, title) 
select 
  c.id,
  'David',
  'Williams',
  'david-williams-zoominfo',
  'Account Executive'
from public.companies c where c.slug = 'zoominfo'
on conflict (slug) do nothing;
