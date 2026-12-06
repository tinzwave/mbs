import type { Metadata } from "next";
import { Arrow } from "@/components/icons";
import RegisterForm from "@/components/RegisterForm";
import { PageHero } from "@/components/sections";
import { ADDRESS, PHONE } from "@/components/data";

export const metadata: Metadata = {
  title: "Register for Real Estate Class",
  description: "Register for the MBS real estate class in Port Harcourt. Learn how to buy land safely, handle documentation, invest in property and build a career in real estate.",
};

const LEARN: [string, string][] = [
  ["Buying land safely", "The checks to make before you pay: titles, surveys, registry searches and site visits."],
  ["Documents and the law", "Deeds, agreements and perfecting your title, explained in plain language."],
  ["Investing in property", "Land banking, house flipping, crowd funding and renting, and how to weigh each one."],
  ["Earning in real estate", "How agents, consultants and developers work, find clients and close deals."],
];

export default function ClassPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[["Home", "/"], ["Real Estate Class"]]}
        title={<>Register for our <em>real estate class</em></>}
        text="Learn property from the team behind MBS Properties. Fill in the form and we will contact you with the class dates and next steps."
        image="/images/house-pool.jpg"
      >
        <a className="btn" href="#register">Register now <Arrow /></a>
      </PageHero>

      <section className="props">
        <div className="wrap">
          <p className="eyebrow">What you will learn</p>
          <h2>From first plot to <em>first deal</em></h2>
          <div className="why">{LEARN.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
        </div>
      </section>

      <section className="contact regsec" id="register">
        <div className="wrap cgrid">
          <div>
            <p className="eyebrow">Registration</p>
            <h2>Save your seat</h2>
            <p>It takes about two minutes. Fields marked * are required. Once you register, our team will reach out with the dates, venue and any fees.</p>
            <dl>
              <div><dt>Questions? Call</dt><dd><a href={`tel:${PHONE.tel}`}>{PHONE.display}</a></dd></div>
              <div><dt>Our office</dt><dd className="addr">{ADDRESS.lines.map((l) => <span key={l}>{l}</span>)}</dd></div>
            </dl>
          </div>
          <RegisterForm />
        </div>
      </section>
    </main>
  );
}
