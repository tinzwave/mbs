/**
 * Copies the businesses and articles that were written into the code into Supabase, so the admin
 * panel can edit and delete them. Safe to run again: anything already in the database is left alone.
 *
 *   node --env-file=.env.local scripts/seed-content.mts
 */
import { createClient } from "@supabase/supabase-js";
import { COMPANIES, allServices } from "../components/data.ts";
import { ARTICLES, type Block } from "../components/articles.ts";
import { DETAILS } from "../components/details.ts";

const s = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

const toText = (blocks: Block[]) =>
  blocks.map((b) => ("h" in b ? `## ${b.h}` : "p" in b ? b.p : "quote" in b ? `> ${b.quote}` : b.ul.map((li) => `- ${li}`).join("\n"))).join("\n\n");

const businesses = COMPANIES.map((c, i) => ({
  slug: c.id,
  name: c.name,
  short_name: c.short,
  tagline: c.tag,
  about: DETAILS[c.id]?.overview.join("\n\n") ?? c.about,
  services: allServices(c),
  image_url: c.media.type === "img" ? c.media.src : c.media.poster,
  sort_order: i + 1,
}));

const articles = ARTICLES.map((a) => ({
  slug: a.slug, title: a.title, excerpt: a.excerpt, company: a.company, published_on: a.date, image_url: a.image, body: toText(a.body),
}));

const b = await s.from("businesses").upsert(businesses, { onConflict: "slug", ignoreDuplicates: true }).select("slug");
const a = await s.from("articles").upsert(articles, { onConflict: "slug", ignoreDuplicates: true }).select("slug");
if (b.error || a.error) { console.error(b.error ?? a.error); process.exit(1); }
console.log(`Added ${b.data.length} businesses and ${a.data.length} articles (existing ones were kept as they are).`);
