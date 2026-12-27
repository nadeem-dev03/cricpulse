import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { getAllNews } from "@/lib/content";
import { SITE } from "@/lib/site";
import { JsonLd, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Latest Cricket News`,
  description:
    "The latest original cricket news — IPL, PSL, ICC events, BBL, CPL, WPL and international cricket, reported and fact-checked by WC Stats Pro.",
  alternates: { canonical: `${SITE.url}/news/`, languages: { en: `${SITE.url}/news/`, "x-default": `${SITE.url}/news/` } },
};

export default function NewsIndexPage() {
  const news = getAllNews();
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={collectionPageJsonLd("Cricket News", SITE.url + "/news/", "Latest cricket news and reports.", news.map((a) => ({ name: a.title, url: SITE.url + "/news/" + a.slug + "/" })))} />
      <JsonLd data={itemListJsonLd(news.map((a) => ({ name: a.title, url: SITE.url + "/news/" + a.slug + "/" })), "Cricket News")} />

      <h1 className="font-display text-3d-light text-3xl tracking-wide text-navy-900">
        Latest cricket news
      </h1>
      <p className="mt-2 max-w-2xl text-ink-600">
        Original reporting from every competition — written by our team,
        checked against official sources, never copied.
      </p>
      {news.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((a) => (
            <ArticleCard key={a.slug} article={a} href={`/news/${a.slug}/`} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-ink-600">
          Our first stories are being written — check back soon.
        </p>
      )}
    </div>
  );
}
