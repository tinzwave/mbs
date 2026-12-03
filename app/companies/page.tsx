import type { Metadata } from "next";
import { COMPANIES } from "@/components/data";
import { PageHero, CompanyCard, Band, Cta } from "@/components/sections";

export const metadata: Metadata = {
  title: "Our Companies",
  description: "Seven MBS companies: Properties, Export, Solar City, E-Commerce, Entertainment, Network Marketing and the MBS Foundation.",
};

export default function CompaniesPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[["Home", "/"], ["Companies"]]}
        title={<>Seven companies.<br /><em>One vision.</em></>}
        text="Each MBS company has its own team and services. Choose one to see what it does and how to work with it."
        image="/images/lagos.jpg"
      />
      <section className="cosec">
        <div className="wrap">
          <div className="cogrid">{COMPANIES.map((c, i) => <CompanyCard key={c.id} c={c} wide={i === 0 || i === COMPANIES.length - 1} />)}</div>
        </div>
      </section>
      <Band />
      <Cta />
    </main>
  );
}
