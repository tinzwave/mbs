import Pic from "@/components/Pic";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/icons";
import CoLink from "@/components/CoLink";
import LazyVideo from "@/components/LazyVideo";
import { ADDRESS, PHONE, clipOf, posterOf } from "@/components/data";
import { DETAILS } from "@/components/details";
import { getCompanies, getCompanyBySlug } from "@/lib/content";
import { PageHero, OtherCompanies, Cta, WHY } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getCompanies()).map((c) => ({ slug: c.id }));

const paragraphs = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCompanyBySlug((await params).slug);
  if (!c) return {};
  const image = c.clip ? posterOf(c.id) : c.hero;
  return { title: c.name, description: `${c.tag} ${paragraphs(c.about)[0] ?? ""}`.trim(), openGraph: { title: c.name, description: c.tag, images: [image] } };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function CompanyPage({ params }: Props) {
  const c = await getCompanyBySlug((await params).slug);
  if (!c) notFound();
  // Longer copy (service descriptions, process, audience, FAQs) exists for the original seven companies.
  const d = DETAILS[c.id];
  const services = c.services;
  const isProps = c.id === "properties";
  const isFoundation = c.id === "foundation";
  const ask = isProps ? "Book a consultation" : isFoundation ? "Get involved" : "Make an enquiry";

  return (
    <main id="main">
      <PageHero
        crumbs={[["Home", "/"], ["Companies", "/companies"], [c.short]]}
        title={c.name}
        text={c.tag}
        image={c.clip ? posterOf(c.id) : c.hero}
        video={c.clip ? clipOf(c.id) : undefined}
      >
        <CoLink className="btn" co={c.name}>{isFoundation ? "Support the foundation" : `Talk to ${c.name}`} <Arrow /></CoLink>
        {services.length > 0 && <a className="btn ghost" href="#services">{isFoundation ? "What we do" : "Our services"}</a>}
      </PageHero>

      {/* Overview */}
      <section className="props">
        <div className="wrap">
          <div className="ovgrid">
            <div>
              <p className="eyebrow">Overview</p>
              <h2>{isProps ? <>Turning properties into <em>possibilities</em></> : c.tag}</h2>
              {paragraphs(c.about).map((p) => <p className="lead" key={p}>{p}</p>)}
            </div>
            <aside className="glance">
              <h3>At a glance</h3>
              <dl>
                <div><dt>Company</dt><dd>{c.name}</dd></div>
                <div><dt>Part of</dt><dd>MBS Group of Companies</dd></div>
                <div><dt>Based in</dt><dd>{ADDRESS.short}</dd></div>
                {services.length > 0 && <div><dt>{isFoundation ? "Areas of work" : "Services"}</dt><dd>{services.length}</dd></div>}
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
          {services.length > 0 && (
            <>
              <div className="svhead" id="services">
                <div><p className="eyebrow">{isFoundation ? "What we do" : "What we offer"}</p><h2>{isFoundation ? "Where we help" : "Our services"}</h2></div>
                <CoLink className="btn dark" co={c.name}>{ask} <Arrow /></CoLink>
              </div>
              <ol className="svc">
                {services.map((s, i) => (
                  <li key={s}><span>{pad(i + 1)}</span><h3>{s}</h3>{d?.services[s] && <p>{d.services[s]}</p>}</li>
                ))}
                {/* fills the last row so the grid always ends evenly */}
                <li className={`svc-cta${services.length % 3 === 1 ? " span2" : ""}`}>
                  <h3>{isFoundation ? "Want to help?" : "Not sure where to start?"}</h3>
                  <p>{isFoundation ? "Give, volunteer or partner with us. Tell us how you would like to be involved." : "Tell us what you have in mind and we will point you to the right service."}</p>
                  <CoLink className="btn" co={c.name}>{ask} <Arrow /></CoLink>
                </li>
              </ol>
            </>
          )}
        </div>
      </section>

      {c.clip && (
        <section className="band">
          <LazyVideo src={clipOf(c.id)} poster={posterOf(c.id)} />
          <div className="wrap"><p className="eyebrow">{c.name}</p><p>One vision.<br />Many solutions.</p></div>
        </section>
      )}

      {d && (
        <>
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
                  <div><dt>Visit</dt><dd className="addr">{ADDRESS.lines.map((l) => <span key={l}>{l}</span>)}</dd></div>
                </dl>
                <CoLink className="btn" co={c.name}>Message on WhatsApp <Arrow /></CoLink>
              </aside>
            </div>
          </section>
        </>
      )}

      <OtherCompanies except={c.id} />
      <Cta
        co={c.name}
        title={isFoundation ? "Give, volunteer or partner with us" : `Work with ${c.name}`}
        text="Tell us what you have in mind. Your message opens in WhatsApp, ready to send."
      />
    </main>
  );
}
