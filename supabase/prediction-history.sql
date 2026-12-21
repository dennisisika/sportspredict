-- SportsPredict prediction accuracy archive
-- Run once in Supabase SQL Editor before enabling the accuracy tracker.
create table if not exists public.prediction_history (
  provider_event_id text primary key,
  prediction jsonb not null,
  captured_at timestamptz not null default now()
);
create index if not exists prediction_history_captured_at_idx
  on public.prediction_history (captured_at desc);
alter table public.prediction_history enable row level security;
drop policy if exists "Public can read archived predictions" on public.prediction_history;
create policy "Public can read archived predictions"
  on public.prediction_history for select to anon, authenticated using (true);
-- Inserts/updates are performed by the GitHub Actions service-role workflow.

grant select on public.prediction_history to anon, authenticated;
