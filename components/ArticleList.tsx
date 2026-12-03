"use client";
import { useState } from "react";
import ArticleCard, { categoryOf } from "./ArticleCard";
import type { Article } from "./articles";

/** Grid of articles with category filter chips. */
export default function ArticleList({ articles }: { articles: Article[] }) {
  const cats = ["All", ...Array.from(new Set(articles.map(categoryOf)))];
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? articles : articles.filter((a) => categoryOf(a) === cat);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter articles by company">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="agrid">{shown.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
    </>
  );
}
