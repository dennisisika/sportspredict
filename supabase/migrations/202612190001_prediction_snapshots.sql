-- TeamPredict historical prediction snapshots
-- Apply this migration in the Supabase SQL Editor before enabling the workflow.

create table if not exists public.prediction_snapshots (
  fixture_provider_id text primary key,
  home_team_id text not null,
  away_team_id text not null,
  league_id text,
  kickoff timestamptz not null,
  predicted_home_score integer not null,
  predicted_away_score integer not null,
  model_version text not null default 'tp-form-v1',
  captured_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists prediction_snapshots_kickoff_idx
  on public.prediction_snapshots (kickoff desc);

alter table public.prediction_snapshots enable row level security;

drop policy if exists "Public can read prediction snapshots" on public.prediction_snapshots;
create policy "Public can read prediction snapshots"
  on public.prediction_snapshots for select
  to anon, authenticated
  using (true);

-- No public insert/update/delete policy is created.
-- The scheduled GitHub Action writes using the Supabase service-role secret.
