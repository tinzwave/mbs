import Pic from "./Pic";
import Link from "next/link";
import { Arrow } from "./icons";
import { type Article, readMinutes, formatDate } from "./articles";
import { getCompany } from "./data";

export const categoryOf = (a: Article) => a.category ?? getCompany(a.company)?.short ?? "MBS Group";

export default function ArticleCard({ a, feature }: { a: Article; feature?: boolean }) {
  return (
    <Link className={`acard${feature ? " feature" : ""}`} href={`/articles/${a.slug}`}>
      <span className="aimg"><Pic src={a.image} sizes={feature ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"} /></span>
      <span className="abody">
        <span className="eyebrow">{categoryOf(a)}</span>
        <h3>{a.title}</h3>
        <p>{a.excerpt}</p>
        <span className="ameta"><time dateTime={a.date}>{formatDate(a.date)}</time> · {readMinutes(a)} min read</span>
        {feature && <span className="link">Read article <Arrow /></span>}
      </span>
    </Link>
  );
}
