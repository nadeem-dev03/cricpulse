import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { getAllArticles } from "@/lib/content";
import { SITE } from "@/lib/site";
import { JsonLd, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Cricket Guides — Learn the Game`,
  description: "Cricket Explained: rules, formats, the DLS method, rankings and cricket terms — clear guides for new and experienced fans.",
  alternates: { canonical: `${SITE.url}/guides/`, languages: { en: `${SITE.url}/guides/`, "x-default": `${SITE.url}/guides/` } },
};

export default function Page() {
  const items = getAllArticles("guides");
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={collectionPageJsonLd("Cricket Guides", SITE.url + "/guides/", "Cricket Explained: rules, formats, the DLS method, rankings and cricket terms.", items.map((a) => ({ name: a.title, url: SITE.url + "/guides/" + a.slug + "/" })))} />
      <JsonLd data={itemListJsonLd(items.map((a) => ({ name: a.title, url: SITE.url + "/guides/" + a.slug + "/" })), "Cricket Guides")} />

      <h1 className="font-display text-3d-light text-3xl tracking-wide text-navy-900">
        Guides
      </h1>
      <p className="mt-2 max-w-2xl text-ink-600">Cricket Explained: rules, formats, the DLS method, rankings and cricket terms — clear guides for new and experienced fans.</p>
      {items.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <ArticleCard key={a.slug} article={a} href={`/guides/${a.slug}/`} />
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
