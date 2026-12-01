-- SportsPredict guest community chat
-- Run this script in Supabase SQL Editor for your project.

create extension if not exists pgcrypto;

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  nickname text not null check (char_length(trim(nickname)) between 2 and 20),
  body text not null check (char_length(trim(body)) between 1 and 300),
  guest_session uuid not null,
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_created_at_idx
  on public.chat_messages (created_at desc);

create table if not exists public.chat_reports (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.chat_messages(id) on delete cascade,
  reason text not null check (char_length(trim(reason)) between 2 and 120),
  reporter_session uuid not null,
  created_at timestamptz not null default now()
);

create index if not exists chat_reports_message_id_idx
  on public.chat_reports (message_id);

alter table public.chat_messages enable row level security;
alter table public.chat_reports enable row level security;

drop policy if exists "Anyone can read recent community messages" on public.chat_messages;
create policy "Anyone can read recent community messages"
  on public.chat_messages for select
  to anon, authenticated
  using (created_at > now() - interval '7 days');

drop policy if exists "Guests can post bounded messages" on public.chat_messages;
create policy "Guests can post bounded messages"
  on public.chat_messages for insert
  to anon, authenticated
  with check (
    char_length(trim(nickname)) between 2 and 20
    and char_length(trim(body)) between 1 and 300
    and nickname !~ '[[:cntrl:]]'
  );

drop policy if exists "Guests can submit reports" on public.chat_reports;
create policy "Guests can submit reports"
  on public.chat_reports for insert
  to anon, authenticated
  with check (
    char_length(trim(reason)) between 2 and 120
    and exists (
      select 1 from public.chat_messages m
      where m.id = message_id
        and m.created_at > now() - interval '7 days'
    )
  );

create or replace function public.enforce_guest_chat_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if exists (
    select 1 from public.chat_messages
    where guest_session = new.guest_session
      and created_at > now() - interval '5 seconds'
  ) then
    raise exception 'Please wait before sending another message.';
  end if;

  if (
    select count(*) from public.chat_messages
    where guest_session = new.guest_session
      and created_at > now() - interval '1 minute'
  ) >= 8 then
    raise exception 'Message limit reached. Please try again later.';
  end if;

  return new;
end;
$$;

drop trigger if exists chat_message_rate_limit on public.chat_messages;
create trigger chat_message_rate_limit
  before insert on public.chat_messages
  for each row execute function public.enforce_guest_chat_rate_limit();

-- Enable realtime updates for new messages.
do $$
begin
  alter publication supabase_realtime add table public.chat_messages;
exception
  when duplicate_object then null;
  when undefined_object then null;
end $$;

-- Keep the public chat history short and reduce unnecessary personal-data retention.
create or replace function public.delete_old_chat_messages()
returns void
language sql
security definer
set search_path = public
as $$
  delete from public.chat_messages where created_at < now() - interval '7 days';
$$;

