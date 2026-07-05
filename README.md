# Peel — a sticker-first social app

A minimal, non-Facebook-looking starting point: registration + login wired to
Supabase Auth, deployable on Vercel.

## 1. Create your Supabase project
1. Go to supabase.com → New project.
2. In the SQL editor, run `supabase/schema.sql` from this repo. It creates
   `profiles` and `stickers` tables with Row Level Security already turned on.
3. In **Project Settings → API**, copy the Project URL and anon public key.
4. (Optional, for the "Continue with Google" button) In **Authentication →
   Providers**, enable Google and add your OAuth client ID/secret.

## 2. Configure environment variables
Copy `.env.local.example` to `.env.local` and fill in the two Supabase values.

```
cp .env.local.example .env.local
```

## 3. Run locally
```
npm install
npm run dev
```
Visit http://localhost:3000 — you'll land on the sticker-sheet homepage, with
`/register` and `/login` wired to real Supabase Auth calls.

## 4. Deploy to Vercel
1. Push this folder to a GitHub repo.
2. In Vercel, "Add New Project" → import the repo.
3. Add the two environment variables (`NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`) in the Vercel project settings.
4. Deploy. Vercel auto-detects Next.js, no build config needed.

## What's built so far
- Landing page with a distinct "sticker sheet" visual identity (dark navy,
  pink/lime accents, die-cut card edges) — intentionally not blue-and-white.
  Shows "Go to your sheet" instead of Log in/Register once you're signed in.
- `/register`: name, username, email, password, birthday (13+ age gate),
  creates an `auth.users` row plus a `profiles` row.
- `/login`: email/password + Google OAuth button, redirects to `/dashboard`.
- `/dashboard`: the real logged-in home. Server-side session check —
  redirects to `/login` if you're not authenticated. Shows your name/username
  and a logout button.
- `middleware.ts` keeps Supabase sessions refreshed across requests.
- `supabase/schema.sql`: `profiles` + `stickers` tables, both RLS-protected
  so users can only write their own rows.

## Not built yet (next steps)
- The feed, friends/connections, and posts tables.
- The sticker-maker flow itself (upload → background removal → stylize →
  save to `stickers` table) — this needs an image-generation API called from
  a Vercel serverless function, since that key must stay server-side.
- Profile pages, privacy audience settings, inner-circle groups.

Say the word and we'll build the next piece — the feed/posts schema and UI
is the natural next step after auth.
