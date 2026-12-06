"use server";
import { after } from "next/server";
import { db } from "@/lib/db";
import { sendMail, REGISTRATION_EMAIL } from "@/lib/mail";
import { EXPERIENCE, FORMATS, HEARD_FROM, type RegisterState } from "@/lib/registration";

const clip = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);

export async function register(_prev: RegisterState, form: FormData): Promise<RegisterState> {
  const f = {
    full_name: clip(form.get("full_name"), 120),
    email: clip(form.get("email"), 160).toLowerCase(),
    phone: clip(form.get("phone"), 40),
    location: clip(form.get("location"), 120),
    occupation: clip(form.get("occupation"), 120),
    experience: clip(form.get("experience"), 60),
    class_format: clip(form.get("class_format"), 60),
    heard_from: clip(form.get("heard_from"), 60),
    goals: clip(form.get("goals"), 2000),
  };

  // Hidden field that people never see; bots fill it in. Pretend it worked.
  if (clip(form.get("website"), 200)) return { ok: true };

  const fail = (error: string): RegisterState => ({ error, fields: f });
  if (f.full_name.length < 2) return fail("Please enter your full name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) return fail("Please enter a valid email address.");
  if (f.phone.replace(/\D/g, "").length < 7) return fail("Please enter a phone number we can reach you on.");
  if (!f.location) return fail("Please tell us your city or state.");
  if (!(EXPERIENCE as readonly string[]).includes(f.experience)) return fail("Please choose your experience level.");
  if (!(FORMATS as readonly string[]).includes(f.class_format)) return fail("Please choose a class option.");
  if (f.heard_from && !(HEARD_FROM as readonly string[]).includes(f.heard_from)) f.heard_from = "Other";

  const row = { ...f, occupation: f.occupation || null, heard_from: f.heard_from || null, goals: f.goals || null };

  let saved = false;
  const s = db();
  if (s) {
    const { error } = await s.from("registrations").insert(row);
    if (error) console.error("[register] Supabase insert failed:", error);
    else saved = true;
  }

  const emailed = await sendMail({
    to: REGISTRATION_EMAIL,
    replyTo: f.email,
    subject: `New real estate class registration: ${f.full_name}`,
    intro: "Someone has registered for the MBS real estate class on the website.",
    rows: [
      ["Full name", f.full_name], ["Email", f.email], ["Phone / WhatsApp", f.phone], ["City / State", f.location],
      ["Occupation", f.occupation || "-"], ["Experience", f.experience], ["Preferred class", f.class_format],
      ["Heard about us from", f.heard_from || "-"], ["What they want to learn", f.goals || "-"],
      ["Submitted", new Date().toLocaleString("en-GB", { timeZone: "Africa/Lagos" })],
    ],
  });

  if (!saved && !emailed) return fail("Sorry, we couldn't send your registration just now. Please try again, or call us on 0805 060 7719.");

  // A confirmation for the person who registered. Not essential, so it is sent after the reply,
  // and the person sees "Thank you" without waiting for it.
  after(() => sendMail({
    to: f.email,
    subject: "You're registered: MBS real estate class",
    intro: `Hello ${f.full_name.split(" ")[0]}, thank you for registering for the MBS real estate class. Our team will contact you with the class dates and next steps. Here is what you sent us:`,
    rows: [["Phone / WhatsApp", f.phone], ["City / State", f.location], ["Experience", f.experience], ["Preferred class", f.class_format]],
  }));

  return { ok: true };
}
