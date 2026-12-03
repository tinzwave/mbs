import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to MBS Group of Companies in Port Harcourt. Call 0805 060 7719 or send a message on WhatsApp.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[["Home", "/"], ["Contact"]]}
        title={<>Talk to <em>MBS Group</em></>}
        text="Whichever company you need, one message reaches the right team."
        image="/images/house-dusk.jpg"
      />
      <Contact />
    </main>
  );
}
