import Link from "next/link";
import { ARTICLES, formatDate } from "@/components/articles";
import { listArticles } from "@/lib/admin-data";
import { deleteArticle } from "../../actions";
import DeleteButton from "@/components/admin/DeleteButton";

export const metadata = { title: "Articles" };

type Props = { searchParams: Promise<{ saved?: string; deleted?: string }> };

export default async function Articles({ searchParams }: Props) {
  const sp = await searchParams;
  const added = await listArticles();
  return (
    <>
      <header className="adm-head">
        <div><h1>Articles</h1><p>Articles you publish here appear on the Articles page and the homepage, newest first.</p></div>
        <Link className="btn" href="/admin/articles/new">Write an article</Link>
      </header>
      {sp.saved && <p className="adm-ok" role="status">Saved. The website has been updated.</p>}
      {sp.deleted && <p className="adm-ok" role="status">Article deleted.</p>}
      <section className="adm-box">
        <h2>Published from the admin panel</h2>
        {added.length === 0 ? <p className="adm-empty">None yet.</p> : (
          <ul className="adm-list">
            {added.map((a) => (
              <li key={a.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.image_url} alt="" />
                <div><b>{a.title}</b><small>{formatDate(a.published_on)}</small></div>
                <div className="acts">
                  <Link href={`/articles/${a.slug}`} target="_blank">View</Link>
                  <Link href={`/admin/articles/${a.id}`}>Edit</Link>
                  <form action={deleteArticle}><input type="hidden" name="id" value={a.id} /><DeleteButton what={`“${a.title}”`} /></form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="adm-box">
        <h2>Built into the website</h2>
        <ul className="adm-list plain">
          {ARTICLES.map((a) => (
            <li key={a.slug}><div><b>{a.title}</b><small>{formatDate(a.date)}</small></div><div className="acts"><Link href={`/articles/${a.slug}`} target="_blank">View</Link></div></li>
          ))}
        </ul>
      </section>
    </>
  );
}
