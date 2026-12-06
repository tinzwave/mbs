import Link from "next/link";
import { Mark } from "./icons";
import type { NavCompany } from "./Header";

export default function Footer({ companies }: { companies: NavCompany[] }) {
  return (
    <footer>
      <div className="wrap">
        <div className="fbrand"><Mark /><p>MBS Group<small>of Companies</small></p></div>
        <ul>{companies.map((c) => <li key={c.id}><Link href={`/companies/${c.id}`}>{c.name}</Link></li>)}</ul>
        <p className="fine">© 2026 MBS Group of Companies, Port Harcourt, Nigeria · <Link href="/real-estate-class">Real Estate Class</Link> · <Link href="/about">About</Link> · <Link href="/articles">Articles</Link> · <Link href="/media">Media</Link> · <Link href="/contact">Contact</Link></p>
      </div>
    </footer>
  );
}
