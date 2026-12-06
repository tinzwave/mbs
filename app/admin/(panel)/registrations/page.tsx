import { listRegistrations, when, waLink } from "@/lib/admin-data";
import { deleteRegistration } from "../../actions";
import DeleteButton from "@/components/admin/DeleteButton";

export const metadata = { title: "Class registrations" };

type Props = { searchParams: Promise<{ q?: string }> };

export default async function Registrations({ searchParams }: Props) {
  const q = ((await searchParams).q ?? "").slice(0, 80);
  const rows = await listRegistrations(q);
  return (
    <>
      <header className="adm-head">
        <div><h1>Class registrations</h1><p>{q ? `${rows.length} matching “${q}”` : rows.length === 1 ? "1 person has registered" : `${rows.length} people have registered`}.</p></div>
        <a className="btn" href="/admin/registrations/export">Download spreadsheet (CSV)</a>
      </header>
      <form className="adm-search" role="search">
        <input name="q" type="search" defaultValue={q} placeholder="Search by name, email, phone or city" aria-label="Search registrations" />
        <button className="btn sm" type="submit">Search</button>
      </form>
      {rows.length === 0 ? <p className="adm-empty">{q ? "Nobody matches that search." : "No registrations yet. They will appear here as soon as someone fills in the form."}</p> : (
        <div className="adm-table">
          <table>
            <thead><tr><th>Registered</th><th>Name</th><th>Contact</th><th>City / State</th><th>Experience</th><th>Class</th><th>Heard from</th><th>Wants to learn</th><th></th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="nowrap">{when(r.created_at)}</td>
                  <td><b>{r.full_name}</b>{r.occupation && <small>{r.occupation}</small>}</td>
                  <td><a href={`tel:${r.phone}`}>{r.phone}</a><a href={waLink(r.phone)} target="_blank" rel="noreferrer">WhatsApp</a><a href={`mailto:${r.email}`}>{r.email}</a></td>
                  <td>{r.location}</td>
                  <td>{r.experience}</td>
                  <td>{r.class_format}</td>
                  <td>{r.heard_from ?? "-"}</td>
                  <td className="goals">{r.goals ?? "-"}</td>
                  <td><form action={deleteRegistration}><input type="hidden" name="id" value={r.id} /><DeleteButton what={`the registration for ${r.full_name}`} /></form></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
