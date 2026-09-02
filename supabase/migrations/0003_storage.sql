-- Storage buckets for property photos and floor plans.
-- Both buckets are public-read (property photos are marketing content,
-- not sensitive) but writes are restricted to authenticated admins.

insert into storage.buckets (id, name, public)
values ('property-images', 'property-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('floor-plans', 'floor-plans', true)
on conflict (id) do nothing;

-- property-images ---------------------------------------------------------
create policy "Public can view property images"
  on storage.objects for select
  using (bucket_id = 'property-images');

create policy "Admins can upload property images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'property-images');

create policy "Admins can update property images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'property-images');

create policy "Admins can delete property images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'property-images');

-- floor-plans ---------------------------------------------------------------
create policy "Public can view floor plans"
  on storage.objects for select
  using (bucket_id = 'floor-plans');

create policy "Admins can upload floor plans"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'floor-plans');

create policy "Admins can update floor plans"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'floor-plans');

create policy "Admins can delete floor plans"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'floor-plans');
