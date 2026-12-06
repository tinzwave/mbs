import Link from "next/link";
import { COMPANIES } from "@/components/data";
import { listBusinesses } from "@/lib/admin-data";
import { deleteBusiness } from "../../actions";
import DeleteButton from "@/components/admin/DeleteButton";

export const metadata = { title: "Businesses" };

type Props = { searchParams: Promise<{ saved?: string; deleted?: string }> };

export default async function Businesses({ searchParams }: Props) {
  const sp = await searchParams;
  const added = await listBusinesses();
  return (
    <>
      <header className="adm-head">
        <div><h1>Businesses</h1><p>Businesses you add here appear in the website menu, the Companies page and the homepage.</p></div>
        <Link className="btn" href="/admin/businesses/new">Add a business</Link>
      </header>
      {sp.saved && <p className="adm-ok" role="status">Saved. The website has been updated.</p>}
      {sp.deleted && <p className="adm-ok" role="status">Business deleted.</p>}
      <section className="adm-box">
        <h2>Added from the admin panel</h2>
        {added.length === 0 ? <p className="adm-empty">None yet.</p> : (
          <ul className="adm-list">
            {added.map((b) => (
              <li key={b.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image_url} alt="" />
                <div><b>{b.name}</b><small>{b.tagline}</small></div>
                <div className="acts">
                  <Link href={`/companies/${b.slug}`} target="_blank">View</Link>
                  <Link href={`/admin/businesses/${b.id}`}>Edit</Link>
                  <form action={deleteBusiness}><input type="hidden" name="id" value={b.id} /><DeleteButton what={b.name} /></form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="adm-box">
        <h2>Built into the website</h2>
        <p className="adm-note">These seven have their own films and pages. Changes to them are made by the web developer.</p>
        <ul className="adm-list plain">
          {COMPANIES.map((c) => (
            <li key={c.id}><div><b>{c.name}</b><small>{c.tag}</small></div><div className="acts"><Link href={`/companies/${c.id}`} target="_blank">View</Link></div></li>
          ))}
        </ul>
      </section>
    </>
  );
}
