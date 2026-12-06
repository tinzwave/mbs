import Link from "next/link";
import { notFound } from "next/navigation";
import BusinessForm from "@/components/admin/BusinessForm";
import DeleteButton from "@/components/admin/DeleteButton";
import { getBusiness } from "@/lib/admin-data";
import { deleteBusiness } from "../../../actions";
import { Icon, PageHead } from "@/components/admin/ui";

export const metadata = { title: "Edit business" };

export default async function EditBusiness({ params }: { params: Promise<{ id: string }> }) {
  const b = await getBusiness((await params).id);
  if (!b) notFound();
  return (
    <>
      <PageHead title={b.name} back={["/admin/businesses", "Businesses"]}>
        <Link className="a-btn" href={`/companies/${b.slug}`} target="_blank"><Icon name="eye" size={16} />View on website</Link>
      </PageHead>
      <BusinessForm b={b} />
      <section className="a-card a-danger">
        <div><h2>Delete this business</h2><p>Removes it from the website menu, the Companies page and the homepage.</p></div>
        <form action={deleteBusiness}><input type="hidden" name="id" value={b.id} /><DeleteButton what={b.name} label="Delete business" /></form>
      </section>
    </>
  );
}
