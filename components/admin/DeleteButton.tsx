"use client";
import { Icon } from "./ui";

/** Submit button for a delete form that asks for confirmation first. */
export default function DeleteButton({ what, label, warning }: { what: string; label?: string; warning?: string }) {
  return (
    <button
      type="submit"
      className={label ? "a-btn danger" : "a-iconbtn danger"}
      title={label ? undefined : `Delete ${what}`}
      aria-label={label ? undefined : `Delete ${what}`}
      onClick={(e) => {
        const msg = `Delete ${what}?${warning ? `\n\n${warning}` : ""}\n\nThis cannot be undone.`;
        if (!window.confirm(msg)) e.preventDefault();
      }}
    >
      <Icon name="trash" size={16} />{label}
    </button>
  );
}
