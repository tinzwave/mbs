import "server-only";
import { unstable_cache } from "next/cache";
import { db, type ArticleRow, type BusinessRow } from "./db";
import { COMPANIES, type Company } from "@/components/data";
import { ARTICLES, type Article, type Block } from "@/components/articles";

/** Cache tag for everything the admin can change. Admin actions call revalidatePath("/", "layout") after a change. */
export const CONTENT_TAG = "content";

const cached = <T,>(key: string, load: () => Promise<T[]>) =>
  unstable_cache(load, [key], { tags: [CONTENT_TAG], revalidate: 3600 });

const loadBusinesses = cached("businesses", async () => {
  const s = db();
  if (!s) return [] as BusinessRow[];
  const { data, error } = await s.from("businesses").select("*").order("created_at");
  if (error) throw error;
  return data as BusinessRow[];
});

const loadArticles = cached("articles", async () => {
  const s = db();
  if (!s) return [] as ArticleRow[];
  const { data, error } = await s.from("articles").select("*").order("published_on", { ascending: false });
  if (error) throw error;
  return data as ArticleRow[];
});

/** A database problem should never take the public site down: fall back to the built-in content. */
async function safe<T>(load: () => Promise<T[]>): Promise<T[]> {
  try { return await load(); } catch (e) { console.error("[content] Supabase read failed:", e); return []; }
}

export const businessToCompany = (b: BusinessRow): Company => ({
  id: b.slug, short: b.short_name, hero: b.image_url, about: b.about, name: b.name, tag: b.tagline,
  services: b.services, media: { type: "img", src: b.image_url }, custom: true,
});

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
  return [...COMPANIES, ...(await safe(loadBusinesses)).map(businessToCompany)];
}

export async function getCompanyBySlug(slug: string) {
  return (await getCompanies()).find((c) => c.id === slug);
}

export async function getArticles(): Promise<Article[]> {
  const companies = await getCompanies();
  const fromDb: Article[] = (await safe(loadArticles)).map((a) => ({
    slug: a.slug, title: a.title, excerpt: a.excerpt, company: a.company, date: a.published_on,
    image: a.image_url, body: parseBody(a.body),
  }));
  return [...ARTICLES, ...fromDb]
    .map((a) => ({ ...a, category: companies.find((c) => c.id === a.company)?.short ?? "MBS Group" }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getArticleBySlug(slug: string) {
  return (await getArticles()).find((a) => a.slug === slug);
}
