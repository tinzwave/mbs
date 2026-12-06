import { isAdmin } from "@/lib/auth";
import { listRegistrations } from "@/lib/admin-data";

const COLS = [
  ["created_at", "Registered"], ["full_name", "Full name"], ["email", "Email"], ["phone", "Phone"], ["location", "City / State"],
  ["occupation", "Occupation"], ["experience", "Experience"], ["class_format", "Preferred class"], ["heard_from", "Heard from"], ["goals", "Wants to learn"],
] as const;

// Quote every cell, and stop spreadsheet apps treating a leading = + - @ as a formula.
const cell = (v: unknown) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  if (!(await isAdmin())) return new Response("Not signed in", { status: 401 });
  const rows = await listRegistrations();
  const csv = [COLS.map(([, h]) => cell(h)).join(","), ...rows.map((r) => COLS.map(([k]) => cell(r[k])).join(","))].join("\r\n");
  const day = new Date().toISOString().slice(0, 10);
  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="mbs-class-registrations-${day}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
