import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleForm from "@/components/admin/ArticleForm";
import { getArticleRow } from "@/lib/admin-data";
import { getCompanies } from "@/lib/content";

export const metadata = { title: "Edit article" };

export default async function EditArticle({ params }: { params: Promise<{ id: string }> }) {
  const a = await getArticleRow((await params).id);
  if (!a) notFound();
  const companies = (await getCompanies()).map(({ id, name }) => ({ id, name }));
  return (
    <>
      <header className="adm-head"><div><Link className="adm-back" href="/admin/articles">← Articles</Link><h1>Edit article</h1></div></header>
      <ArticleForm a={a} companies={companies} today={a.published_on} />
    </>
  );
}
