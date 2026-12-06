"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  ["/admin", "Dashboard"],
  ["/admin/registrations", "Class registrations"],
  ["/admin/businesses", "Businesses"],
  ["/admin/articles", "Articles"],
];

export default function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin">
      {ITEMS.map(([href, label]) => {
        const on = href === "/admin" ? path === "/admin" : path.startsWith(href);
        return <Link key={href} href={href} aria-current={on ? "page" : undefined}>{label}</Link>;
      })}
    </nav>
  );
}
