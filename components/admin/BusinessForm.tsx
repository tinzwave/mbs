"use client";
import { useActionState } from "react";
import { saveBusiness, type FormState } from "@/app/admin/actions";
import type { BusinessRow } from "@/lib/db";
import ImageField from "./ImageField";

export default function BusinessForm({ b }: { b?: BusinessRow }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveBusiness, {});
  return (
    <form className="adm-form" action={action}>
      {b && <input type="hidden" name="id" value={b.id} />}
      <div className="two">
        <div><label htmlFor="name">Business name *</label><input id="name" name="name" required maxLength={120} defaultValue={b?.name} placeholder="MBS Logistics" /></div>
        <div><label htmlFor="short_name">Short name</label><input id="short_name" name="short_name" maxLength={60} defaultValue={b?.short_name} placeholder="Logistics" /><small>Used in menus and the page address. Leave blank to use the name without “MBS”.</small></div>
      </div>
      <label htmlFor="tagline">Tagline *</label>
      <input id="tagline" name="tagline" required maxLength={200} defaultValue={b?.tagline} placeholder="Moving goods safely, on time." />
      <label htmlFor="about">About the business *</label>
      <textarea id="about" name="about" required rows={6} maxLength={4000} defaultValue={b?.about} placeholder="What the business does and who it serves. Leave a blank line between paragraphs." />
      <label htmlFor="services">Services</label>
      <textarea id="services" name="services" rows={6} defaultValue={b?.services.join("\n")} placeholder={"One service per line, for example:\nHaulage\nWarehousing\nLast-mile delivery"} />
      <ImageField label="Main photo" current={b?.image_url} required={!b} />
      {state.error && <p className="formerr" role="alert">{state.error}</p>}
      <button className="btn" type="submit" disabled={pending}>{pending ? "Saving…" : b ? "Save changes" : "Add business"}</button>
    </form>
  );
}
