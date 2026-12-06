"use client";
import { useActionState } from "react";
import { saveArticle, type FormState } from "@/app/admin/actions";
import type { ArticleRow } from "@/lib/db";
import ImageField from "./ImageField";
import SubmitBar from "./SubmitBar";

export default function ArticleForm({ a, companies, today }: { a?: ArticleRow; companies: { id: string; name: string }[]; today: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveArticle, {});
  return (
    <form className="a-form a-editor" action={action}>
      {a && <input type="hidden" name="id" value={a.id} />}
      <div className="a-card">
        <div className="a-field">
          <label htmlFor="title">Title <i>*</i></label>
          <input id="title" name="title" className="a-big" required maxLength={200} defaultValue={a?.title} placeholder="Article title" />
        </div>
        <div className="a-field">
          <label htmlFor="excerpt">Summary <i>*</i></label>
          <textarea id="excerpt" name="excerpt" required rows={2} maxLength={400} defaultValue={a?.excerpt} placeholder="One or two sentences shown on article cards and in Google." />
        </div>
        <div className="a-field">
          <label htmlFor="body">Article text <i>*</i></label>
          <textarea id="body" name="body" className="a-body" required rows={20} defaultValue={a?.body} />
          <div className="a-format">
            <b>Formatting</b>
            <span>Empty line = new paragraph</span>
            <span><code>## </code> at the start = heading</span>
            <span><code>- </code> at the start = bullet point</span>
            <span><code>&gt; </code> at the start = highlighted quote</span>
          </div>
        </div>
      </div>
      <aside className="a-card a-editorside">
        <ImageField label="Cover photo" current={a?.image_url} required={!a} />
        <div className="a-field">
          <label htmlFor="company">Company</label>
          <select id="company" name="company" defaultValue={a?.company ?? "group"}>
            <option value="group">MBS Group (general)</option>
            {companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="a-field">
          <label htmlFor="published_on">Date</label>
          <input id="published_on" name="published_on" type="date" defaultValue={a?.published_on ?? today} />
        </div>
        <SubmitBar error={state.error} pending={pending} label={a ? "Save changes" : "Publish article"} cancel="/admin/articles" />
      </aside>
    </form>
  );
}
