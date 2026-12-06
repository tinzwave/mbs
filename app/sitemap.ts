import type { MetadataRoute } from "next";
import { getArticles, getCompanies } from "@/lib/content";
import { SITE_URL } from "@/components/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [allCompanies, allArticles] = await Promise.all([getCompanies(), getArticles()]);
  const latest = allArticles.map((a) => a.date).sort().at(-1);

  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/real-estate-class`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/companies`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/articles`, lastModified: latest, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/media`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.8 },
  ];

  const companies: MetadataRoute.Sitemap = allCompanies.map((c) => ({
    url: `${SITE_URL}/companies/${c.id}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articles: MetadataRoute.Sitemap = allArticles.map((a) => ({
    url: `${SITE_URL}/articles/${a.slug}`,
    lastModified: a.date,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...pages, ...companies, ...articles];
}
