"use client";

/** Submit button for a delete form that asks for confirmation first. */
export default function DeleteButton({ what }: { what: string }) {
  return (
    <button
      type="submit"
      className="adm-del"
      onClick={(e) => { if (!window.confirm(`Delete ${what}? This cannot be undone.`)) e.preventDefault(); }}
    >
      Delete
    </button>
  );
}
