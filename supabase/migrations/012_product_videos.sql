-- Up to 2 videos per product, shown in the product page gallery.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-videos', 'product-videos', true, 52428800, array['video/mp4', 'video/webm', 'video/quicktime'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy "product videos public read" on storage.objects for select using (bucket_id = 'product-videos');
create policy "product videos admin insert" on storage.objects for insert with check (bucket_id = 'product-videos' and public.is_admin());
create policy "product videos admin update" on storage.objects for update using (bucket_id = 'product-videos' and public.is_admin());
create policy "product videos admin delete" on storage.objects for delete using (bucket_id = 'product-videos' and public.is_admin());

create table public.product_videos (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  video_url text not null,
  storage_path text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index product_videos_product_idx on public.product_videos(product_id);

alter table public.product_videos enable row level security;
create policy "videos admin all" on public.product_videos for all using (public.is_admin()) with check (public.is_admin());
create policy "videos public read" on public.product_videos for select
  using (public.is_admin() or exists (select 1 from public.products p where p.id = product_videos.product_id and p.is_active));

-- At most 2 videos per product.
create or replace function public.product_videos_limit() returns trigger
language plpgsql set search_path = public as $$
begin
  if (select count(*) from public.product_videos where product_id = new.product_id) >= 2 then
    raise exception 'A product can have at most 2 videos';
  end if;
  return new;
end $$;
create trigger product_videos_limit before insert on public.product_videos
  for each row execute function public.product_videos_limit();
