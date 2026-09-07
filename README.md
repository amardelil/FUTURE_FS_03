# Addis Bet Properties

Premium real-estate website for properties in Addis Ababa, Ethiopia.

> Status: **Phase 1 — Project Setup** complete. This is scaffold only —
> no visual design or database wiring yet. See phases below.

## Tech Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Supabase (Postgres,
Storage, Auth)

## Getting Started

```bash
npm install
cp .env.local.example .env.local   # then fill in your Supabase keys
npm run dev
```

Open http://localhost:3000.

## Project Structure

```
src/
  app/                 Routes (App Router)
    properties/[slug]/ Public property detail pages
    admin/              Admin dashboard (auth-protected)
  components/           Public site UI components
  components/admin/     Admin dashboard UI components
  lib/supabase/         Supabase client (browser + server)
  types/                Shared TypeScript types
  data/                 Temporary placeholder data (removed once Supabase is wired up)
```

## Development Phases

1. **Project setup** ✅ (this commit)
2. Design system (colors, type, spacing, components)
3. Database & auth (Supabase schema, storage, env vars)
4. Admin dashboard (CRUD for properties, images, features, location)
5. Public website (all sections, wired to Supabase)
6. Responsive & polish
7. SEO & performance
8. Deployment (Vercel)
9. Portfolio writeup

## Environment Variables

See `.env.local.example`. Never commit `.env.local` or expose the
Supabase service role key to the browser.
