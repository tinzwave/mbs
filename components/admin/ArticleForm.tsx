"use client";
import { useActionState } from "react";
import { saveArticle, type FormState } from "@/app/admin/actions";
import type { ArticleRow } from "@/lib/db";
import ImageField from "./ImageField";

const HELP = `How to format the article text:
• Leave a blank line between paragraphs
• Start a line with ## for a heading
• Start lines with - for a bullet list
• Start a line with > for a highlighted quote`;

export default function ArticleForm({ a, companies, today }: { a?: ArticleRow; companies: { id: string; name: string }[]; today: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveArticle, {});
  return (
    <form className="adm-form" action={action}>
      {a && <input type="hidden" name="id" value={a.id} />}
      <label htmlFor="title">Title *</label>
      <input id="title" name="title" required maxLength={200} defaultValue={a?.title} />
      <label htmlFor="excerpt">Short summary *</label>
      <textarea id="excerpt" name="excerpt" required rows={2} maxLength={400} defaultValue={a?.excerpt} placeholder="One or two sentences shown on article cards and in Google." />
      <div className="two">
        <div><label htmlFor="company">Company</label>
          <select id="company" name="company" defaultValue={a?.company ?? "group"}>
            <option value="group">MBS Group (general)</option>
            {companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select></div>
        <div><label htmlFor="published_on">Date</label><input id="published_on" name="published_on" type="date" defaultValue={a?.published_on ?? today} /></div>
      </div>
      <label htmlFor="body">Article text *</label>
      <textarea id="body" name="body" required rows={18} defaultValue={a?.body} placeholder={HELP} />
      <pre className="adm-help">{HELP}</pre>
      <ImageField label="Cover photo" current={a?.image_url} required={!a} />
      {state.error && <p className="formerr" role="alert">{state.error}</p>}
      <button className="btn" type="submit" disabled={pending}>{pending ? "Saving…" : a ? "Save changes" : "Publish article"}</button>
    </form>
  );
}
