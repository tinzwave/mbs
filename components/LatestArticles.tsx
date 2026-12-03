import Link from "next/link";
import { Arrow } from "./icons";
import ArticleCard from "./ArticleCard";
import { sortedArticles } from "./articles";

/** Homepage section: the three newest articles. */
export default function LatestArticles() {
  return (
    <section className="asec home-articles" id="articles">
      <div className="wrap">
        <div className="head">
          <div><p className="eyebrow">Insights</p><h2>Latest articles</h2></div>
          <Link className="link" href="/articles">View all articles <Arrow /></Link>
        </div>
        <div className="agrid">{sortedArticles().slice(0, 3).map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </div>
    </section>
  );
}
