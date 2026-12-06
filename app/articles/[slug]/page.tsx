import Pic from "@/components/Pic";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/icons";
import CoLink from "@/components/CoLink";
import ArticleCard, { categoryOf } from "@/components/ArticleCard";
import { readMinutes, formatDate } from "@/components/articles";
import { PHONE } from "@/components/data";
import { getArticles, getArticleBySlug, getCompanyBySlug } from "@/lib/content";
import { Cta } from "@/components/sections";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await getArticles()).map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticleBySlug((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: { type: "article", title: a.title, description: a.excerpt, images: [a.image], publishedTime: a.date },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = await getArticleBySlug((await params).slug);
  if (!a) notFound();
  const co = await getCompanyBySlug(a.company);
  const coName = co?.name ?? "MBS Group";
  const all = await getArticles();
  const related = [...all.filter((x) => x.slug !== a.slug && x.company === a.company), ...all.filter((x) => x.slug !== a.slug && x.company !== a.company)].slice(0, 3);

  return (
    <main id="main">
      <article>
        <header className="ahero">
          <div className="wrap">
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link><i aria-hidden="true">/</i><Link href="/articles">Articles</Link><i aria-hidden="true">/</i><span aria-current="page">{categoryOf(a)}</span>
            </nav>
            <h1>{a.title}</h1>
            <p className="dek">{a.excerpt}</p>
            <p className="ameta">
              <span>{coName}</span><i aria-hidden="true">·</i><time dateTime={a.date}>{formatDate(a.date)}</time><i aria-hidden="true">·</i><span>{readMinutes(a)} min read</span>
            </p>
          </div>
          <div className="wrap"><figure className="acover"><Pic src={a.image} sizes="(max-width: 1200px) 100vw, 1200px" hero /></figure></div>
        </header>

        <section className="aread">
          <div className="wrap agrid2">
            <div className="prose">
              {a.body.map((b, i) =>
                "h" in b ? <h2 key={i}>{b.h}</h2>
                : "p" in b ? <p key={i}>{b.p}</p>
                : "quote" in b ? <blockquote key={i}>{b.quote}</blockquote>
                : <ul key={i}>{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>
              )}
              <p className="back"><Link className="link" href="/articles">All articles <Arrow /></Link></p>
            </div>
            <aside className="aside">
              <div className="reach">
                <p className="eyebrow">{co ? "From the team at" : "From"}</p>
                <h3>{coName}</h3>
                <p>{co ? co.tag : "One vision. Many solutions. Endless impact."}</p>
                <dl><div><dt>Call</dt><dd><a href={`tel:${PHONE.tel}`}>{PHONE.display}</a></dd></div></dl>
                <CoLink className="btn" co={co ? co.name : "MBS Group"}>Talk to us <Arrow /></CoLink>
                {co && <Link className="link" href={`/companies/${co.id}`}>Visit {co.name} <Arrow /></Link>}
              </div>
            </aside>
          </div>
        </section>
      </article>

      <section className="asec">
        <div className="wrap">
          <div className="head"><div><p className="eyebrow">Keep reading</p><h2>Related articles</h2></div><Link className="link" href="/articles">All articles <Arrow /></Link></div>
          <div className="agrid">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
        </div>
      </section>
      <Cta co={co ? co.name : "MBS Group"} />
    </main>
  );
}
