# Supabase Setup — Phase 3

This is the one part I can't do for you — creating a Supabase project
requires your own account. Everything else (schema, policies, storage
rules, client code) is already written and will just work once you
plug in your keys.

## 1. Create the project

1. Go to https://supabase.com and sign in (or create an account).
2. Click **New Project**.
3. Name it `addis-bet-properties`, pick a region close to Ethiopia
   (e.g. Europe West/Frankfurt is usually the lowest latency option),
   set a database password, and create it. Wait ~2 minutes for provisioning.

## 2. Run the migrations

In your Supabase project, open **SQL Editor** → **New query**, then run
each file in `supabase/migrations/` **in order**, one at a time:

1. `0001_init.sql` — creates the `properties`, `property_images`,
   `property_features`, and `site_settings` tables.
2. `0002_rls_policies.sql` — locks the tables down (public can read
   published properties only; writes require an authenticated admin).
3. `0003_storage.sql` — creates the `property-images` and `floor-plans`
   storage buckets with the same public-read / admin-write rules.

## 3. Create your admin account

Go to **Authentication → Users → Add user** and create yourself an
account (email + password). This is the only account you need — the
site treats any authenticated user as the admin (see the RLS policies
in `0002_rls_policies.sql`). You'll log into `/admin/login` with these
credentials once Phase 4 builds that page.

## 4. Get your API keys

Go to **Project Settings → API**. You'll need:

- **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- **anon / public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (only needed later,
  for admin image uploads — keep this one secret, never prefix it with
  `NEXT_PUBLIC_`)

## 5. Set your environment variables

```bash
cp .env.local.example .env.local
```

Then fill in the three values above in `.env.local`. This file is
already in `.gitignore` — never commit it.

## 6. Verify it works

```bash
npm run dev
```

Visit `http://localhost:3000` — no errors should appear in the
terminal about missing Supabase env vars. I'll add a temporary check
page in the next message so you can confirm the DB connection and
RLS policies are actually working before we move to Phase 4.
