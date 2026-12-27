-- الخطوة 3: لوحة الإدارة
alter table public.listings add column rejected boolean not null default false;

create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
insert into public.admins values ('14630e9d-9af8-40d6-81cb-7ca45a08df16');

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

create policy "admin reads all" on public.listings
  for select to authenticated using (public.is_admin());

-- الموافقة والرفض للمدير فقط
create function public.review_listing(listing bigint, ok boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  update public.listings set approved = ok, rejected = not ok where id = listing;
end $$;

revoke execute on function public.review_listing(bigint, boolean) from public, anon;
grant execute on function public.review_listing(bigint, boolean) to authenticated;

-- السعي المحصّل: يراه المدير فقط
create table public.commissions (
  listing_id   bigint primary key references public.listings(id),
  amount       numeric not null,
  collected_at timestamptz not null default now()
);
alter table public.commissions enable row level security;
revoke all on public.commissions from anon, authenticated;
grant select, insert on public.commissions to authenticated;
create policy "admin only" on public.commissions
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
