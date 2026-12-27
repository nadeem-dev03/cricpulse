import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { LEAGUES, type LeagueEntry } from "@/data/leagues";
import { formatDate, getAllArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Live Scores, Fixtures, Results & Points Tables",
  description:
    "Live-score, fixture, result and points-table links for all 31 cricket leagues and tournaments — IPL, PSL, BBL, The Hundred, SA20, CPL and more. WC Stats Pro does not provide real-time scores; these are links to official sources.",
  alternates: { canonical: `${SITE.url}/scores/`, languages: { en: `${SITE.url}/scores/`, "x-default": `${SITE.url}/scores/` } },
};

function ScoreButtons({ league }: { league: LeagueEntry }) {
  const links = league.scoreLinks;
  const hasAny =
    league.officialWebsite ||
    links?.live ||
    links?.fixtures ||
    links?.results ||
    links?.pointsTable;
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {(links?.live ?? league.officialWebsite) && (
        <a
          href={links?.live ?? league.officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg bg-pitch-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-pitch-700"
        >
          Live scores ↗
        </a>
      )}
      {links?.fixtures && (
        <a
          href={links.fixtures}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-bold text-navy-900 transition hover:border-pitch-600 hover:text-pitch-700"
        >
          Fixtures ↗
        </a>
      )}
      {links?.results && (
        <a
          href={links.results}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-bold text-navy-900 transition hover:border-pitch-600 hover:text-pitch-700"
        >
          Results ↗
        </a>
      )}
      {links?.pointsTable && (
        <a
          href={links.pointsTable}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-bold text-navy-900 transition hover:border-pitch-600 hover:text-pitch-700"
        >
          Points table ↗
        </a>
      )}
      {!hasAny && (
        <span className="text-xs font-semibold text-ink-400">
          No verified live-score link yet — see the league page for the
          latest news.
        </span>
      )}
    </div>
  );
}

function CompetitionCard({ league }: { league: LeagueEntry }) {
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-extrabold leading-snug text-navy-900">
          {league.name}
        </h3>
        <span className="shrink-0 rounded bg-navy-50 px-2 py-1 text-[11px] font-black uppercase tracking-wider text-navy-900">
          {league.format}
        </span>
      </div>
      <p className="mt-1.5 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-600">
        {league.description}
      </p>
      <ScoreButtons league={league} />
      <Link
        href={`/leagues/${league.slug}/`}
        className="mt-4 text-sm font-bold text-pitch-700 hover:text-navy-900"
      >
        {league.name} on WC Stats Pro →
      </Link>
    </article>
  );
}

export default function ScoresPage() {
  const latestResults = getAllArticles("matches").slice(0, 6);
  const latestNews = getAllArticles("news").slice(0, 3);
  const leagues = LEAGUES.filter((l) => l.type === "league");
  const tournaments = LEAGUES.filter((l) => l.type === "tournament");

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Cricket Live Scores, Fixtures, Results & Points Tables",
    itemListElement: LEAGUES.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${l.name} scores and fixtures`,
      url: `${SITE.url}/leagues/${l.slug}/`,
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={itemList} />
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-400">
        <Link href="/" className="hover:text-pitch-700">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink-600">Scores</span>
      </nav>

      <div className="mt-5 rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
        <span className="inline-block rounded bg-pitch-600 px-2.5 py-1 text-xs font-black uppercase tracking-wider">
          Scores · Fixtures · Results · Points tables
        </span>
        <h1 className="font-display text-3d-dark mt-4 text-3xl tracking-wide sm:text-4xl">
          Live scores, fixtures, results &amp; points tables
        </h1>
        <p className="mt-3 max-w-3xl leading-relaxed text-white/80">
          WC Stats Pro does not provide real-time live scores. This page
          links you to the official score sources for every competition we
          cover — the league&rsquo;s own website first, or a verified
          Cricbuzz or ESPNcricinfo series page where the league has no
          official site. Every link was checked before it was listed; if
          we could not verify a link, that button is not shown.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-white/80">
          All links open in a new tab and are clearly marked as external.
          WC Stats Pro is not affiliated with any league, board or score
          provider.
        </p>
      </div>


      <section className="mt-12">
        <div className="flex items-end justify-between border-b-2 border-pitch-600 pb-3">
          <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900 sm:text-2xl">
            Latest results &amp; match reports
          </h2>
          <Link href="/matches/" className="text-sm font-bold text-pitch-700 hover:text-navy-900">
            All match reports →
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latestResults.map((m) => (
            <Link
              key={m.slug}
              href={`/matches/${m.slug}/`}
              className="group flex flex-col rounded-2xl bg-navy-900 p-5 text-white shadow-md transition hover:bg-navy-800"
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-pitch-600 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider">
                  Result
                </span>
                <span className="text-xs font-semibold text-white/60">{formatDate(m.date)}</span>
              </div>
              <h3 className="mt-3 flex-1 text-base font-extrabold leading-snug group-hover:text-pitch-100">
                {m.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/75">{m.excerpt}</p>
              <span className="mt-4 text-sm font-bold text-pitch-400">Read the report →</span>
            </Link>
          ))}
        </div>
        <div className="mt-6 grid gap-3">
          {latestNews.map((n) => (
            <Link
              key={n.slug}
              href={`/news/${n.slug}/`}
              className="flex items-center justify-between gap-4 rounded-xl border border-line bg-white px-5 py-3.5 shadow-sm transition hover:border-pitch-600"
            >
              <span className="font-bold leading-snug text-navy-900">{n.title}</span>
              <span className="shrink-0 text-xs font-semibold text-ink-400">{formatDate(n.date)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between border-b-2 border-navy-900 pb-3">
          <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900 sm:text-2xl">
            Leagues
          </h2>
          <span className="text-sm font-bold text-ink-400">
            {leagues.length} leagues
          </span>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leagues.map((l) => (
            <CompetitionCard key={l.slug} league={l} />
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-end justify-between border-b-2 border-pitch-600 pb-3">
          <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900 sm:text-2xl">
            International tournaments
          </h2>
          <span className="text-sm font-bold text-ink-400">
            {tournaments.length} tournaments
          </span>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tournaments.map((l) => (
            <CompetitionCard key={l.slug} league={l} />
          ))}
        </div>
      </section>

      <div className="mt-14 rounded-2xl bg-navy-50 p-6">
        <h2 className="font-black text-navy-900">About these links</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-600">
          WC Stats Pro is a news site, not a live-score service. We write
          original match reports, news, guides and records — and we point
          you to the official sources for anything live. Captains and
          rankings are not listed anywhere on this site: they change too
          often to keep accurate without a live data feed.
        </p>
      </div>
    </div>
  );
}
