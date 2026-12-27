import type { Metadata } from "next";
import Link from "next/link";
import CountriesExplorer from "@/components/CountriesExplorer";
import { JsonLd, collectionPageJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { COUNTRIES } from "@/data/countries";

export const metadata: Metadata = {
  title: "Global Cricket Countries",
  description:
    "Every major cricket-playing country in one place — India, Pakistan, Australia, England, South Africa, New Zealand and 15 more. National teams, domestic leagues, famous grounds, tournaments and the latest verified news.",
  alternates: { canonical: `${SITE.url}/countries/`, languages: { en: `${SITE.url}/countries/`, "x-default": `${SITE.url}/countries/` } },
};

export default function CountriesIndexPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Global Cricket Countries",
    itemListElement: COUNTRIES.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${c.name} Cricket`,
      url: `${SITE.url}/countries/${c.slug}/`,
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={itemList} />
      <JsonLd data={collectionPageJsonLd("Cricket Countries", SITE.url + "/countries/", "Cricket by country: boards, national teams, leagues and news.", COUNTRIES.map((c) => ({ name: c.name + " Cricket", url: SITE.url + "/countries/" + c.slug + "/" })))} />
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-400">
        <Link href="/" className="hover:text-pitch-700">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink-600">Countries</span>
      </nav>

      <div className="mt-5 rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
        <span className="inline-block rounded bg-pitch-600 px-2.5 py-1 text-xs font-black uppercase tracking-wider">
          Global Cricket Countries
        </span>
        <h1 className="font-display text-3d-dark mt-4 text-3xl tracking-wide sm:text-4xl">
          Cricket countries from every corner of the world
        </h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/80">
          21 cricket-playing countries — the 10 major Full Members and 11
          other international teams. Every country page has its national
          team, domestic leagues, famous grounds, tournaments hosted and
          the latest verified WC Stats Pro news. No invented fixtures, scores
          or tables: anything we cannot verify against an official source
          is left out on purpose.
        </p>
      </div>

      <CountriesExplorer />

      <div className="mt-14 rounded-2xl bg-navy-50 p-6">
        <h2 className="font-black text-navy-900">About these pages</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-600">
          Each country page lists the national board, the ICC status, the
          men&apos;s and women&apos;s national teams, the domestic leagues,
          the famous grounds and the tournaments the country has hosted.
          Fixtures and results are linked from the official board website
          — WC Stats Pro never publishes scores or schedules it cannot verify.
          Captains and rankings are not listed anywhere on the site: they
          change too often to keep accurate without a live data feed.
        </p>
      </div>
    </div>
  );
}
