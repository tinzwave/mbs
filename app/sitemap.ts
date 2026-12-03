import type { MetadataRoute } from "next";
import { COMPANIES } from "@/components/data";
import { ARTICLES } from "@/components/articles";
import { SITE_URL } from "@/components/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = ARTICLES.map((a) => a.date).sort().at(-1);

  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/companies`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/articles`, lastModified: latest, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/media`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.8 },
  ];

  const companies: MetadataRoute.Sitemap = COMPANIES.map((c) => ({
    url: `${SITE_URL}/companies/${c.id}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articles: MetadataRoute.Sitemap = ARTICLES.map((a) => ({
    url: `${SITE_URL}/articles/${a.slug}`,
    lastModified: a.date,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...companies, ...articles];
}
