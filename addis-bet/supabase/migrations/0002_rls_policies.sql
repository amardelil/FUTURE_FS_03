-- Row Level Security
-- MVP model: any authenticated Supabase Auth user is treated as an admin
-- (there's one owner account). Public visitors get read-only access to
-- published properties only.

alter table public.properties enable row level security;
alter table public.property_images enable row level security;
alter table public.property_features enable row level security;
alter table public.site_settings enable row level security;

-- properties -----------------------------------------------------------
create policy "Public can read published properties"
  on public.properties for select
  using (is_published = true);

create policy "Admins can read all properties"
  on public.properties for select
  to authenticated
  using (true);

create policy "Admins can insert properties"
  on public.properties for insert
  to authenticated
  with check (true);

create policy "Admins can update properties"
  on public.properties for update
  to authenticated
  using (true)
  with check (true);

create policy "Admins can delete properties"
  on public.properties for delete
  to authenticated
  using (true);

-- property_images --------------------------------------------------------
create policy "Public can read images of published properties"
  on public.property_images for select
  using (
    exists (
      select 1 from public.properties p
      where p.id = property_images.property_id and p.is_published = true
    )
  );

create policy "Admins can manage images"
  on public.property_images for all
  to authenticated
  using (true)
  with check (true);

-- property_features -------------------------------------------------------
create policy "Public can read features of published properties"
  on public.property_features for select
  using (
    exists (
      select 1 from public.properties p
      where p.id = property_features.property_id and p.is_published = true
    )
  );

create policy "Admins can manage features"
  on public.property_features for all
  to authenticated
  using (true)
  with check (true);

-- site_settings ----------------------------------------------------------
create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

create policy "Admins can update site settings"
  on public.site_settings for update
  to authenticated
  using (true)
  with check (true);
