import "server-only";
import { db, type ArticleRow, type BusinessRow, type RegistrationRow } from "./db";

/** Uncached reads for the admin panel, which must always show the latest data. */

export async function listRegistrations(q = ""): Promise<RegistrationRow[]> {
  const s = db();
  if (!s) return [];
  let query = s.from("registrations").select("*").order("created_at", { ascending: false }).limit(5000);
  const term = q.replace(/[%,()]/g, " ").trim();
  if (term) query = query.or(["full_name", "email", "phone", "location"].map((c) => `${c}.ilike.%${term}%`).join(","));
  const { data, error } = await query;
  if (error) throw error;
  return data as RegistrationRow[];
}

export async function countRegistrations(sinceDays?: number) {
  const s = db();
  if (!s) return 0;
  let query = s.from("registrations").select("id", { count: "exact", head: true });
  if (sinceDays) query = query.gte("created_at", new Date(Date.now() - sinceDays * 864e5).toISOString());
  const { count, error } = await query;
  if (error) throw error;
  return count ?? 0;
}

export async function countRows(table: "businesses" | "articles") {
  const s = db();
  if (!s) return 0;
  const { count, error } = await s.from(table).select("id", { count: "exact", head: true });
  if (error) throw error;
  return count ?? 0;
}

export async function listBusinesses(): Promise<BusinessRow[]> {
  const s = db();
  if (!s) return [];
  const { data, error } = await s.from("businesses").select("*").order("sort_order").order("created_at");
  if (error) throw error;
  return data as BusinessRow[];
}

export async function getBusiness(id: string): Promise<BusinessRow | null> {
  const s = db();
  if (!s) return null;
  const { data } = await s.from("businesses").select("*").eq("id", id).maybeSingle();
  return data as BusinessRow | null;
}

export async function listArticles(): Promise<ArticleRow[]> {
  const s = db();
  if (!s) return [];
  const { data, error } = await s.from("articles").select("*").order("published_on", { ascending: false }).order("created_at", { ascending: false });
  if (error) throw error;
  return data as ArticleRow[];
}

export async function getArticleRow(id: string): Promise<ArticleRow | null> {
  const s = db();
  if (!s) return null;
  const { data } = await s.from("articles").select("*").eq("id", id).maybeSingle();
  return data as ArticleRow | null;
}

export const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { timeZone: "Africa/Lagos", day: "numeric", month: "short", year: "numeric" });

export const when = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { timeZone: "Africa/Lagos", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** WhatsApp link for a Nigerian number typed in any common format. */
export const waLink = (phone: string) => {
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("0")) d = "234" + d.slice(1);
  return `https://wa.me/${d}`;
};
