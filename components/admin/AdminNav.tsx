"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./ui";

const ITEMS: [string, string, IconName][] = [
  ["/admin", "Dashboard", "home"],
  ["/admin/registrations", "Class registrations", "users"],
  ["/admin/businesses", "Businesses", "building"],
  ["/admin/articles", "Articles", "doc"],
];

export default function AdminNav() {
  const path = usePathname();
  return (
    <nav className="a-nav" aria-label="Admin">
      {ITEMS.map(([href, label, icon]) => {
        const on = href === "/admin" ? path === "/admin" : path.startsWith(href);
        return <Link key={href} href={href} aria-current={on ? "page" : undefined}><Icon name={icon} />{label}</Link>;
      })}
    </nav>
  );
}
