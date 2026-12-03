import type { Metadata } from "next";
import { Intro, Band, Leadership, OtherCompanies, Cta, PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "About",
  description: "MBS Group of Companies is seven businesses working from Port Harcourt to transform lives across Africa.",
};

const VALUES: [string, string][] = [
  ["Build to last", "We build businesses meant to serve for years, not months."],
  ["People first", "Every company exists to change lives, starting with the people it serves."],
  ["Trust and transparency", "Honest, reliable and focused on our clients."],
  ["Give back", "Through the MBS Foundation, we invest in the communities around us."],
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        crumbs={[["Home", "/"], ["About"]]}
        title={<>One vision.<br />Many solutions.<br /><em>Endless impact.</em></>}
        text="MBS Group of Companies is seven businesses working from Port Harcourt to transform lives across Africa."
        image="/images/plans.jpg"
      />
      <Intro />
      <section className="steps-sec values">
        <div className="wrap">
          <p className="eyebrow">What we stand for</p>
          <h2>Four ideas behind every MBS company</h2>
          <ol className="steps">
            {VALUES.map(([h, p], i) => <li key={h}><span>{String(i + 1).padStart(2, "0")}</span><h3>{h}</h3><p>{p}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="steps-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow">How the group works</p>
          <h2>Independent teams, one name</h2>
          <ul className="aud">
            <li><h3>Seven companies</h3><p>Properties, Export, Solar City, E-Commerce, Entertainment, Network Marketing and the Foundation.</p></li>
            <li><h3>Their own teams</h3><p>Each company has its own people and services, focused on doing one thing well.</p></li>
            <li><h3>One standard</h3><p>All of them carry the MBS name, and answer to the same vision.</p></li>
          </ul>
        </div>
      </section>
      <Leadership />
      <Band />
      <OtherCompanies />
      <Cta />
    </main>
  );
}
