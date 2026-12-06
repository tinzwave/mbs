import Link from "next/link";
import { countRegistrations, countRows, listRegistrations, shortDate } from "@/lib/admin-data";
import { REGISTRATION_EMAIL } from "@/lib/mail";
import { Icon, PageHead, Empty, type IconName } from "@/components/admin/ui";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const [total, week, businesses, articles, recent] = await Promise.all([
    countRegistrations(), countRegistrations(7), countRows("businesses"), countRows("articles"), listRegistrations(),
  ]);
  const stats: [string, number, string, IconName, string][] = [
    ["Class registrations", total, "All time", "users", "/admin/registrations"],
    ["New this week", week, "Last 7 days", "calendar", "/admin/registrations"],
    ["Businesses", businesses, "Shown on the website", "building", "/admin/businesses"],
    ["Articles", articles, "Published", "doc", "/admin/articles"],
  ];
  return (
    <>
      <PageHead title="Dashboard" text={<>Every new registration is also emailed to <b>{REGISTRATION_EMAIL}</b>.</>} />

      <div className="a-stats">
        {stats.map(([label, n, sub, icon, href]) => (
          <Link key={label} href={href} className="a-stat">
            <span className="a-staticon"><Icon name={icon} size={20} /></span>
            <span className="a-statlabel">{label}</span>
            <b>{n.toLocaleString("en-GB")}</b>
            <small>{sub}</small>
          </Link>
        ))}
      </div>

      <div className="a-grid2">
        <section className="a-card">
          <div className="a-cardhead">
            <h2>Latest registrations</h2>
            <Link className="a-link" href="/admin/registrations">View all</Link>
          </div>
          {recent.length === 0 ? (
            <Empty icon="users" title="No registrations yet" text="People who sign up for the real estate class will appear here." />
          ) : (
            <table className="a-table compact">
              <thead><tr><th>Name</th><th>Phone</th><th>Class</th><th>Date</th></tr></thead>
              <tbody>
                {recent.slice(0, 6).map((r) => (
                  <tr key={r.id}>
                    <td><b>{r.full_name}</b><small>{r.location}</small></td>
                    <td><a href={`tel:${r.phone}`}>{r.phone}</a></td>
                    <td><span className="a-badge">{r.class_format}</span></td>
                    <td className="a-muted">{shortDate(r.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section className="a-card">
          <div className="a-cardhead"><h2>Quick actions</h2></div>
          <div className="a-quick">
            <Link href="/admin/businesses/new"><span><Icon name="building" /></span><b>Add a business</b><small>Appears in the menu and on the Companies page</small></Link>
            <Link href="/admin/articles/new"><span><Icon name="doc" /></span><b>Write an article</b><small>Appears on the Articles page and the homepage</small></Link>
            <a href="/admin/registrations/export"><span><Icon name="download" /></span><b>Download registrations</b><small>Spreadsheet (CSV) that opens in Excel</small></a>
          </div>
        </section>
      </div>
    </>
  );
}
