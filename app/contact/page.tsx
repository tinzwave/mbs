import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { PageHero } from "@/components/sections";
import { getCompanies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to MBS Group of Companies in Port Harcourt. Call 0805 060 7719 or send a message on WhatsApp.",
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
    </main>
  );
}
