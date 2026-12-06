import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleForm from "@/components/admin/ArticleForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { getArticleRow } from "@/lib/admin-data";
import { getCompanies } from "@/lib/content";
import { deleteArticle } from "../../../actions";
import { Icon, PageHead } from "@/components/admin/ui";

export const metadata = { title: "Edit article" };

export default async function EditArticle({ params }: { params: Promise<{ id: string }> }) {
  const a = await getArticleRow((await params).id);
  if (!a) notFound();
  const companies = (await getCompanies()).map(({ id, name }) => ({ id, name }));
  return (
    <>
      <PageHead title="Edit article" back={["/admin/articles", "Articles"]}>
        <Link className="a-btn" href={`/articles/${a.slug}`} target="_blank"><Icon name="eye" size={16} />View on website</Link>
      </PageHead>
      <ArticleForm a={a} companies={companies} today={a.published_on} />
      <section className="a-card a-danger">
        <div><h2>Delete this article</h2><p>Removes it from the website straight away.</p></div>
        <form action={deleteArticle}><input type="hidden" name="id" value={a.id} /><DeleteButton what={`“${a.title}”`} label="Delete article" /></form>
      </section>
    </>
  );
}
