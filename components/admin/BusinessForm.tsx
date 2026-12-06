"use client";
import { useActionState } from "react";
import { saveBusiness, type FormState } from "@/app/admin/actions";
import type { BusinessRow } from "@/lib/db";
import ImageField from "./ImageField";
import SubmitBar from "./SubmitBar";

export default function BusinessForm({ b }: { b?: BusinessRow }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveBusiness, {});
  return (
    <form className="a-form a-editor" action={action}>
      {b && <input type="hidden" name="id" value={b.id} />}
      <div className="a-card">
        <h2 className="a-sectiontitle">Details</h2>
        <div className="a-row2">
          <div className="a-field">
            <label htmlFor="name">Business name <i>*</i></label>
            <input id="name" name="name" required maxLength={120} defaultValue={b?.name} placeholder="MBS Logistics" />
          </div>
          <div className="a-field">
            <label htmlFor="short_name">Short name</label>
            <input id="short_name" name="short_name" maxLength={60} defaultValue={b?.short_name} placeholder="Logistics" />
            <small className="a-hint">Used in menus. Leave blank to use the name without “MBS”.</small>
          </div>
        </div>
        <div className="a-field">
          <label htmlFor="tagline">Tagline <i>*</i></label>
          <input id="tagline" name="tagline" required maxLength={200} defaultValue={b?.tagline} placeholder="Moving goods safely, on time." />
          <small className="a-hint">One short line shown under the name.</small>
        </div>
        <div className="a-field">
          <label htmlFor="about">About the business <i>*</i></label>
          <textarea id="about" name="about" required rows={7} maxLength={6000} defaultValue={b?.about} placeholder="What the business does and who it serves." />
          <small className="a-hint">Leave an empty line between paragraphs.</small>
        </div>
        <div className="a-field">
          <label htmlFor="services">Services</label>
          <textarea id="services" name="services" rows={7} defaultValue={b?.services.join("\n")} placeholder={"One service per line, for example:\nHaulage\nWarehousing\nLast-mile delivery"} />
          <small className="a-hint">One service per line. The first four also show on the homepage.</small>
        </div>
      </div>
      <aside className="a-card a-editorside">
        <ImageField label="Main photo" current={b?.image_url} required={!b} />
        <SubmitBar error={state.error} pending={pending} label={b ? "Save changes" : "Add business"} cancel="/admin/businesses" />
      </aside>
    </form>
  );
}
