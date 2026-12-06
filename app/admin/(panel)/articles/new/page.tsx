import ArticleForm from "@/components/admin/ArticleForm";
import { getCompanies } from "@/lib/content";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "Write article" };

export default async function NewArticle() {
  const companies = (await getCompanies()).map(({ id, name }) => ({ id, name }));
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
  return (
    <>
      <PageHead title="Write article" back={["/admin/articles", "Articles"]} text="It goes live on the website as soon as you publish." />
      <ArticleForm companies={companies} today={today} />
    </>
  );
}
