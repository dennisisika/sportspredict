-- SportsPredict monetisation foundation
-- Run this file in Supabase SQL Editor. It does not configure payment processing.
begin;

create table if not exists public.sp_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.sp_subscription_plans (
  id text primary key,
  name text not null,
  price_minor integer not null default 0 check (price_minor >= 0),
  currency text not null default 'KES',
  billing_interval text not null default 'month' check (billing_interval in ('month','year','none')),
  features jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.sp_user_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id text not null references public.sp_subscription_plans(id),
  status text not null default 'pending' check (status in ('pending','active','past_due','cancelled','expired')),
  starts_at timestamptz,
  ends_at timestamptz,
  provider text,
  provider_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists sp_user_subscriptions_user_idx on public.sp_user_subscriptions(user_id, created_at desc);
create index if not exists sp_user_subscriptions_status_idx on public.sp_user_subscriptions(status, ends_at);

insert into public.sp_subscription_plans(id,name,price_minor,currency,billing_interval,features)
values
('free','Free',0,'KES','none','["Fixtures and live scores","Basic match predictions","Basic match insights","Daily Challenge"]'::jsonb),
('premium','Premium',29900,'KES','month','["Advanced match intelligence","Prediction confidence analysis","Historical prediction performance","Advanced accumulator analysis","Personalised match alerts"]'::jsonb),
('premium_plus','Premium Plus',59900,'KES','month','["Everything in Premium","Advanced team comparisons","Detailed statistical breakdowns","Customised league reports","Extended prediction history"]'::jsonb)
on conflict (id) do update set name=excluded.name,price_minor=excluded.price_minor,currency=excluded.currency,billing_interval=excluded.billing_interval,features=excluded.features;

create or replace function public.sp_handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.sp_profiles(id,display_name)
  values(new.id, coalesce(new.raw_user_meta_data ->> 'full_name', split_part(coalesce(new.email,''),'@',1)))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists sp_on_auth_user_created on auth.users;
create trigger sp_on_auth_user_created after insert on auth.users
for each row execute function public.sp_handle_new_user();

alter table public.sp_profiles enable row level security;
alter table public.sp_subscription_plans enable row level security;
alter table public.sp_user_subscriptions enable row level security;

drop policy if exists "Users can read own SportsPredict profile" on public.sp_profiles;
create policy "Users can read own SportsPredict profile" on public.sp_profiles for select to authenticated using (auth.uid() = id);
drop policy if exists "Users can update own SportsPredict profile" on public.sp_profiles;
create policy "Users can update own SportsPredict profile" on public.sp_profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
drop policy if exists "Anyone can read active SportsPredict plans" on public.sp_subscription_plans;
create policy "Anyone can read active SportsPredict plans" on public.sp_subscription_plans for select to anon, authenticated using (is_active = true);
drop policy if exists "Users can read own SportsPredict subscriptions" on public.sp_user_subscriptions;
create policy "Users can read own SportsPredict subscriptions" on public.sp_user_subscriptions for select to authenticated using (auth.uid() = user_id);

grant select on public.sp_subscription_plans to anon, authenticated;
grant select, update on public.sp_profiles to authenticated;
grant select on public.sp_user_subscriptions to authenticated;
revoke insert, update, delete on public.sp_user_subscriptions from anon, authenticated;
revoke insert, update, delete on public.sp_subscription_plans from anon, authenticated;

commit;
