import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { getAllArticles, getAllNews, type ArticleMeta } from "@/lib/content";
import { breadcrumbJsonLd, collectionPageJsonLd, faqJsonLd, sportsOrganizationJsonLd, sportsTeamJsonLd, JsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { countryBySlug, COUNTRIES, type CountryEntry } from "@/data/countries";
import { LEAGUES } from "@/data/leagues";

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = countryBySlug(slug);
  if (!c) return {};
  return {
    title: `${c.name} Cricket — Team, Leagues, Grounds & News`,
    description: c.summary,
    alternates: { canonical: `${SITE.url}/countries/${c.slug}/`, languages: { en: `${SITE.url}/countries/${c.slug}/`, "x-default": `${SITE.url}/countries/${c.slug}/` } },
    openGraph: {
      title: `${c.name} Cricket — Team, Leagues, Grounds & News`,
      description: c.summary,
      url: `${SITE.url}/countries/${c.slug}/`,
      type: "website",
      images: [
        {
          url: `${SITE.url}${c.landmarkImage}`,
          alt: c.landmarkName,
        },
      ],
    },
  };
}

/** leagues.ts country slug for this country (England maps to england-wales). */
const LEAGUES_COUNTRY_SLUG: Record<string, string> = {
  england: "england-wales",
};

function leaguesFor(country: CountryEntry) {
  const slug = LEAGUES_COUNTRY_SLUG[country.slug] ?? country.slug;
  return LEAGUES.filter(
    (l) => l.country === slug && l.type === "league"
  );
}

function leaguesCountryPage(country: CountryEntry): string | null {
  const slug = LEAGUES_COUNTRY_SLUG[country.slug] ?? country.slug;
  const known = [
    "india",
    "pakistan",
    "australia",
    "england-wales",
    "bangladesh",
    "south-africa",
    "sri-lanka",
    "nepal",
    "usa",
    "uae",
    "west-indies",
    "new-zealand",
    "afghanistan",
    "belgium",
  ];
  return known.includes(slug) ? `/leagues/country/${slug}/` : null;
}

/** Existing verified WC Stats Pro articles about this country. */
function getCountryNews(country: CountryEntry): ArticleMeta[] {
  const norm = (t: string) => t.toLowerCase().replace(/\s+/g, "-");
  const wanted = new Set(country.relatedTags.map(norm));
  const news = getAllNews();
  const seen = new Set<string>();
  return news
    .filter((a) => (a.tags ?? []).some((t) => wanted.has(norm(t))))
    .filter((a) => {
      if (seen.has(a.slug)) return false;
      seen.add(a.slug);
      return true;
    })
    .slice(0, 3);
}

function getCountryReports(country: CountryEntry): ArticleMeta[] {
  const norm = (t: string) => t.toLowerCase().replace(/\s+/g, "-");
  const wanted = new Set(country.relatedTags.map(norm));
  const reports = getAllArticles("matches");
  const seen = new Set<string>();
  return reports
    .filter((a) => (a.tags ?? []).some((t) => wanted.has(norm(t))))
    .filter((a) => {
      if (seen.has(a.slug)) return false;
      seen.add(a.slug);
      return true;
    })
    .slice(0, 3);
}

function boardShortName(board: string): string {
  const m = board.match(/\(([^)]+)\)/);
  return m ? m[1] : "the board";
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = countryBySlug(slug);
  if (!country) notFound();

  const news = getCountryNews(country);
  const reports = getCountryReports(country);
  const leagues = leaguesFor(country);
  const leaguesCountryHref = leaguesCountryPage(country);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE.url },
          { name: "Countries", url: `${SITE.url}/countries/` },
          {
            name: `${country.name} Cricket`,
            url: `${SITE.url}/countries/${country.slug}/`,
          },
        ])}
      />
      <JsonLd data={faqJsonLd(country.faqs)} />
      <JsonLd data={collectionPageJsonLd(country.name + " Cricket", SITE.url + "/countries/" + country.slug + "/", country.summary, [...news, ...reports].map((a) => ({ name: a.title, url: SITE.url + "/" + a.type + "/" + a.slug + "/" })))} />
      <JsonLd data={sportsOrganizationJsonLd({ name: country.board, url: country.boardUrl ?? SITE.url + "/countries/" + country.slug + "/", description: country.summary, sameAs: country.boardUrl })} />
      <JsonLd data={sportsTeamJsonLd({ name: country.name + " national cricket team", url: SITE.url + "/countries/" + country.slug + "/", description: country.summary, country: country.name })} />

      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-400">
        <Link href="/" className="hover:text-pitch-700">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/countries/" className="hover:text-pitch-700">
          Countries
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink-600">{country.name} Cricket</span>
      </nav>

      {/* Hero */}
      <div className="mt-5 overflow-hidden rounded-2xl bg-navy-900 text-white">
        <div className="grid lg:grid-cols-2">
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-pitch-600 px-2.5 py-1 text-xs font-black uppercase tracking-wider">
                {country.group === "major"
                  ? "Major Cricket Country"
                  : "International Cricket"}
              </span>
              <span className="rounded bg-white/15 px-2.5 py-1 text-xs font-black uppercase tracking-wider">
                {country.flag} {country.name}
              </span>
            </div>
            <h1 className="font-display text-3d-dark mt-4 text-3xl tracking-wide sm:text-4xl">
              {country.name} Cricket
            </h1>
            {/* AEO summary */}
            <p className="mt-4 leading-relaxed text-white/90">
              {country.summary}
            </p>
            <dl className="mt-6 space-y-2 text-sm">
              <div className="flex gap-2">
                <dt className="w-28 shrink-0 font-bold text-white/60">
                  Board
                </dt>
                <dd className="text-white/85">{country.board}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-28 shrink-0 font-bold text-white/60">
                  ICC status
                </dt>
                <dd className="text-white/85">{country.iccStatus}</dd>
              </div>
              {country.menNickname && (
                <div className="flex gap-2">
                  <dt className="w-28 shrink-0 font-bold text-white/60">
                    Men&apos;s team
                  </dt>
                  <dd className="text-white/85">{country.menNickname}</dd>
                </div>
              )}
              {country.womenNickname && (
                <div className="flex gap-2">
                  <dt className="w-28 shrink-0 font-bold text-white/60">
                    Women&apos;s team
                  </dt>
                  <dd className="text-white/85">{country.womenNickname}</dd>
                </div>
              )}
            </dl>
          </div>
          <figure className="relative min-h-64 bg-navy-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={country.landmarkImage}
              alt={country.landmarkName}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 bg-navy-950/70 px-3 py-1.5 text-[11px] text-white/80">
              {country.landmarkName} · {country.landmarkCredit}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Overview */}
      <section className="mt-12">
        <h2 className="border-b-2 border-navy-900 pb-3 text-xl font-black tracking-tight text-navy-900">
          {country.name} cricket overview
        </h2>
        <p className="mt-5 max-w-4xl leading-relaxed text-ink-600">
          {country.overview}
        </p>
      </section>

      {/* National team */}
      <section className="mt-12">
        <h2 className="border-b-2 border-pitch-600 pb-3 text-xl font-black tracking-tight text-navy-900">
          National team
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-white p-5 shadow-sm">
            <h3 className="font-extrabold text-navy-900">
              Men&apos;s team
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              {country.menNickname
                ? `The men's national team, known as the ${country.menNickname}, is run by the ${country.board}.`
                : `The men's national team is run by the ${country.board}.`}{" "}
              {country.iccStatus}. Fixtures and results are published by
              the board and linked below.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-white p-5 shadow-sm">
            <h3 className="font-extrabold text-navy-900">
              Women&apos;s team
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              {country.womenNickname
                ? country.womenNickname === "Southern Stars"
                  ? `The women's national team, long known as the ${country.womenNickname}, is run by the ${country.board}.`
                  : `The women's national team is ${country.womenNickname}, run by the ${country.board}.`
                : `The women's national team is run by the ${country.board}.`}{" "}
              WC Stats Pro covers women&apos;s international cricket with the
              same original reporting as the men&apos;s game.
            </p>
          </div>
        </div>
      </section>

      {/* Domestic leagues */}
      <section className="mt-12">
        <h2 className="border-b-2 border-navy-900 pb-3 text-xl font-black tracking-tight text-navy-900">
          Domestic cricket leagues
        </h2>
        <ul className="mt-6 space-y-3">
          {country.domesticLeagues.map((l) => (
            <li
              key={l.name}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-line bg-white p-4 shadow-sm"
            >
              {l.leagueSlug ? (
                <Link
                  href={`/leagues/${l.leagueSlug}/`}
                  className="font-bold text-pitch-700 hover:text-navy-900"
                >
                  {l.name} →
                </Link>
              ) : (
                <span className="font-bold text-navy-900">{l.name}</span>
              )}
              {l.note && (
                <span className="text-sm text-ink-600">{l.note}</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Tournaments hosted */}
      {country.tournamentsHosted.length > 0 && (
        <section className="mt-12">
          <h2 className="border-b-2 border-pitch-600 pb-3 text-xl font-black tracking-tight text-navy-900">
            Tournaments hosted
          </h2>
          <ul className="mt-6 space-y-3">
            {country.tournamentsHosted.map((t) => (
              <li
                key={t}
                className="rounded-xl border border-line bg-white p-4 text-sm font-semibold leading-relaxed text-navy-900 shadow-sm"
              >
                {t}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Famous grounds */}
      <section className="mt-12">
        <h2 className="border-b-2 border-navy-900 pb-3 text-xl font-black tracking-tight text-navy-900">
          Famous cricket grounds
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {country.grounds.map((g) => (
            <div
              key={g.name}
              className="rounded-xl border border-line bg-white p-5 shadow-sm"
            >
              <h3 className="font-extrabold leading-snug text-navy-900">
                {g.name}
              </h3>
              <p className="mt-1 text-sm text-ink-600">{g.city}</p>
              {g.note && (
                <p className="mt-2 text-xs leading-relaxed text-ink-400">
                  {g.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Fixtures & results — honest note + verified official links only */}
      <section className="mt-12 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <h2 className="font-black text-navy-900">
          Fixtures &amp; results
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-600">
          WC Stats Pro does not publish live scores, fixtures or results on
          this page — we only link to official sources, and only when we
          can verify the link. No fixtures, results or tables are invented
          here.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {country.boardFixturesUrl && (
            <a
              href={country.boardFixturesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg bg-pitch-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-pitch-700"
            >
              View fixtures on {boardShortName(country.board)} →
            </a>
          )}
          {country.boardUrl && (
            <a
              href={country.boardUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-bold text-navy-900 transition hover:border-pitch-600 hover:text-pitch-700"
            >
              {boardShortName(country.board)} official website ↗
            </a>
          )}
          <Link
            href="/scores/"
            className="inline-block rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-bold text-navy-900 transition hover:border-pitch-600 hover:text-pitch-700"
          >
            Live-score links for every competition →
          </Link>
        </div>
        <p className="mt-3 text-xs text-ink-400">
          External links open in a new tab. WC Stats Pro is not affiliated
          with the {country.board}.
        </p>
      </section>

      {/* Related WC Stats Pro news */}
      {(news.length > 0 || reports.length > 0) && (
        <section className="mt-12">
          <h2 className="border-b-2 border-navy-900 pb-3 text-xl font-black tracking-tight text-navy-900">
            Latest {country.name} news
          </h2>
          {news.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {news.map((a) => (
                <ArticleCard key={a.slug} article={a} href={`/news/${a.slug}/`} />
              ))}
            </div>
          ) : (
            <p className="mt-6 text-ink-600">
              No {country.name} stories yet — our first ones are being
              written. In the meantime, browse{" "}
              <Link href="/news/" className="font-bold text-pitch-700">
                all cricket news
              </Link>
              .
            </p>
          )}
          {reports.length > 0 && (
            <>
              <h3 className="mt-10 text-lg font-black tracking-tight text-navy-900">
                Match reports
              </h3>
              <ul className="mt-4 space-y-4">
                {reports.map((r) => (
                  <li key={r.slug} className="border-b border-line pb-4">
                    <Link href={`/matches/${r.slug}/`} className="group block">
                      <span className="block text-base font-bold leading-snug text-navy-900 group-hover:text-pitch-700">
                        {r.title}
                      </span>
                      <span className="mt-1 block text-sm text-ink-600">
                        {r.excerpt}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      {/* FAQs */}
      <section className="mt-12">
        <h2 className="border-b-2 border-pitch-600 pb-3 text-xl font-black tracking-tight text-navy-900">
          {country.name} cricket — frequently asked questions
        </h2>
        <div className="mt-6 space-y-4">
          {country.faqs.map((f) => (
            <div
              key={f.q}
              className="rounded-xl border border-line bg-white p-5 shadow-sm"
            >
              <h3 className="font-extrabold leading-snug text-navy-900">
                {f.q}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related pages */}
      <section className="mt-12">
        <h2 className="border-b-2 border-navy-900 pb-3 text-xl font-black tracking-tight text-navy-900">
          Related pages
        </h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {leagues.map((l) => (
            <Link
              key={l.slug}
              href={`/leagues/${l.slug}/`}
              className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-bold text-navy-900 shadow-sm transition hover:border-pitch-600 hover:text-pitch-700"
            >
              {l.name}
            </Link>
          ))}
          {leaguesCountryHref && (
            <Link
              href={leaguesCountryHref}
              className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-bold text-navy-900 shadow-sm transition hover:border-pitch-600 hover:text-pitch-700"
            >
              All {country.name} leagues
            </Link>
          )}
          <Link
            href="/leagues/"
            className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-bold text-navy-900 shadow-sm transition hover:border-pitch-600 hover:text-pitch-700"
          >
            All leagues &amp; tournaments
          </Link>
          <Link
            href="/countries/"
            className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-bold text-navy-900 shadow-sm transition hover:border-pitch-600 hover:text-pitch-700"
          >
            All countries
          </Link>
          <Link
            href="/scores/"
            className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-bold text-navy-900 shadow-sm transition hover:border-pitch-600 hover:text-pitch-700"
          >
            Live-score links
          </Link>
        </div>
      </section>

      <div className="mt-12 rounded-2xl bg-navy-50 p-6">
        <h2 className="font-black text-navy-900">About this page</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-600">
          Everything on this page is original WC Stats Pro reporting or a
          stable, public fact about {country.name} cricket. Board names,
          ICC status, grounds and tournaments are checked before
          publication. Photographs are freely licensed and captioned
          honestly. Captains and rankings are not listed anywhere on this
          site — they change too often to keep accurate without a live
          data feed.
        </p>
      </div>
    </div>
  );
}
