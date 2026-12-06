"use client";
import Link from "next/link";

/** Error message, save and cancel buttons at the end of an admin form. */
export default function SubmitBar({ error, pending, label, cancel }: { error?: string; pending: boolean; label: string; cancel: string }) {
  return (
    <>
      {error && <p className="a-error" role="alert">{error}</p>}
      <div className="a-submit">
        <button className="a-btn primary block" type="submit" disabled={pending}>{pending ? "Saving…" : label}</button>
        <Link className="a-btn block" href={cancel}>Cancel</Link>
      </div>
    </>
  );
}
