import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import ArticleList from "@/components/ArticleList";
import { sortedArticles } from "@/components/articles";
import { PageHero, Cta } from "@/components/sections";

export const metadata: Metadata = {
  title: "Articles",
  description: "Guides and insights from across MBS Group: property, solar, export, e-commerce, network marketing and giving back.",
};

export default function ArticlesPage() {
  const [first, ...rest] = sortedArticles();
  return (
    <main id="main">
      <PageHero
        crumbs={[["Home", "/"], ["Articles"]]}
        title={<>Insights from <em>across the group</em></>}
        text="Practical guides and ideas from the teams behind our seven companies."
        image="/images/plans.jpg"
      />
      <section className="asec">
        <div className="wrap">
          <p className="eyebrow">Latest</p>
          <ArticleCard a={first} feature />
          <div className="head ahead"><h2>All articles</h2></div>
          <ArticleList articles={rest} />
        </div>
      </section>
      <Cta />
    </main>
  );
}
