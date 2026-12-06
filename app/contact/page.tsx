import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { PageHero } from "@/components/sections";
import { getCompanies } from "@/lib/content";
import OfficeMap from "@/components/OfficeMap";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit MBS Group of Companies at Good Morning Plaza, Rumukwurusi, Port Harcourt, call 0805 060 7719 or send a message on WhatsApp.",
};

export default async function ContactPage() {
  const names = (await getCompanies()).map((c) => c.name);
  return (
    <main id="main">
      <PageHero
        crumbs={[["Home", "/"], ["Contact"]]}
        title={<>Talk to <em>MBS Group</em></>}
        text="Whichever company you need, one message reaches the right team."
        image="/images/house-dusk.jpg"
      />
      <Contact names={names} />
      <OfficeMap />
    </main>
  );
}
