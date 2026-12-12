alter table public.blogs
  add column if not exists backlink_url text;

notify pgrst, 'reload schema';
