import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { getAllArticles } from "@/lib/content";
import { SITE } from "@/lib/site";
import { JsonLd, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Cricket Match Reports — Verified Results`,
  description: "Match reports with verified results, key moments and player of the match — only from official sources.",
  alternates: { canonical: `${SITE.url}/matches/`, languages: { en: `${SITE.url}/matches/`, "x-default": `${SITE.url}/matches/` } },
};

export default function Page() {
  const items = getAllArticles("matches");
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={collectionPageJsonLd("Cricket Match Reports", SITE.url + "/matches/", "Match reports with verified results, key moments and player of the match.", items.map((a) => ({ name: a.title, url: SITE.url + "/matches/" + a.slug + "/" })))} />
      <JsonLd data={itemListJsonLd(items.map((a) => ({ name: a.title, url: SITE.url + "/matches/" + a.slug + "/" })), "Cricket Match Reports")} />

      <h1 className="font-display text-3d-light text-3xl tracking-wide text-navy-900">
        Match Reports
      </h1>
      <p className="mt-2 max-w-2xl text-ink-600">Match reports with verified results, key moments and player of the match — only from official sources.</p>
      {items.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <ArticleCard key={a.slug} article={a} href={`/matches/${a.slug}/`} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-ink-600">
          Pages in this section are being written — check back soon.
        </p>
      )}
    </div>
  );
}
