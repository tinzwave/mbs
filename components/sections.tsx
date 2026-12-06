import Pic from "./Pic";
import { Fragment } from "react";
import Link from "next/link";
import { Arrow, Mark } from "./icons";
import CoLink from "./CoLink";
import LazyVideo from "./LazyVideo";
import { COMPANIES, SHORT_NAMES, type Company } from "./data";
import { getCompanies } from "@/lib/content";

export const WHY = [
  ["Expert guidance", "Professional advice for smarter real estate decisions."],
  ["Trust and transparency", "Honest, reliable, and client focused always."],
  ["Proven results", "Track record of successful deals and satisfied clients."],
  ["End-to-end solutions", "From consultation to closing, we handle it all."],
];

export function Intro() {
  return (
    <section className="intro">
      <div className="wrap igrid">
        <div className="irise">
          <h2>Building businesses that transform lives across Africa.</h2>
          <p>We build homes and power them. We move African goods to new markets and bring products to your door. We train people to earn, put talent on stage, and give back to the families around us.</p>
          <p>Each company has its own team and services. All of them carry the MBS name.</p>
        </div>
        <div className="collage">
          <Pic className="c1" src="/images/lagos.jpg" alt="Aerial view of a Nigerian waterfront city" sizes="(max-width: 900px) 84vw, 45vw" />
          <Pic className="c2" src="/images/plans.jpg" alt="Architect drawing building plans" sizes="(max-width: 900px) 50vw, 27vw" />
          <div className="c3"><Mark /></div>
        </div>
      </div>
    </section>
  );
}

export function Band() {
  return (
    <section className="band">
      <LazyVideo className="lazyv" src="/videos/dusk.mp4" poster="/images/dusk-poster.jpg" />
      <div className="wrap"><p>From Port Harcourt<br />to the rest of Africa</p></div>
    </section>
  );
}

export function Leadership() {
  return (
    <section className="lead-sec" id="leadership">
      <div className="wrap lgrid">
        <div className="portrait"><Pic src="/images/ceo.jpg" alt="Chief Executive Officer of MBS Group" width={966} height={1152} sizes="(max-width: 900px) 100vw, 45vw" /></div>
        <div>
          <h2>The person at the centre of it all</h2>
          <p>Every MBS company answers to one vision, led by the Group&apos;s Chief Executive Officer. The goal is simple to say and takes years to do well. Build businesses that last, and let them change lives.</p>
          <ul className="chips">{SHORT_NAMES.map((n) => <li key={n}>{n}</li>)}</ul>
          <p className="sig"><b>Chief Executive Officer</b><span>MBS Group of Companies</span></p>
        </div>
      </div>
    </section>
  );
}

export function FoundationBand() {
  return (
    <section className="found" id="foundation">
      <Pic src="/images/children.jpg" alt="Smiling children gathered together" />
      <div className="wrap">
        <div className="fcard">
          <h2>Giving back,<br />building better lives</h2>
          <p>The MBS Foundation exists for the families and communities around our businesses. If you want to give, volunteer or partner with us, we would like to hear from you.</p>
          <Link className="btn" href="/companies/foundation">Meet the foundation <Arrow /></Link>
        </div>
      </div>
    </section>
  );
}

/** Cut-corner card linking to a company's detail page. */
export function CompanyCard({ c, wide }: { c: Company; wide?: boolean }) {
  return (
    <Link className={`cocard${wide ? " wide" : ""}`} href={`/companies/${c.id}`}>
      <Pic src={c.media.type === "img" ? c.media.src : c.media.poster} sizes={wide ? "(max-width: 700px) 100vw, 66vw" : "(max-width: 700px) 100vw, 33vw"} />
      <h2>{c.name}</h2>
      <p>{c.tag}</p>
      <span className="link">View company <Arrow /></span>
    </Link>
  );
}

export async function OtherCompanies({ except }: { except?: string }) {
  const companies = await getCompanies();
  return (
    <section className="others">
      <div className="wrap">
        <div className="head"><h2>{except ? "More from MBS Group" : "Our companies"}</h2><Link className="link" href="/companies">All companies <Arrow /></Link></div>
        <ul className="olist">
          {companies.filter((c) => c.id !== except).map((c) => (
            <li key={c.id}>
              <Link href={`/companies/${c.id}`}><span><b>{c.name}</b><small>{c.tag}</small></span><Arrow /></Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Cta({ co = "MBS Group", title = "Let's build something together", text = "Tell us which company you need and what you have in mind. Your message opens in WhatsApp, ready to send." }: { co?: string; title?: string; text?: string }) {
  return (
    <section className="cta">
      <div className="wrap">
        <div><h2>{title}</h2><p>{text}</p></div>
        <CoLink className="btn" co={co}>Talk to us <Arrow /></CoLink>
      </div>
    </section>
  );
}

export function PageHero({ crumbs, title, text, image, video, children }: {
  crumbs: [string, string?][]; title: React.ReactNode; text?: string; image: string; video?: string; children?: React.ReactNode;
}) {
  return (
    <section className="phero">
      {video ? <LazyVideo src={video} poster={image} /> : <Pic src={image} hero />}
      <div className="shade"></div>
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          {crumbs.map(([label, href], i) => (
            <Fragment key={label}>
              {i > 0 && <i aria-hidden="true">/</i>}
              {href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}
            </Fragment>
          ))}
        </nav>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        {children && <div className="row">{children}</div>}
      </div>
    </section>
  );
}

export { COMPANIES };
