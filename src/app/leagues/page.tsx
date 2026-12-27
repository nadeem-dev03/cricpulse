import type { Metadata } from "next";
import Link from "next/link";
import LeagueCircles from "@/components/LeagueCircles";
import LeaguesExplorer from "@/components/LeaguesExplorer";
import { JsonLd, collectionPageJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { LEAGUES } from "@/data/leagues";

export const metadata: Metadata = {
  title: "Global Cricket Leagues",
  description:
    "Every major international cricket league in one place — IPL, PSL, BBL, SA20, CPL, The Hundred, ILT20, MLC and more, plus ICC and Asia Cup tournaments. Teams, season, format and the latest verified news.",
  alternates: { canonical: `${SITE.url}/leagues/`, languages: { en: `${SITE.url}/leagues/`, "x-default": `${SITE.url}/leagues/` } },
};

export default function LeaguesIndexPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Global Cricket Leagues",
    itemListElement: LEAGUES.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: l.name,
      url: `${SITE.url}/leagues/${l.slug}/`,
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={itemList} />
      <JsonLd data={collectionPageJsonLd("Global Cricket Leagues", SITE.url + "/leagues/", "Every major international cricket league in one place.", LEAGUES.map((l) => ({ name: l.name, url: SITE.url + "/leagues/" + l.slug + "/" })))} />
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-400">
        <Link href="/" className="hover:text-pitch-700">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink-600">Leagues</span>
      </nav>

      <div className="mt-5 rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
        <span className="inline-block rounded bg-pitch-600 px-2.5 py-1 text-xs font-black uppercase tracking-wider">
          Global Cricket Leagues
        </span>
        <h1 className="font-display text-3d-dark mt-4 text-3xl tracking-wide sm:text-4xl">
          Leagues from every cricket nation
        </h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/80">
          21 international leagues and 10 global tournaments from 14
          countries — every one with its teams and jersey colours, season,
          format and the latest verified WC Stats Pro news. No invented scores,
          fixtures or tables: anything we cannot verify against an official
          source is left out on purpose. WC Stats Pro does not provide
          real-time scores —{" "}
          <Link href="/scores/" className="font-bold text-pitch-500 hover:text-white">
            live-score links for every competition →
          </Link>
        </p>
      </div>

      <LeagueCircles />

      <LeaguesExplorer />

      <div className="mt-14 rounded-2xl bg-navy-50 p-6">
        <h2 className="font-black text-navy-900">About these pages</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-600">
          Each league page lists the teams, the season window and the format,
          and links to our original reporting on that competition. Live
          scores, fixtures and points tables appear only when we can verify
          them from official sources — we never publish numbers we cannot
          check. Local domestic competitions are not listed here; this
          section covers the international leagues and global tournaments.
        </p>
      </div>
    </div>
  );
}
