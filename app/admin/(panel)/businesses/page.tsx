import Link from "next/link";
import { listBusinesses } from "@/lib/admin-data";
import { deleteBusiness, moveBusiness } from "../../actions";
import DeleteButton from "@/components/admin/DeleteButton";
import { Icon, PageHead, Notice, Empty } from "@/components/admin/ui";

export const metadata = { title: "Businesses" };

type Props = { searchParams: Promise<{ saved?: string; added?: string; deleted?: string }> };

/** Pages other parts of the website link to directly. */
const LINKED = ["properties", "foundation"];

export default async function Businesses({ searchParams }: Props) {
  const sp = await searchParams;
  const list = await listBusinesses();
  return (
    <>
      <PageHead title="Businesses" text="These appear in the website menu, on the Companies page and on the homepage, in this order.">
        <Link className="a-btn primary" href="/admin/businesses/new"><Icon name="plus" size={16} />Add business</Link>
      </PageHead>
      {sp.added && <Notice>Business added. It is now live on the website.</Notice>}
      {sp.saved && <Notice>Changes saved. The website has been updated.</Notice>}
      {sp.deleted && <Notice>Business deleted.</Notice>}

      <section className="a-card flush">
        {list.length === 0 ? (
          <Empty icon="building" title="No businesses yet" text="Add the first business to show it on the website.">
            <Link className="a-btn primary" href="/admin/businesses/new"><Icon name="plus" size={16} />Add business</Link>
          </Empty>
        ) : (
          <table className="a-table">
            <thead><tr><th className="a-ordercol">Order</th><th>Business</th><th className="hide-sm">Services</th><th><span className="sr">Actions</span></th></tr></thead>
            <tbody>
              {list.map((b, i) => (
                <tr key={b.id}>
                  <td className="a-ordercol">
                    <div className="a-order">
                      <form action={moveBusiness}><input type="hidden" name="id" value={b.id} /><input type="hidden" name="dir" value="up" />
                        <button className="a-iconbtn" type="submit" disabled={i === 0} aria-label={`Move ${b.name} up`}><Icon name="up" size={16} /></button></form>
                      <span>{i + 1}</span>
                      <form action={moveBusiness}><input type="hidden" name="id" value={b.id} /><input type="hidden" name="dir" value="down" />
                        <button className="a-iconbtn" type="submit" disabled={i === list.length - 1} aria-label={`Move ${b.name} down`}><Icon name="down" size={16} /></button></form>
                    </div>
                  </td>
                  <td>
                    <div className="a-item">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={b.image_url} alt="" />
                      <div><b>{b.name}</b><small>{b.tagline}</small></div>
                    </div>
                  </td>
                  <td className="hide-sm a-muted">{b.services.length}</td>
                  <td className="a-rowacts">
                    <Link className="a-iconbtn" href={`/companies/${b.slug}`} target="_blank" title="View on website" aria-label={`View ${b.name} on the website`}><Icon name="eye" size={16} /></Link>
                    <Link className="a-btn sm" href={`/admin/businesses/${b.id}`}><Icon name="edit" size={15} />Edit</Link>
                    <form action={deleteBusiness}><input type="hidden" name="id" value={b.id} />
                      <DeleteButton what={b.name} warning={LINKED.includes(b.slug) ? "Other parts of the website link to this page. Those links will stop working." : undefined} /></form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
