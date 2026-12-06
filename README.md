# MBS Group of Companies

Website for MBS Group of Companies, Port Harcourt, Nigeria. Built with Next.js (App Router). Public pages are static and refresh when the admin changes content.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Editing content

- Companies, services, phone number: `components/data.ts` and `components/details.ts`
- Articles: `components/articles.ts` (add an entry to publish a new article)
- Images and videos: `public/images`, `public/videos`

## Real estate class, admin panel and email

- Registration form: `/real-estate-class`. Each registration is saved in Supabase and emailed to `REGISTRATION_EMAIL`.
- Admin panel: `/admin` (sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`). See registrations (and download them as CSV), add/edit/delete businesses and articles.

One-time setup:
1. In Supabase, open SQL Editor and run `supabase/schema.sql`.
2. Add the variables in `.env.example` to Vercel → Project → Settings → Environment Variables (and to `.env.local` to run locally), then redeploy.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`) so the sitemap, robots.txt and social previews use the real domain.

`legacy/` holds the original single-page version of the site and is not used by the Next.js app.
