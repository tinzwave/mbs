import type { Metadata } from "next";
import { getCompanies } from "@/lib/content";
import { PageHero, CompanyCard, Band, Cta } from "@/components/sections";

export const metadata: Metadata = {
  title: "Our Companies",
  description: "Seven MBS companies: Properties, Export, Solar City, E-Commerce, Entertainment, Network Marketing and the MBS Foundation.",
};

export default async function CompaniesPage() {
  const companies = await getCompanies();
  return (
    <main id="main">
      <PageHero
        crumbs={[["Home", "/"], ["Companies"]]}
        title={<>Our companies.<br /><em>One vision.</em></>}
        text="Each MBS company has its own team and services. Choose one to see what it does and how to work with it."
        image="/images/lagos.jpg"
      />
      <section className="cosec">
        <div className="wrap">
          <div className="cogrid">{companies.map((c, i) => <CompanyCard key={c.id} c={c} wide={i === 0 || (i === companies.length - 1 && companies.length % 3 !== 0)} />)}</div>
        </div>
      </section>
      <Band />
      <Cta />
    </main>
  );
}
