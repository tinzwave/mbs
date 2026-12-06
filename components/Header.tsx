"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Arrow, Mark } from "./icons";

export type NavCompany = { id: string; name: string; tag: string };

const LINKS = [
  ["/real-estate-class", "Real Estate Class"],
  ["/companies/properties", "Properties"],
  ["/about", "About"],
  ["/media", "Media"],
  ["/articles", "Articles"],
  ["/companies/foundation", "Foundation"],
];

export default function Header({ companies }: { companies: NavCompany[] }) {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const [dd, setDd] = useState(false); // companies dropdown (click/keyboard)
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setDd(false); }, [path]);

  useEffect(() => {
    if (!dd) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDd(false);
    const onClick = (e: MouseEvent) => !ddRef.current?.contains(e.target as Node) && setDd(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, [dd]);

  if (path.startsWith("/admin")) return null;

  const cur = (href: string) => (path === href || (href === "/articles" && path.startsWith("/articles/")) ? "page" : undefined);
  const inCompanies = path === "/companies" || (path.startsWith("/companies/") && !LINKS.some(([h]) => h === path));

  return (
    <header className={`nav${solid ? " solid" : ""}${open ? " open" : ""}`} id="nav">
      <Link className="brand" href="/" aria-label="MBS Group of Companies, home">
        <Mark />
        <span><b>MBS Group</b><small>of Companies</small></span>
      </Link>
      <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
        <i></i><i></i>
      </button>
      <nav id="menu" aria-label="Main">
        <div className={`dd${dd ? " open" : ""}`} ref={ddRef}>
          <Link href="/companies" aria-current={inCompanies ? "page" : undefined}>Companies</Link>
          <button className="ddb" type="button" aria-expanded={dd} aria-controls="ddm" aria-label="Show all companies" onClick={() => setDd(!dd)}>
            <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
          <div className="ddm" id="ddm">
            {companies.map((c) => (
              <Link key={c.id} href={`/companies/${c.id}`} aria-current={cur(`/companies/${c.id}`)}>
                <b>{c.name}</b><small>{c.tag}</small>
              </Link>
            ))}
            <Link className="all" href="/companies">View all companies <Arrow /></Link>
          </div>
        </div>
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} aria-current={cur(href)}>{label}</Link>
        ))}
        <Link className="btn sm" href="/contact">Talk to us</Link>
      </nav>
    </header>
  );
}
