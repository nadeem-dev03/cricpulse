import Link from "next/link";
import ArticleCard, { CoverArt } from "@/components/ArticleCard";
import HeroVideo from "@/components/HeroVideo";
import LeagueCircles from "@/components/LeagueCircles";
import { getAllArticles, getAllNews, formatDate } from "@/lib/content";
import { LEAGUES, SITE } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} — Cricket News, Reports, Players, Records & Guides` },
  description: SITE.description,
  alternates: { canonical: SITE.url, languages: { en: SITE.url, "x-default": SITE.url } },
};

export default function HomePage() {
  const news = getAllNews();
  const featured = news.find((a) => a.featured) ?? news[0];
  const latest = news.filter((a) => a.slug !== featured?.slug).slice(0, 6);
  const guides = getAllArticles("guides").slice(0, 3);
  const records = getAllArticles("records").slice(0, 4);
  const players = getAllArticles("players").slice(0, 4);

  return (
    <div>
      {/* Hero — video background, short content */}
      {featured && (
        <section className="relative overflow-hidden bg-navy-900 text-white">
          <HeroVideo />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-pitch-500">
                Top Story
              </p>
              <h1 className="font-display text-3d-dark animate-float-3d mt-3 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
                <Link
                  href={`/news/${featured.slug}/`}
                  className="hover:text-pitch-100"
                >
                  {featured.title}
                </Link>
              </h1>
              <p className="mt-4 line-clamp-2 max-w-2xl text-base leading-relaxed text-white/85">
                {featured.excerpt}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-white/70">
                <time dateTime={featured.date}>
                  {formatDate(featured.date)}
                </time>
                <span>·</span>
                <span>{featured.readingMinutes} min read</span>
                <span>·</span>
                <span>{featured.author}</span>
              </div>
              <Link
                href={`/news/${featured.slug}/`}
                className="mt-6 inline-block rounded-lg bg-pitch-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-pitch-700"
              >
                Read the full story
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Rotating league circles */}
      <LeagueCircles />

      {/* League hubs */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900 sm:text-2xl">
            Follow every competition
          </h2>
          <Link
            href="/news/"
            className="text-sm font-bold text-pitch-700 hover:text-navy-900"
          >
            All news →
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {LEAGUES.map((l) => (
            <Link
              key={l.slug}
              href={`/${l.slug}/`}
              className="group rounded-xl border border-line bg-white p-4 shadow-sm transition hover:border-pitch-600 hover:shadow-md"
            >
              <span className="inline-block rounded bg-navy-900 px-2 py-1 text-xs font-black tracking-wider text-white group-hover:bg-pitch-600">
                {l.short}
              </span>
              <span className="mt-3 block font-bold leading-snug text-navy-900">
                {l.name}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-ink-600">
                News, reports &amp; analysis
              </span>
            </Link>
          ))}
          <Link
            href="/matches/"
            className="group rounded-xl border border-line bg-pitch-50 p-4 shadow-sm transition hover:border-pitch-600 hover:shadow-md"
          >
            <span className="inline-block rounded bg-pitch-600 px-2 py-1 text-xs font-black tracking-wider text-white">
              Reports
            </span>
            <span className="mt-3 block font-bold leading-snug text-navy-900">
              Match Reports
            </span>
            <span className="mt-1 block text-xs leading-relaxed text-ink-600">
              Verified results &amp; key moments
            </span>
          </Link>
        </div>
      </section>

      {/* Global Cricket Leagues teaser */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-3d-dark text-xl tracking-wide sm:text-2xl">
              Global Cricket Leagues
            </h2>
            <Link
              href="/leagues/"
              className="text-sm font-bold text-pitch-500 hover:text-white"
            >
              Browse all leagues →
            </Link>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
            21 international leagues and 10 global tournaments from 14
            countries — every league with its teams and jersey colours,
            season, format and the latest verified news.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Link
              href="/scores/"
              className="rounded-full bg-pitch-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-pitch-700"
            >
              Live-score links →
            </Link>
            {[
              { href: "/leagues/ipl/", label: "IPL" },
              { href: "/leagues/psl/", label: "PSL" },
              { href: "/leagues/bbl/", label: "BBL" },
              { href: "/leagues/sa20/", label: "SA20" },
              { href: "/leagues/caribbean-premier-league/", label: "CPL" },
              { href: "/leagues/the-hundred/", label: "The Hundred" },
              { href: "/leagues/wpl/", label: "WPL" },
              { href: "/leagues/major-league-cricket/", label: "MLC" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-bold text-white transition hover:border-pitch-500 hover:bg-pitch-600"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Global Cricket Countries teaser */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-3d-dark text-xl tracking-wide sm:text-2xl">
              Global Cricket Countries
            </h2>
            <Link
              href="/countries/"
              className="text-sm font-bold text-pitch-500 hover:text-white"
            >
              Browse all countries →
            </Link>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
            21 cricket-playing countries — the 10 major Full Members and 11
            other international teams — every one with its national team,
            domestic leagues, famous grounds and tournaments hosted.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { href: "/countries/india/", label: "🇮🇳 India" },
              { href: "/countries/pakistan/", label: "🇵🇰 Pakistan" },
              { href: "/countries/australia/", label: "🇦🇺 Australia" },
              { href: "/countries/england/", label: "🏴󐁧󐁢󐁥󐁮󐁧󐁿 England" },
              { href: "/countries/south-africa/", label: "🇿🇦 South Africa" },
              { href: "/countries/new-zealand/", label: "🇳🇿 New Zealand" },
              { href: "/countries/west-indies/", label: "🌴 West Indies" },
              { href: "/countries/ireland/", label: "🇮🇪 Ireland" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-bold text-white transition hover:border-pitch-500 hover:bg-pitch-600"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest news */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="flex items-end justify-between border-b-2 border-navy-900 pb-3">
          <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900 sm:text-2xl">
            Latest news
          </h2>
          <Link
            href="/news/"
            className="text-sm font-bold text-pitch-700 hover:text-navy-900"
          >
            View all →
          </Link>
        </div>
        {latest.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => (
              <ArticleCard
                key={a.slug}
                article={a}
                href={`/news/${a.slug}/`}
              />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-ink-600">
            Our first stories are being written — check back soon.
          </p>
        )}
      </section>

      {/* Guides + Records */}
      <section className="mx-auto grid max-w-7xl gap-10 px-4 pt-12 sm:px-6 lg:grid-cols-2">
        <div>
          <div className="flex items-end justify-between border-b-2 border-pitch-600 pb-3">
            <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900">
              Cricket guides
            </h2>
            <Link
              href="/guides/"
              className="text-sm font-bold text-pitch-700 hover:text-navy-900"
            >
              All guides →
            </Link>
          </div>
          <ul className="mt-5 space-y-4">
            {guides.map((g) => (
              <li key={g.slug} className="border-b border-line pb-4">
                <Link
                  href={`/guides/${g.slug}/`}
                  className="group block"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-pitch-700">
                    Guide
                  </span>
                  <span className="mt-1 block text-base font-bold leading-snug text-navy-900 group-hover:text-pitch-700">
                    {g.title}
                  </span>
                  <span className="mt-1 block text-sm text-ink-600">
                    {g.excerpt}
                  </span>
                </Link>
              </li>
            ))}
            {guides.length === 0 && (
              <li className="text-ink-600">
                Evergreen guides are on the way.
              </li>
            )}
          </ul>
        </div>

        <div>
          <div className="flex items-end justify-between border-b-2 border-pitch-600 pb-3">
            <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900">
              Records &amp; players
            </h2>
            <Link
              href="/records/"
              className="text-sm font-bold text-pitch-700 hover:text-navy-900"
            >
              All records →
            </Link>
          </div>
          <ul className="mt-5 space-y-4">
            {records.map((r) => (
              <li key={r.slug} className="border-b border-line pb-4">
                <Link href={`/records/${r.slug}/`} className="group block">
                  <span className="text-xs font-bold uppercase tracking-wider text-pitch-700">
                    Record
                  </span>
                  <span className="mt-1 block text-base font-bold leading-snug text-navy-900 group-hover:text-pitch-700">
                    {r.title}
                  </span>
                </Link>
              </li>
            ))}
            {players.map((p) => (
              <li key={p.slug} className="border-b border-line pb-4">
                <Link href={`/players/${p.slug}/`} className="group block">
                  <span className="text-xs font-bold uppercase tracking-wider text-pitch-700">
                    Player
                  </span>
                  <span className="mt-1 block text-base font-bold leading-snug text-navy-900 group-hover:text-pitch-700">
                    {p.title}
                  </span>
                </Link>
              </li>
            ))}
            {records.length === 0 && players.length === 0 && (
              <li className="text-ink-600">
                Player profiles and record pages are on the way.
              </li>
            )}
          </ul>
        </div>
      </section>

      {/* Trust strip */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="rounded-2xl bg-navy-50 p-6 sm:p-8">
          <h2 className="font-display text-3d-light text-lg tracking-wide text-navy-900">
            Why read WC Stats Pro?
          </h2>
          <div className="mt-4 grid gap-5 text-sm leading-relaxed text-ink-600 sm:grid-cols-3">
            <p>
              <strong className="block text-navy-900">
                Original reporting
              </strong>
              Every article is written by our team — never copied, never
              auto-generated from another site.
            </p>
            <p>
              <strong className="block text-navy-900">
                Verified facts only
              </strong>
              Scores, statistics and schedules come from official sources
              and are checked before publication. We never invent data.
            </p>
            <p>
              <strong className="block text-navy-900">
                Built for fans
              </strong>
              Fast loading, mobile-first, no clutter — news, reports,
              players, records and guides in one place.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
