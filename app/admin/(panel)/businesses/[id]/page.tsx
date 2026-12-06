import Link from "next/link";
import { notFound } from "next/navigation";
import BusinessForm from "@/components/admin/BusinessForm";
import { getBusiness } from "@/lib/admin-data";

export const metadata = { title: "Edit business" };

export default async function EditBusiness({ params }: { params: Promise<{ id: string }> }) {
  const b = await getBusiness((await params).id);
  if (!b) notFound();
  return (
    <>
      <header className="adm-head"><div><Link className="adm-back" href="/admin/businesses">← Businesses</Link><h1>Edit {b.name}</h1></div></header>
      <BusinessForm b={b} />
    </>
  );
}
