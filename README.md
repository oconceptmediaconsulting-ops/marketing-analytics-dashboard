# Marketing Analytics Dashboard
A dependency-free dashboard for campaign reporting, backed by invented data. Demonstrates commercial analytics, JavaScript, responsive data visualisation and a PostgreSQL/Supabase-ready schema.

## Run locally
Requires Node.js 20+ for tests and Python 3 for the static web server.
```sh
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://localhost:8000
npm test
```

## What it demonstrates
- Date and channel filters; blended ROAS, CPL and lead-to-customer conversion.
- Bar comparison and accessible source table.
- SQL constraints, aggregation and a reporting view using decimal arithmetic and safe denominators.
- Separate UI and testable business logic.

`sql/schema.sql` creates the demonstration table and reporting view in PostgreSQL (including a Supabase SQL editor). `sql/seed.sql` adds the same synthetic figures as the browser sample. The UI runs offline with local data; it is not connected to a live Supabase project. Example query: `SELECT * FROM campaign_channel_month ORDER BY month, channel;`. For a production deployment, implement tenant-specific authorisation, RLS policies and ingestion validation.

Metrics use attributed revenue, not incremental lift. The sample contains no private campaign figures.
