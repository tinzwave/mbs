# MBS Group of Companies

Website for MBS Group of Companies, Port Harcourt, Nigeria. Built with Next.js (App Router), fully static.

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

## Deploying

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`) so the sitemap, robots.txt and social previews use the real domain.

`legacy/` holds the original single-page version of the site and is not used by the Next.js app.
