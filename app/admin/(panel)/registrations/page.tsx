import { listRegistrations, when, waLink } from "@/lib/admin-data";
import { deleteRegistration } from "../../actions";
import DeleteButton from "@/components/admin/DeleteButton";
import { Icon, PageHead, Empty } from "@/components/admin/ui";

export const metadata = { title: "Class registrations" };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function Registrations({ searchParams }: Props) {
  const q = ((await searchParams).q ?? "").slice(0, 80);
  const rows = await listRegistrations(q);
  const summary = q ? `${rows.length} matching “${q}”` : rows.length === 1 ? "1 person has registered" : `${rows.length} people have registered`;
  return (
    <>
      <PageHead title="Class registrations" text={summary}>
        <a className="a-btn" href="/admin/registrations/export"><Icon name="download" size={16} />Download spreadsheet</a>
      </PageHead>

      <section className="a-card flush">
        <form className="a-toolbar" role="search">
          <label className="a-search">
            <Icon name="search" size={16} />
            <input name="q" type="search" defaultValue={q} placeholder="Search by name, email, phone or city" aria-label="Search registrations" />
          </label>
          <button className="a-btn" type="submit">Search</button>
          {q && <a className="a-link" href="/admin/registrations">Clear</a>}
        </form>
        {rows.length === 0 ? (
          <Empty icon="users" title={q ? "No matches" : "No registrations yet"} text={q ? "Nobody matches that search." : "Registrations appear here as soon as someone fills in the form on the website."} />
        ) : (
          <div className="a-scroll">
            <table className="a-table">
              <thead><tr><th>Name</th><th>Contact</th><th>City / State</th><th>Experience</th><th>Class</th><th>Heard from</th><th>Wants to learn</th><th>Registered</th><th><span className="sr">Actions</span></th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td><b>{r.full_name}</b>{r.occupation && <small>{r.occupation}</small>}</td>
                    <td className="a-contact">
                      <a href={`tel:${r.phone}`}>{r.phone}</a>
                      <a href={`mailto:${r.email}`}>{r.email}</a>
                      <a className="a-wa" href={waLink(r.phone)} target="_blank" rel="noreferrer">WhatsApp</a>
                    </td>
                    <td>{r.location}</td>
                    <td>{r.experience}</td>
                    <td><span className="a-badge">{r.class_format}</span></td>
                    <td className="a-muted">{r.heard_from ?? "—"}</td>
                    <td className="a-goals">{r.goals ?? <span className="a-muted">—</span>}</td>
                    <td className="a-muted nowrap">{when(r.created_at)}</td>
                    <td className="a-rowacts"><form action={deleteRegistration}><input type="hidden" name="id" value={r.id} /><DeleteButton what={`the registration for ${r.full_name}`} /></form></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
