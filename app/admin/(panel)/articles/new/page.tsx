import Link from "next/link";
import ArticleForm from "@/components/admin/ArticleForm";
import { getCompanies } from "@/lib/content";

export const metadata = { title: "Write an article" };

export default async function NewArticle() {
  const companies = (await getCompanies()).map(({ id, name }) => ({ id, name }));
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
  return (
    <>
      <header className="adm-head"><div><Link className="adm-back" href="/admin/articles">← Articles</Link><h1>Write an article</h1></div></header>
      <ArticleForm companies={companies} today={today} />
    </>
  );
}
