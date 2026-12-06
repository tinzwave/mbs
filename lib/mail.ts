import "server-only";
import nodemailer from "nodemailer";

export const REGISTRATION_EMAIL = process.env.REGISTRATION_EMAIL || "triplen811@gmail.com";

function transport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT || 465);
  return nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
}

/** Resend's SMTP login is the word "resend", not an address, so it needs a sender address of its own. */
const defaultFrom = () =>
  /resend\.com$/i.test(process.env.SMTP_HOST || "") ? "MBS Group <onboarding@resend.dev>" : `MBS Group <${process.env.SMTP_USER}>`;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Sends an email. Returns false (and logs) instead of throwing, so a mail problem never loses a registration. */
export async function sendMail(opts: { to: string; subject: string; rows: [string, string][]; intro: string; replyTo?: string }) {
  const t = transport();
  if (!t) { console.warn("[mail] SMTP is not configured; email not sent:", opts.subject); return false; }
  const text = `${opts.intro}\n\n${opts.rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#14110d">
<p>${esc(opts.intro)}</p>
<table cellpadding="8" style="border-collapse:collapse">${opts.rows
    .map(([k, v]) => `<tr><td style="border-bottom:1px solid #eee;color:#6b6257;vertical-align:top">${esc(k)}</td><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="color:#6b6257;font-size:13px">MBS Group of Companies</p></div>`;
  try {
    await t.sendMail({
      from: process.env.MAIL_FROM || defaultFrom(),
      to: opts.to, replyTo: opts.replyTo, subject: opts.subject, text, html,
    });
    return true;
  } catch (e) {
    console.error("[mail] send failed:", e);
    return false;
  }
}
