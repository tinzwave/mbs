import Pic from "@/components/Pic";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/icons";
import CoLink from "@/components/CoLink";
import LazyVideo from "@/components/LazyVideo";
import { PHONE, allServices, clipOf, posterOf, type Company } from "@/components/data";
import { getCompanies, getCompanyBySlug } from "@/lib/content";
import { DETAILS } from "@/components/details";
import { PageHero, OtherCompanies, Cta, WHY } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getCompanies()).map((c) => ({ slug: c.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCompanyBySlug((await params).slug);
  if (!c) return {};
  return { title: c.name, description: `${c.tag} ${c.about}`, openGraph: { title: c.name, description: c.tag, images: [c.custom ? c.hero : posterOf(c.id)] } };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function CompanyPage({ params }: Props) {
  const c = await getCompanyBySlug((await params).slug);
  if (!c) notFound();
  const d = DETAILS[c.id];
  if (c.custom || !d) return <AddedCompany c={c} />;
  const services = allServices(c);
  const isProps = c.id === "properties";
  const isFoundation = c.id === "foundation";
  const ask = isProps ? "Book a consultation" : isFoundation ? "Get involved" : "Make an enquiry";

  return (
    <main id="main">
      <PageHero
        crumbs={[["Home", "/"], ["Companies", "/companies"], [c.short]]}
        title={c.name}
        text={c.tag}
        image={posterOf(c.id)}
        video={clipOf(c.id)}
      >
        <CoLink className="btn" co={c.name}>{isFoundation ? "Support the foundation" : `Talk to ${c.name}`} <Arrow /></CoLink>
        <a className="btn ghost" href="#services">{isFoundation ? "What we do" : "Our services"}</a>
      </PageHero>

      {/* Overview */}
      <section className="props">
        <div className="wrap">
          <div className="ovgrid">
            <div>
              <p className="eyebrow">Overview</p>
              <h2>{isProps ? <>Turning properties into <em>possibilities</em></> : c.tag}</h2>
              {d.overview.map((p) => <p className="lead" key={p}>{p}</p>)}
            </div>
            <aside className="glance">
              <h3>At a glance</h3>
              <dl>
                <div><dt>Company</dt><dd>{c.name}</dd></div>
                <div><dt>Part of</dt><dd>MBS Group of Companies</dd></div>
                <div><dt>Based in</dt><dd>Port Harcourt, Rivers State</dd></div>
                <div><dt>{isFoundation ? "Areas of work" : "Services"}</dt><dd>{services.length}</dd></div>
                <div><dt>Call</dt><dd><a href={`tel:${PHONE.tel}`}>{PHONE.display}</a></dd></div>
              </dl>
            </aside>
          </div>
          {isProps && (
            <div className="slants wide">
              <Pic src="/images/house-pool.jpg" alt="Modern white villa with a pool" sizes="(max-width: 900px) 30vw, 260px" />
              <Pic src="/images/house-dusk.jpg" alt="Contemporary home lit at dusk" sizes="(max-width: 900px) 30vw, 260px" />
              <Pic src="/images/site.jpg" alt="Builders on a large construction site" sizes="(max-width: 900px) 30vw, 260px" />
              <Pic src="/images/plans.jpg" alt="Architect drawing building plans" sizes="(max-width: 900px) 30vw, 260px" />
            </div>
          )}

          {/* Services */}
          <div className="svhead" id="services">
            <div><p className="eyebrow">{isFoundation ? "What we do" : "What we offer"}</p><h2>{isFoundation ? "Where we help" : "Our services"}</h2></div>
            <CoLink className="btn dark" co={c.name}>{ask} <Arrow /></CoLink>
          </div>
          <ol className="svc">
            {services.map((s, i) => (
              <li key={s}><span>{pad(i + 1)}</span><h3>{s}</h3><p>{d.services[s]}</p></li>
            ))}
            {/* fills the last row so the grid always ends evenly */}
            <li className={`svc-cta${services.length % 3 === 1 ? " span2" : ""}`}>
              <h3>{isFoundation ? "Want to help?" : "Not sure where to start?"}</h3>
              <p>{isFoundation ? "Give, volunteer or partner with us. Tell us how you would like to be involved." : "Tell us what you have in mind and we will point you to the right service."}</p>
              <CoLink className="btn" co={c.name}>{ask} <Arrow /></CoLink>
            </li>
          </ol>
        </div>
      </section>

      <section className="band">
        <LazyVideo src={clipOf(c.id)} poster={posterOf(c.id)} />
        <div className="wrap"><p className="eyebrow">{c.name}</p><p>One vision.<br />Many solutions.</p></div>
      </section>

      {/* Process */}
      <section className="steps-sec">
        <div className="wrap">
          <p className="eyebrow">How we work</p>
          <h2>{isFoundation ? "How we give" : "From first message to finished work"}</h2>
          <ol className="steps">
            {d.process.map(([h, p], i) => <li key={h}><span>{pad(i + 1)}</span><h3>{h}</h3><p>{p}</p></li>)}
          </ol>
        </div>
      </section>

      {/* Audience */}
      <section className="aud-sec">
        <div className="wrap">
          <p className="eyebrow">{isFoundation ? "Who we support" : "Who we serve"}</p>
          <h2>{isFoundation ? "The people at the heart of it" : `Who ${c.name} is for`}</h2>
          <ul className="aud">{d.audience.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ul>
          {isProps && (
            <>
              <h2 className="sub">Why choose MBS Properties</h2>
              <div className="why">{WHY.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
            </>
          )}
        </div>
      </section>

      {/* FAQ + contact */}
      <section className="faq-sec">
        <div className="wrap fgrid">
          <div>
            <p className="eyebrow">Questions</p>
            <h2>Good to know</h2>
            <div className="faqs">
              {d.faqs.map(([q, a]) => (
                <details key={q}><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </div>
          <aside className="reach">
            <h3>Talk to the team</h3>
            <p>Tell us what you need and the {c.name} team will take it from there.</p>
            <dl>
              <div><dt>Call</dt><dd><a href={`tel:${PHONE.tel}`}>{PHONE.display}</a></dd></div>
              <div><dt>Visit</dt><dd>Port Harcourt, Rivers State, Nigeria</dd></div>
            </dl>
            <CoLink className="btn" co={c.name}>Message on WhatsApp <Arrow /></CoLink>
          </aside>
        </div>
      </section>

      <OtherCompanies except={c.id} />
      <Cta
        co={c.name}
        title={isFoundation ? "Give, volunteer or partner with us" : `Work with ${c.name}`}
        text="Tell us what you have in mind. Your message opens in WhatsApp, ready to send."
      />
    </main>
  );
}

/** Page for a business added from the admin panel: photo instead of film, and only the details the admin entered. */
function AddedCompany({ c }: { c: Company }) {
  return (
    <main id="main">
      <PageHero crumbs={[["Home", "/"], ["Companies", "/companies"], [c.short]]} title={c.name} text={c.tag} image={c.hero}>
        <CoLink className="btn" co={c.name}>Talk to {c.name} <Arrow /></CoLink>
        {c.services.length > 0 && <a className="btn ghost" href="#services">Our services</a>}
      </PageHero>

      <section className="props">
        <div className="wrap">
          <div className="ovgrid">
            <div>
              <p className="eyebrow">Overview</p>
              <h2>{c.tag}</h2>
              {c.about.split(/\n\s*\n/).map((p) => <p className="lead" key={p}>{p}</p>)}
            </div>
            <aside className="glance">
              <h3>At a glance</h3>
              <dl>
                <div><dt>Company</dt><dd>{c.name}</dd></div>
                <div><dt>Part of</dt><dd>MBS Group of Companies</dd></div>
                <div><dt>Based in</dt><dd>Port Harcourt, Rivers State</dd></div>
                {c.services.length > 0 && <div><dt>Services</dt><dd>{c.services.length}</dd></div>}
                <div><dt>Call</dt><dd><a href={`tel:${PHONE.tel}`}>{PHONE.display}</a></dd></div>
              </dl>
            </aside>
          </div>

          {c.services.length > 0 && (
            <>
              <div className="svhead" id="services">
                <div><p className="eyebrow">What we offer</p><h2>Our services</h2></div>
                <CoLink className="btn dark" co={c.name}>Make an enquiry <Arrow /></CoLink>
              </div>
              <ol className="svc">
                {c.services.map((s, i) => (
                  <li key={s}><span>{pad(i + 1)}</span><h3>{s}</h3></li>
                ))}
                <li className={`svc-cta${c.services.length % 3 === 1 ? " span2" : ""}`}>
                  <h3>Not sure where to start?</h3>
                  <p>Tell us what you have in mind and we will point you to the right service.</p>
                  <CoLink className="btn" co={c.name}>Make an enquiry <Arrow /></CoLink>
                </li>
              </ol>
            </>
          )}
        </div>
      </section>

      <OtherCompanies except={c.id} />
      <Cta co={c.name} title={`Work with ${c.name}`} text="Tell us what you have in mind. Your message opens in WhatsApp, ready to send." />
    </main>
  );
}
