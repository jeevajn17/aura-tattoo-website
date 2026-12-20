-- Run once in the Supabase SQL editor.
create table owners (user_id uuid primary key references auth.users on delete cascade);
create table reviews (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 60),
  rating int not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 10 and 600),
  hidden boolean not null default false);
create table review_attempts (ip_hash text not null, created_at timestamptz not null default now());
create index on review_attempts (ip_hash, created_at);
alter table owners enable row level security;
alter table reviews enable row level security;
alter table review_attempts enable row level security; -- no policies: only the Edge Function (service role) can use it
create policy "owner reads own row" on owners for select to authenticated using (user_id = auth.uid());
create policy "public reads visible" on reviews for select to anon, authenticated using (hidden = false);
create policy "owner reads all" on reviews for select to authenticated using (exists (select 1 from owners where user_id = auth.uid()));
create policy "owner updates" on reviews for update to authenticated using (exists (select 1 from owners where user_id = auth.uid())) with check (exists (select 1 from owners where user_id = auth.uid()));
create policy "owner deletes" on reviews for delete to authenticated using (exists (select 1 from owners where user_id = auth.uid()));
-- No insert policy: reviews are inserted only by the submit-review function.
-- After creating your owner user (Authentication > Users), run:
--   insert into owners (user_id) values ('<your-user-uuid>');
