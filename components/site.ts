/**
 * The site's public address, used for the sitemap, robots.txt and social share previews.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://mbsgroup.com.ng) once the domain is connected.
 * On Vercel it falls back to the project's production domain; locally, to localhost.
 */
const fromEnv =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  `http://localhost:${process.env.PORT || 3000}`;

export const SITE_URL = fromEnv.replace(/\/+$/, "");
