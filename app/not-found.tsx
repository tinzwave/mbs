import Link from "next/link";
import { Arrow, Mark } from "@/components/icons";

export default function NotFound() {
  return (
    <main id="main" className="nf">
      <div>
        <Mark />
        <h1>This page has moved on</h1>
        <p>The page you were looking for isn&apos;t here. Start again from the home page or browse our companies.</p>
        <div className="row">
          <Link className="btn" href="/">Back to home <Arrow /></Link>
          <Link className="btn ghost" href="/companies">Our companies</Link>
        </div>
      </div>
    </main>
  );
}
