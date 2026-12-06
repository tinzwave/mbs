import Link from "next/link";
import { countRegistrations, listArticles, listBusinesses, listRegistrations, when } from "@/lib/admin-data";
import { REGISTRATION_EMAIL } from "@/lib/mail";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const [total, week, recent, businesses, articles] = await Promise.all([
    countRegistrations(), countRegistrations(7), listRegistrations(), listBusinesses(), listArticles(),
  ]);
  return (
    <>
      <header className="adm-head"><div><h1>Dashboard</h1><p>New registrations are also emailed to {REGISTRATION_EMAIL}.</p></div></header>
      <div className="adm-stats">
        <Link href="/admin/registrations"><b>{total}</b><span>Class registrations</span></Link>
        <Link href="/admin/registrations"><b>{week}</b><span>In the last 7 days</span></Link>
        <Link href="/admin/businesses"><b>{businesses.length}</b><span>Businesses added</span></Link>
        <Link href="/admin/articles"><b>{articles.length}</b><span>Articles added</span></Link>
      </div>
      <section className="adm-box">
        <div className="adm-boxhead"><h2>Latest registrations</h2><Link className="link" href="/admin/registrations">See all</Link></div>
        {recent.length === 0 ? <p className="adm-empty">No registrations yet.</p> : (
          <ul className="adm-recent">
            {recent.slice(0, 6).map((r) => (
              <li key={r.id}><b>{r.full_name}</b><span>{r.phone} · {r.location}</span><time>{when(r.created_at)}</time></li>
            ))}
          </ul>
        )}
      </section>
      <div className="adm-quick">
        <Link className="btn" href="/admin/businesses/new">Add a business</Link>
        <Link className="btn ghost" href="/admin/articles/new">Write an article</Link>
      </div>
    </>
  );
}
