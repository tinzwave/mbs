import Link from "next/link";
import BusinessForm from "@/components/admin/BusinessForm";

export const metadata = { title: "Add a business" };

export default function NewBusiness() {
  return (
    <>
      <header className="adm-head"><div><Link className="adm-back" href="/admin/businesses">← Businesses</Link><h1>Add a business</h1></div></header>
      <BusinessForm />
    </>
  );
}
