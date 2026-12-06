import "server-only";
import { unstable_cache } from "next/cache";
import { db, type ArticleRow, type BusinessRow } from "./db";
import { COMPANIES, allServices, type Company } from "@/components/data";
import { ARTICLES, type Article, type Block } from "@/components/articles";
import { DETAILS } from "@/components/details";

/**
 * Businesses and articles live in Supabase and are managed from /admin.
 * The copies in components/*.ts are only a fallback, used when Supabase isn't configured or can't be reached,
 * and the starting content loaded by scripts/seed-content.mts.
 */
export const CONTENT_TAG = "content";

const cached = <T,>(key: string, load: () => Promise<T[]>) =>
  unstable_cache(load, [key], { tags: [CONTENT_TAG], revalidate: 3600 });

const loadBusinesses = cached("businesses-v2", async () => {
  const { data, error } = await db()!.from("businesses").select("*").order("sort_order").order("created_at");
  if (error) throw error;
  return data as BusinessRow[];
});

const loadArticles = cached("articles-v2", async () => {
  const { data, error } = await db()!.from("articles").select("*").order("published_on", { ascending: false }).order("created_at", { ascending: false });
  if (error) throw error;
  return data as ArticleRow[];
});

/** Reads from Supabase; on any problem falls back to the built-in content so the site never goes blank. */
async function fromDb<T>(load: () => Promise<T[]>): Promise<T[] | null> {
  if (!db()) return null;
  try { return await load(); } catch (e) { console.error("[content] Supabase read failed:", e); return null; }
}

/** The photo a built-in company was seeded with: while it's unchanged, the company keeps its film clip. */
const seededImage = (c: Company) => (c.media.type === "img" ? c.media.src : c.media.poster);

export function businessToCompany(b: BusinessRow): Company {
  const original = COMPANIES.find((c) => c.id === b.slug);
  const untouched = original && b.image_url === seededImage(original);
  return {
    id: b.slug, short: b.short_name, name: b.name, tag: b.tagline, about: b.about, services: b.services,
    hero: untouched ? original.hero : b.image_url,
    media: untouched ? original.media : { type: "img", src: b.image_url },
    clip: Boolean(untouched),
  };
}

const BUILTIN_COMPANIES: Company[] = COMPANIES.map((c) => ({
  ...c, about: DETAILS[c.id]?.overview.join("\n\n") ?? c.about, services: allServices(c), clip: true,
}));

/**
 * Article bodies are typed in the admin as plain text:
 * blank line = new paragraph, "## " = heading, lines starting "- " = bullet list, "> " = quote.
 */
export function parseBody(text: string): Block[] {
  return text.replace(/\r/g, "").split(/\n\s*\n/).map((chunk) => chunk.trim()).filter(Boolean).map((chunk): Block => {
    const lines = chunk.split("\n").map((l) => l.trim());
    if (chunk.startsWith("## ")) return { h: chunk.slice(3).trim() };
    if (lines.every((l) => /^[-*] /.test(l))) return { ul: lines.map((l) => l.slice(2).trim()) };
    if (chunk.startsWith("> ")) return { quote: lines.map((l) => l.replace(/^> ?/, "")).join(" ") };
    return { p: lines.join(" ") };
  });
}

export async function getCompanies(): Promise<Company[]> {
  return (await fromDb(loadBusinesses))?.map(businessToCompany) ?? BUILTIN_COMPANIES;
}

export async function getCompanyBySlug(slug: string) {
  return (await getCompanies()).find((c) => c.id === slug);
}

export async function getArticles(): Promise<Article[]> {
  const companies = await getCompanies();
  const rows = await fromDb(loadArticles);
  const list: Article[] = rows
    ? rows.map((a) => ({ slug: a.slug, title: a.title, excerpt: a.excerpt, company: a.company, date: a.published_on, image: a.image_url, body: parseBody(a.body) }))
    : [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
  return list.map((a) => ({ ...a, category: companies.find((c) => c.id === a.company)?.short ?? "MBS Group" }));
}

export async function getArticleBySlug(slug: string) {
  return (await getArticles()).find((a) => a.slug === slug);
}
