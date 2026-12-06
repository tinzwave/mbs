import BusinessForm from "@/components/admin/BusinessForm";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "Add business" };

export default function NewBusiness() {
  return (
    <>
      <PageHead title="Add business" back={["/admin/businesses", "Businesses"]} text="It goes live on the website as soon as you save." />
      <BusinessForm />
    </>
  );
}
