-- SEO copy for category pages (shop?category=...)
alter table public.categories
  add column if not exists seo_title text check (seo_title is null or char_length(seo_title) <= 120),
  add column if not exists seo_description text check (seo_description is null or char_length(seo_description) <= 320),
  add column if not exists seo_intro text check (seo_intro is null or char_length(seo_intro) <= 400),
  add column if not exists seo_content text check (seo_content is null or char_length(seo_content) <= 8000);
