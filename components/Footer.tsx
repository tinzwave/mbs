import Link from "next/link";
import { Mark } from "./icons";
import { COMPANIES } from "./data";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fbrand"><Mark /><p>MBS Group<small>of Companies</small></p></div>
        <ul>{COMPANIES.map((c) => <li key={c.id}><Link href={`/companies/${c.id}`}>{c.name}</Link></li>)}</ul>
        <p className="fine">© 2026 MBS Group of Companies, Port Harcourt, Nigeria · <Link href="/about">About</Link> · <Link href="/articles">Articles</Link> · <Link href="/media">Media</Link> · <Link href="/contact">Contact</Link></p>
      </div>
    </footer>
  );
}
