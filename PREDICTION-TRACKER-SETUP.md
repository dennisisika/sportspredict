# TeamPredict prediction performance tracker

## What it does
- A GitHub Actions workflow runs every 15 minutes and can also be started manually.
- It reads upcoming fixtures, recent completed results and standings from Supabase.
- It calculates the same current TeamPredict form-based projected score used on All Predictions.
- It saves the first forecast for each fixture before kick-off. Later runs do not overwrite it.
- The performance page compares saved forecasts with final fixture scores.

## One-time Supabase setup
1. Open the TeamPredict Supabase project.
2. Open **SQL Editor** and create a new query.
3. Copy and run the complete SQL from `supabase/migrations/202612190001_prediction_snapshots.sql`.
4. Confirm that the `public.prediction_snapshots` table exists.

The migration enables public read-only access for the performance page. It does not grant public insert, update or delete access. Writes are performed by GitHub Actions using the existing `SUPABASE_SECRET_KEY` repository secret.

## Enable and test capture
1. Open the repository's **Actions** tab.
2. Select **Record pre-match predictions**.
3. Choose **Run workflow** to start the first capture.
4. Check the run log for `Forecast capture completed`.
5. Open `prediction-performance.html` and confirm the recorded count appears.

The workflow also runs every 15 minutes. It captures fixtures up to 10 days ahead. A fixture is stored once, and the saved score is never replaced by a later forecast.

## Measurement rules
- Outcome accuracy means the forecast correctly predicted home win, draw or away win.
- Exact-score accuracy means both predicted goals match the final score.
- Only forecasts saved before kick-off are included.
- Historical fixtures from before this tracker was enabled are not backfilled.
- Accuracy remains pending until the corresponding fixture row has a recognised full-time status and final scores.
- Model version is recorded as `tp-form-v1`; future model changes should use a new version rather than rewriting old records.

## Required repository secrets
The workflow uses the existing secrets:
- `SUPABASE_URL`
- `SUPABASE_SECRET_KEY`

Do not put the service-role/secret key in browser code or in `data/supabase-public-config.json`.
