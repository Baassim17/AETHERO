import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { RESEARCH_PAPERS } from "@/lib/research";

const BASE_URL = "https://www.aetherrobotics.com";

const STATIC_ROUTES = [
  { path: "", priority: 1.0 },
  { path: "/about", priority: 0.8 },
  { path: "/platform", priority: 0.8 },
  { path: "/writing", priority: 0.8 },
  { path: "/careers", priority: 0.8 },
  { path: "/research", priority: 0.8 },
  { path: "/solutions/os", priority: 0.8 },
  { path: "/solutions/chassis", priority: 0.8 },
  { path: "/case-studies/fukushima", priority: 0.8 },
  { path: "/case-studies/deep-sea", priority: 0.8 },
  { path: "/api-reference", priority: 0.7 },
  { path: "/documentation", priority: 0.7 },
  { path: "/demo", priority: 0.7 },
  { path: "/press", priority: 0.7 },
  { path: "/privacy", priority: 0.5 },
  { path: "/terms", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: "2026-04-13",
    changeFrequency: "weekly",
    priority: route.priority,
  }));

  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${BASE_URL}/writing/${article.slug}`,
    lastModified: "2026-04-13",
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const researchRoutes: MetadataRoute.Sitemap = RESEARCH_PAPERS.map((paper) => ({
    url: `${BASE_URL}/research/${paper.slug}`,
    lastModified: "2026-04-13",
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes, ...researchRoutes];
}
