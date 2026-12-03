"use client";

/**
 * A link to the contact form that pre-selects a company.
 * On a page that has the form it scrolls there; elsewhere it opens /contact?co=…
 */
export const CO_EVENT = "mbs:co";

export default function CoLink({ co, className, children }: { co: string; className?: string; children: React.ReactNode }) {
  return (
    <a
      className={className}
      href={`/contact?co=${encodeURIComponent(co)}`}
      onClick={(e) => {
        const form = document.getElementById("contact");
        if (!form) return;
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(CO_EVENT, { detail: co }));
        form.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
      }}
    >
      {children}
    </a>
  );
}
