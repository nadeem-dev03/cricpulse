import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/content";
import { LEAGUES, SITE } from "@/lib/site";
import { COUNTRIES, LEAGUES as GLOBAL_LEAGUES } from "@/data/leagues";
import { COUNTRIES as CRICKET_COUNTRIES } from "@/data/countries";

// Required for static export: mark this route handler as static.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date().toISOString().split("T")[0];

  const staticRoutes = [
    "",
    "/news/",
    "/matches/",
    "/guides/",
    "/players/",
    "/teams/",
    "/records/",
    "/about/",
    "/contact/",
    "/privacy-policy/",
    "/disclaimer/",
    "/editorial-policy/",
    "/leagues/",
    ...GLOBAL_LEAGUES.map((l) => `/leagues/${l.slug}/`),
    ...COUNTRIES.map((c) => `/leagues/country/${c.slug}/`),
    "/countries/",
    ...CRICKET_COUNTRIES.map((c) => `/countries/${c.slug}/`),
    "/scores/",
    "/search/",
    ...LEAGUES.map((l) => `/${l.slug}/`),
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const articleRoutes = (
    ["news", "matches", "guides", "players", "teams", "records"] as const
  ).flatMap((type) =>
    getAllArticles(type).map((a) => ({
      url: `${base}/${type}/${a.slug}/`,
      lastModified: a.updated ?? a.date,
      changeFrequency: "weekly" as const,
      priority: type === "news" ? 0.9 : 0.7,
    }))
  );

  return [...staticRoutes, ...articleRoutes];
}
