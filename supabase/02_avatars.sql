-- Run once in Supabase SQL Editor. Public avatars, authenticated owner writes only.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('avatars','avatars',true,524288,array['image/jpeg'])
on conflict (id) do update set public=true,file_size_limit=524288,allowed_mime_types=array['image/jpeg'];
create policy "fb avatar select own" on storage.objects for select to authenticated using (bucket_id='avatars' and name=auth.uid()::text||'/avatar.jpg');
create policy "fb avatar insert own" on storage.objects for insert to authenticated with check (bucket_id='avatars' and name=auth.uid()::text||'/avatar.jpg');
create policy "fb avatar update own" on storage.objects for update to authenticated using (bucket_id='avatars' and name=auth.uid()::text||'/avatar.jpg') with check (bucket_id='avatars' and name=auth.uid()::text||'/avatar.jpg');
create policy "fb avatar delete own" on storage.objects for delete to authenticated using (bucket_id='avatars' and name=auth.uid()::text||'/avatar.jpg');
-- Prevent users from reserving future generated nicknames.
create or replace function public.fb_guard_nickname() returns trigger language plpgsql set search_path='' as $$ begin if new.nickname is distinct from old.nickname and new.nickname ~* '^Farmer-[0-9]+$' then raise exception 'Reserved nickname' using errcode='23514'; end if; return new; end $$;
create trigger fb_guard_nickname before update of nickname on public.profiles for each row execute function public.fb_guard_nickname();
