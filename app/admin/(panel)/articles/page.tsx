import Link from "next/link";
import { formatDate } from "@/components/articles";
import { listArticles } from "@/lib/admin-data";
import { getCompanies } from "@/lib/content";
import { deleteArticle } from "../../actions";
import DeleteButton from "@/components/admin/DeleteButton";
import { Icon, PageHead, Notice, Empty } from "@/components/admin/ui";

export const metadata = { title: "Articles" };

type Props = { searchParams: Promise<{ saved?: string; added?: string; deleted?: string }> };

export default async function Articles({ searchParams }: Props) {
  const sp = await searchParams;
  const [list, companies] = await Promise.all([listArticles(), getCompanies()]);
  const companyName = (id: string) => companies.find((c) => c.id === id)?.short ?? "MBS Group";
  return (
    <>
      <PageHead title="Articles" text="Shown on the Articles page, newest first. The three newest also appear on the homepage.">
        <Link className="a-btn primary" href="/admin/articles/new"><Icon name="plus" size={16} />Write article</Link>
      </PageHead>
      {sp.added && <Notice>Article published. It is now live on the website.</Notice>}
      {sp.saved && <Notice>Changes saved. The website has been updated.</Notice>}
      {sp.deleted && <Notice>Article deleted.</Notice>}

      <section className="a-card flush">
        {list.length === 0 ? (
          <Empty icon="doc" title="No articles yet" text="Write the first article to publish it on the website.">
            <Link className="a-btn primary" href="/admin/articles/new"><Icon name="plus" size={16} />Write article</Link>
          </Empty>
        ) : (
          <table className="a-table">
            <thead><tr><th>Article</th><th className="hide-sm">Company</th><th className="hide-sm">Date</th><th><span className="sr">Actions</span></th></tr></thead>
            <tbody>
              {list.map((a) => (
                <tr key={a.id}>
                  <td>
                    <div className="a-item">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={a.image_url} alt="" />
                      <div><b>{a.title}</b><small className="a-clamp">{a.excerpt}</small></div>
                    </div>
                  </td>
                  <td className="hide-sm"><span className="a-badge">{companyName(a.company)}</span></td>
                  <td className="hide-sm a-muted nowrap">{formatDate(a.published_on)}</td>
                  <td className="a-rowacts">
                    <Link className="a-iconbtn" href={`/articles/${a.slug}`} target="_blank" title="View on website" aria-label={`View “${a.title}” on the website`}><Icon name="eye" size={16} /></Link>
                    <Link className="a-btn sm" href={`/admin/articles/${a.id}`}><Icon name="edit" size={15} />Edit</Link>
                    <form action={deleteArticle}><input type="hidden" name="id" value={a.id} /><DeleteButton what={`“${a.title}”`} /></form>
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
