import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client using the service role key. Never import this from a client component.
 * Returns null when Supabase isn't configured, so the public site still builds and runs from the
 * content in components/*.ts.
 */
let client: SupabaseClient | null | undefined;

export function db(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  client = url && key ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } }) : null;
  return client;
}

export const BUCKET = "media";

export type RegistrationRow = {
  id: string; created_at: string; full_name: string; email: string; phone: string; location: string;
  occupation: string | null; experience: string; class_format: string; heard_from: string | null; goals: string | null;
};

export type BusinessRow = {
  id: string; created_at: string; slug: string; name: string; short_name: string; tagline: string;
  about: string; services: string[]; image_url: string; sort_order: number;
};

export type ArticleRow = {
  id: string; created_at: string; slug: string; title: string; excerpt: string; company: string;
  published_on: string; image_url: string; body: string;
};
