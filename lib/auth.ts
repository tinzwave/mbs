import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "mbs_admin";
const DAYS = 7;

const secret = () => process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "";
const sign = (value: string) => createHmac("sha256", secret()).update(value).digest("base64url");

function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

/** Checks the password; compares hashes so the comparison takes the same time whatever is typed. */
export function passwordMatches(input: string) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real) return false;
  const h = (s: string) => createHmac("sha256", "mbs-pw").update(s).digest("hex");
  return same(h(input), h(real));
}

export async function startSession() {
  const expires = Date.now() + DAYS * 864e5;
  const value = `${expires}.${sign(String(expires))}`;
  (await cookies()).set(COOKIE, value, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: DAYS * 86400,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const value = (await cookies()).get(COOKIE)?.value; // read first: this also marks the page as per-request
  if (!value || !secret()) return false;
  const [expires, mac] = value.split(".");
  return Boolean(expires && mac && Number(expires) > Date.now() && same(mac, sign(expires)));
}

/** Call at the top of every admin page and admin server action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
