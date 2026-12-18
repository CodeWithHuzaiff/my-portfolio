-- Run this script once in your Supabase Dashboard -> SQL Editor

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Web App',
  description text not null,
  technologies text[] not null default '{}',
  image text not null,
  url text not null,
  code_url text,
  sort_order integer not null default 0,
  featured boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Keep updated_at current automatically
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row
  execute function public.set_updated_at();

-- Grant schema and table privileges
grant usage on schema public to anon, authenticated;
grant select on table public.projects to anon, authenticated;
grant insert, update, delete on table public.projects to authenticated;

-- Enable Row Level Security
alter table public.projects enable row level security;

-- Public read access for all portfolio visitors
drop policy if exists "Public can view projects" on public.projects;
create policy "Public can view projects"
  on public.projects
  for select
  to anon, authenticated
  using (true);

-- Authenticated admin write access (disable public signups in Supabase Auth settings)
drop policy if exists "Authenticated users can insert projects" on public.projects;
create policy "Authenticated users can insert projects"
  on public.projects
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated users can update projects" on public.projects;
create policy "Authenticated users can update projects"
  on public.projects
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated users can delete projects" on public.projects;
create policy "Authenticated users can delete projects"
  on public.projects
  for delete
  to authenticated
  using (true);

-- Seed initial portfolio projects (safe to run once)
insert into public.projects (name, category, description, technologies, image, url, code_url, sort_order, featured)
select * from (
  values
    (
      'StayNest',
      'Full-Stack Web Development',
      'An accommodation booking platform inspired by Airbnb. Built with a full-stack architecture, featuring user authentication, property listings, image uploads, and location-based functionality.',
      array['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Passport.js', 'Cloudinary', 'Mapbox'],
      'https://opengraph.githubassets.com/1/CodeWithHuzaiff/StayNest',
      'https://staynest-18dv.onrender.com/',
      'https://github.com/CodeWithHuzaiff/StayNest',
      1,
      true
    ),
    (
      'Spotify Clone',
      'Web App',
      'A pixel-perfect frontend clone of Spotify featuring a modern music player UI, responsive sidebar navigation, playlist browsing, and playback controls. Demonstrates strong CSS and JavaScript skills with attention to UI/UX detail.',
      array['JavaScript'],
      'https://opengraph.githubassets.com/1/CodeWithHuzaiff/spotify-clone',
      'https://spotify00.netlify.app/',
      'https://github.com/CodeWithHuzaiff/spotify-clone',
      2,
      true
    ),
    (
      'Currency Exchange Web App',
      'Web App',
      'A dynamic currency converter application that fetches real-time exchange rates from an external API. Features include multi-currency support, swap functionality, and a clean, responsive interface.',
      array['JavaScript'],
      'https://opengraph.githubassets.com/1/CodeWithHuzaiff/Currency-Exchange',
      'https://currencyexchange12.netlify.app/',
      'https://github.com/CodeWithHuzaiff/Currency-Exchange',
      3,
      true
    )
) as seed(name, category, description, technologies, image, url, code_url, sort_order, featured)
where not exists (select 1 from public.projects);
