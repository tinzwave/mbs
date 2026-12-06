"use server";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { db, BUCKET } from "@/lib/db";
import { requireAdmin, credentialsMatch, startSession, endSession, adminConfigured } from "@/lib/auth";
import { CONTENT_TAG } from "@/lib/content";

export type FormState = { error?: string; email?: string };

const str = (form: FormData, k: string, max = 500) => String(form.get(k) ?? "").trim().slice(0, max);

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "item";

function uniqueSlug(base: string, taken: string[]) {
  let slug = base, n = 2;
  while (taken.includes(slug)) slug = `${base}-${n++}`;
  return slug;
}

const MAX_IMAGE = 4 * 1024 * 1024;

/** Uploads an image to Supabase Storage and returns its public URL, or an error message. */
async function uploadImage(file: FormDataEntryValue | null, folder: string): Promise<{ url?: string; error?: string }> {
  if (!(file instanceof File) || file.size === 0) return {};
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type)) return { error: "The photo must be a JPG, PNG, WebP or AVIF image." };
  if (file.size > MAX_IMAGE) return { error: "The photo is larger than 4 MB. Please use a smaller image." };
  const s = db()!;
  const ext = file.type.split("/")[1].replace("jpeg", "jpg");
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await s.storage.from(BUCKET).upload(path, file, { contentType: file.type, cacheControl: "31536000" });
  if (error) { console.error("[admin] upload failed:", error); return { error: "The photo could not be uploaded. Please try again." }; }
  return { url: s.storage.from(BUCKET).getPublicUrl(path).data.publicUrl };
}

/** Deletes a photo we uploaded earlier. Photos that ship with the website (/images/...) are left alone. */
async function removeUploaded(url?: string | null) {
  const path = url?.split(`/storage/v1/object/public/${BUCKET}/`)[1];
  if (path) await db()!.storage.from(BUCKET).remove([decodeURIComponent(path)]);
}

function refreshSite() {
  updateTag(CONTENT_TAG);
  revalidatePath("/", "layout");
}

function needDb() {
  const s = db();
  if (!s) throw new Error("Supabase is not configured: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  return s;
}

/* ---------- sign in ---------- */

export async function login(_prev: FormState, form: FormData): Promise<FormState> {
  if (!adminConfigured()) return { error: "ADMIN_PASSWORD has not been set on the server yet." };
  if (!credentialsMatch(str(form, "email", 200), str(form, "password", 200))) {
    await new Promise((r) => setTimeout(r, 800)); // slows down guessing
    return { error: "The email or password is not correct.", email: str(form, "email", 200) };
  }
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/* ---------- businesses ---------- */

export async function saveBusiness(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const s = needDb();
  const id = str(form, "id", 60);
  const name = str(form, "name", 120);
  const short_name = str(form, "short_name", 60) || name.replace(/^MBS\s+/i, "");
  const tagline = str(form, "tagline", 200);
  const about = str(form, "about", 6000);
  const services = str(form, "services", 4000).split("\n").map((l) => l.replace(/^[-*•]\s*/, "").trim()).filter(Boolean).slice(0, 30);
  if (name.length < 2) return { error: "Please enter the business name." };
  if (!tagline) return { error: "Please enter a short tagline." };
  if (!about) return { error: "Please describe the business." };

  const img = await uploadImage(form.get("image"), "businesses");
  if (img.error) return { error: img.error };

  if (id) {
    const { data: before } = await s.from("businesses").select("image_url").eq("id", id).maybeSingle();
    const patch = { name, short_name, tagline, about, services, ...(img.url ? { image_url: img.url } : {}) };
    const { error } = await s.from("businesses").update(patch).eq("id", id);
    if (error) { console.error(error); return { error: "Could not save the changes. Please try again." }; }
    if (img.url) await removeUploaded(before?.image_url);
  } else {
    if (!img.url) return { error: "Please choose a photo for the business." };
    const { data: all } = await s.from("businesses").select("slug, sort_order");
    const slug = uniqueSlug(slugify(short_name || name), (all ?? []).map((b) => b.slug));
    const sort_order = Math.max(0, ...(all ?? []).map((b) => b.sort_order)) + 1;
    const { error } = await s.from("businesses").insert({ slug, name, short_name, tagline, about, services, image_url: img.url, sort_order });
    if (error) { console.error(error); return { error: "Could not add the business. Please try again." }; }
  }
  refreshSite();
  redirect(`/admin/businesses?${id ? "saved" : "added"}=1`);
}

export async function deleteBusiness(form: FormData) {
  await requireAdmin();
  const s = needDb();
  const { data, error } = await s.from("businesses").delete().eq("id", str(form, "id", 60)).select("image_url");
  if (error) throw error;
  await removeUploaded(data?.[0]?.image_url);
  refreshSite();
  redirect("/admin/businesses?deleted=1");
}

/** Moves a business one place up or down in menus and lists. */
export async function moveBusiness(form: FormData) {
  await requireAdmin();
  const s = needDb();
  const id = str(form, "id", 60), dir = str(form, "dir", 4);
  const { data } = await s.from("businesses").select("id, sort_order").order("sort_order").order("created_at");
  const list = data ?? [];
  const i = list.findIndex((b) => b.id === id), j = dir === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= list.length) return;
  [list[i], list[j]] = [list[j], list[i]];
  // Renumber everything 1..n so the order stays clean even if two businesses shared a number.
  await Promise.all(list.map((b, n) => (b.sort_order === n + 1 ? null : s.from("businesses").update({ sort_order: n + 1 }).eq("id", b.id))));
  refreshSite();
  revalidatePath("/admin", "layout");
}

/* ---------- articles ---------- */

export async function saveArticle(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const s = needDb();
  const id = str(form, "id", 60);
  const title = str(form, "title", 200);
  const excerpt = str(form, "excerpt", 400);
  const company = str(form, "company", 80) || "group";
  const date = str(form, "published_on", 10);
  const published_on = /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : new Date().toISOString().slice(0, 10);
  const body = str(form, "body", 60000);
  if (title.length < 4) return { error: "Please enter a title." };
  if (!excerpt) return { error: "Please enter a short summary." };
  if (body.length < 40) return { error: "The article text is too short." };

  const img = await uploadImage(form.get("image"), "articles");
  if (img.error) return { error: img.error };

  if (id) {
    const { data: before } = await s.from("articles").select("image_url").eq("id", id).maybeSingle();
    const patch = { title, excerpt, company, published_on, body, ...(img.url ? { image_url: img.url } : {}) };
    const { error } = await s.from("articles").update(patch).eq("id", id);
    if (error) { console.error(error); return { error: "Could not save the changes. Please try again." }; }
    if (img.url) await removeUploaded(before?.image_url);
  } else {
    if (!img.url) return { error: "Please choose a cover photo for the article." };
    const { data: all } = await s.from("articles").select("slug");
    const slug = uniqueSlug(slugify(title), (all ?? []).map((a) => a.slug));
    const { error } = await s.from("articles").insert({ slug, title, excerpt, company, published_on, body, image_url: img.url });
    if (error) { console.error(error); return { error: "Could not publish the article. Please try again." }; }
  }
  refreshSite();
  redirect(`/admin/articles?${id ? "saved" : "added"}=1`);
}

export async function deleteArticle(form: FormData) {
  await requireAdmin();
  const s = needDb();
  const { data, error } = await s.from("articles").delete().eq("id", str(form, "id", 60)).select("image_url");
  if (error) throw error;
  await removeUploaded(data?.[0]?.image_url);
  refreshSite();
  redirect("/admin/articles?deleted=1");
}

/* ---------- registrations ---------- */

export async function deleteRegistration(form: FormData) {
  await requireAdmin();
  const { error } = await needDb().from("registrations").delete().eq("id", str(form, "id", 60));
  if (error) throw error;
  revalidatePath("/admin", "layout");
}
