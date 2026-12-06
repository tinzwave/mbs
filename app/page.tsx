import Pic from "@/components/Pic";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import Hero from "@/components/Hero";
import Companies from "@/components/Companies";
import Contact from "@/components/Contact";
import CoLink from "@/components/CoLink";
import { Intro, Band, Leadership, FoundationBand, WHY } from "@/components/sections";
import { PROPERTY_SERVICES, clipOf, posterOf } from "@/components/data";
import LazyVideo from "@/components/LazyVideo";
import LatestArticles from "@/components/LatestArticles";
import { getCompanies } from "@/lib/content";
import ClassBand from "@/components/ClassBand";

export default async function Home() {
  const companies = await getCompanies();
  return (
    <>
      <Hero />
      <main id="main">
        <Intro />
        <Companies companies={companies} />

        <section className="props" id="properties">
          <div className="wrap">
            <div className="ptop">
              <div>
                <h2>Turning properties into <em>possibilities</em></h2>
                <p className="lead">MBS Properties is your trusted partner in real estate success, from the first consultation to the final closing.</p>
              </div>
              <div className="slants">
                <Pic src="/images/house-pool.jpg" alt="Modern white villa with a pool" sizes="(max-width: 900px) 40vw, 300px" />
                <Pic src="/images/house-dusk.jpg" alt="Contemporary home lit at dusk" sizes="(max-width: 900px) 40vw, 300px" />
                <Pic src="/images/site.jpg" alt="Builders on a large construction site" sizes="(max-width: 900px) 40vw, 300px" />
              </div>
            </div>
            <div className="pgrid">
              <div className="sheet">
                <h3>Our services</h3>
                <ul>{PROPERTY_SERVICES.map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="row">
                  <CoLink className="btn dark" co="MBS Properties">Book a consultation <Arrow /></CoLink>
                  <Link className="link" style={{ color: "var(--bronze)", alignSelf: "center" }} href="/companies/properties">Visit MBS Properties <Arrow /></Link>
                </div>
              </div>
              <figure className="pvid">
                <LazyVideo src={clipOf("properties")} poster={posterOf("properties")} />
                <figcaption><small>MBS Properties</small>Homes built to be lived in</figcaption>
              </figure>
            </div>
            <div className="why">
              {WHY.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}
            </div>
          </div>
        </section>

        <ClassBand />
        <Band />
        <Leadership />
        <FoundationBand />
        <LatestArticles />
        <Contact names={companies.map((c) => c.name)} />
      </main>
    </>
  );
}
