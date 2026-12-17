create table enquiries (
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  name text not null check (length(name) < 120), phone text not null check (length(phone) < 30),
  email text, style text, placement text, size text,
  idea text not null check (length(idea) < 3000), image_path text);
alter table enquiries enable row level security;
create policy "public submit" on enquiries for insert to anon with check (true);
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('references','references',false,5242880,'{image/jpeg,image/png,image/webp}');
create policy "public upload" on storage.objects for insert to anon with check (bucket_id = 'references');
