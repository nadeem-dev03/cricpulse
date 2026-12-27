import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { getAllArticles, getAllNews, type ArticleMeta } from "@/lib/content";
import { breadcrumbJsonLd, collectionPageJsonLd, sportsOrganizationJsonLd, JsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import {
  CRICKET_IMAGE_CREDITS,
  countryBySlug,
  leagueBySlug,
  LEAGUES,
  type LeagueEntry,
} from "@/data/leagues";

export const dynamicParams = false;

export function generateStaticParams() {
  return LEAGUES.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const l = leagueBySlug(slug);
  if (!l) return {};
  return {
    title: `${l.name} — Teams, Season, Format & News`,
    description: l.description.slice(0, 155),
    openGraph: { title: l.name + " — Teams, Season, Format & News", description: l.description.slice(0, 155), url: SITE.url + "/leagues/" + l.slug + "/", type: "website", images: [{ url: SITE.url + l.image }] },
    twitter: { card: "summary_large_image", title: l.name + " — Teams, Season, Format & News", description: l.description.slice(0, 155), images: [SITE.url + l.image] },
    alternates: { canonical: `${SITE.url}/leagues/${l.slug}/`, languages: { en: `${SITE.url}/leagues/${l.slug}/`, "x-default": `${SITE.url}/leagues/${l.slug}/` } },
  };
}

/** Honest one-line captions for the licensed cricket photos we reuse. */
const IMAGE_CAPTIONS: Record<string, string> = {
  "stadium-night.jpg": "A night match under lights at a packed stadium",
  "stadium-day.jpg": "A day match at a cricket stadium",
  "crowd.jpg": "Fans watching a match from the stands",
  "womens-batting.jpg": "A batter in action in women's cricket",
  "lords.jpg": "The Grand Stand at Lord's Cricket Ground, London",
  "bowling-action.jpg": "A bowler in action",
  "batting-action.jpg": "A batter in action",
  "trophy-celebration.jpg": "A team celebrating a tournament win",
  "pitch.jpg": "A cricket pitch",
  "fielding-catch.jpg": "A fielder taking a catch",
  "wicketkeeper.jpg": "A wicketkeeper in action",
  "test-match.jpg": "Test match cricket",
  "px-36230651.jpg": "A night match at a packed modern stadium",
  "px-36741131.jpg": "A packed stadium under lights at night",
  "px-36950379.jpg": "A packed stadium during a day match",
  "px-29949985.jpg": "A packed stadium with a colourful crowd",
  "px-31739439.jpg": "A panoramic view of a modern cricket stadium",
  "px-37641499.jpg": "A modern cricket stadium on match day",
  "px-13509971.jpg": "A batter in action in women's cricket",
  "px-13509805.jpg": "A batter in action in women's cricket",
  "px-13509631.jpg": "A batter in action in women's cricket",
  "px-30387504.jpg":
    "Match action — batter and wicketkeeper in colourful kits",
  "px-30387498.jpg": "A batter playing a shot in a colourful kit",
  "px-30387500.jpg": "A batter in a colourful kit during a match",
  "px-30671896.jpg": "A batter in a colourful kit playing a shot",
  "px-30671898.jpg": "A batter in a colourful kit playing a sweep shot",
  "px-27594195.jpg": "A batter in a green and yellow kit",
  "px-29463867.jpg": "A batter playing a powerful shot",
  "px-37169804.jpg": "A batter in a colourful kit",
  "px-21415109.jpg":
    "A player in a colourful kit walking out with the crowd behind",
  "px-28758998.jpg": "A batter in action",
  "px-28759014.jpg": "A batter playing a shot",
  "px-30229973.jpg": "A young batter playing a sweep shot",
  "px-7680896.jpg": "Fans in yellow celebrating a win",
  "px-35330492.jpg": "A batter ready at the crease",
  "px-41133965.jpg": "Match action at a cricket ground in England",
  "px-30387502.jpg":
    "Match action — batter and wicketkeeper in colourful kits",
};

/** Teams-section image: a different modern licensed photo from the hero. */
const TEAMS_IMAGE_ROTATION = [
  "modern/px-21415109.jpg",
  "modern/px-30387504.jpg",
  "modern/px-7680896.jpg",
  "modern/px-29949985.jpg",
  "modern/px-30387502.jpg",
  "modern/px-31739439.jpg",
  "modern/px-30671896.jpg",
  "modern/px-30387500.jpg",
];

function teamsImageFor(league: LeagueEntry): string {
  const heroFile = league.image.split("/").pop() ?? "";
  const idx = LEAGUES.findIndex((l) => l.slug === league.slug);
  for (let i = 0; i < TEAMS_IMAGE_ROTATION.length; i++) {
    const file = TEAMS_IMAGE_ROTATION[(idx + i) % TEAMS_IMAGE_ROTATION.length];
    if (file.split("/").pop() !== heroFile)
      return `/images/${file}`;
  }
  return "/images/modern/px-30387504.jpg";
}

/** Existing verified WC Stats Pro articles about this league/tournament. */
function getLeagueNews(league: LeagueEntry): ArticleMeta[] {
  const news = getAllNews();
  const byCompetition =
    league.type === "league" && league.hubSlug
      ? news.filter((a) => a.competition === league.hubSlug)
      : [];
  const byTag = news.filter((a) =>
    (a.tags ?? []).some((t) => league.relatedTags.includes(t))
  );
  const seen = new Set<string>();
  return [...byCompetition, ...byTag]
    .filter((a) => {
      if (seen.has(a.slug)) return false;
      seen.add(a.slug);
      return true;
    })
    .slice(0, 3);
}

/** Existing verified match reports about this league/tournament. */
function getLeagueReports(league: LeagueEntry): ArticleMeta[] {
  const reports = getAllArticles("matches");
  const byCompetition =
    league.type === "league" && league.hubSlug
      ? reports.filter((a) => a.competition === league.hubSlug)
      : [];
  const byTag = reports.filter((a) =>
    (a.tags ?? []).some((t) => league.relatedTags.includes(t))
  );
  const seen = new Set<string>();
  return [...byCompetition, ...byTag]
    .filter((a) => {
      if (seen.has(a.slug)) return false;
      seen.add(a.slug);
      return true;
    })
    .slice(0, 3);
}

export default async function LeaguePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const league = leagueBySlug(slug);
  if (!league) notFound();

  const country = countryBySlug(league.country);
  const news = getLeagueNews(league);
  const reports = getLeagueReports(league);
  const teamsImage = teamsImageFor(league);
  const teamsImageFile = teamsImage.split("/").pop() ?? "";

  // Secondary image: the country's landmark (leagues) or Lord's (tournaments).
  const secondary = country
    ? {
        image: country.landmarkImage,
        name: country.landmarkName,
        credit: country.landmarkCredit,
      }
    : {
        image: "/images/modern/px-31739439.jpg",
        name: "A modern cricket stadium under lights",
        credit: CRICKET_IMAGE_CREDITS["modern/px-31739439.jpg"],
      };

  const heroFile = league.image.split("/").pop() ?? "";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE.url },
          { name: "Leagues", url: `${SITE.url}/leagues/` },
          { name: league.name, url: `${SITE.url}/leagues/${league.slug}/` },
        ])}
      />

      <JsonLd data={sportsOrganizationJsonLd({ name: league.name, url: SITE.url + "/leagues/" + league.slug + "/", description: league.description, foundingDate: league.founded, sameAs: league.officialWebsite, teams: league.teams?.map((t) => ({ name: t.name })) })} />
      <JsonLd data={collectionPageJsonLd(league.name, SITE.url + "/leagues/" + league.slug + "/", league.description, [...news, ...reports].map((a) => ({ name: a.title, url: SITE.url + "/" + a.type + "/" + a.slug + "/" })))} />
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-400">
        <Link href="/" className="hover:text-pitch-700">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/leagues/" className="hover:text-pitch-700">
          Leagues
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink-600">{league.name}</span>
      </nav>

      {/* Hero */}
      <div className="mt-5 overflow-hidden rounded-2xl bg-navy-900 text-white">
        <div className="grid lg:grid-cols-2">
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-pitch-600 px-2.5 py-1 text-xs font-black uppercase tracking-wider">
                {league.format}
              </span>
              <span className="rounded bg-white/15 px-2.5 py-1 text-xs font-black uppercase tracking-wider">
                {league.gender}
              </span>
              <span
                className={`rounded px-2.5 py-1 text-xs font-black uppercase tracking-wider ${
                  league.status === "active"
                    ? "bg-pitch-600"
                    : "bg-amber-600"
                }`}
              >
                {league.status === "active" ? "Active" : "Seasonal"}
              </span>
              {league.type === "tournament" && (
                <span className="rounded bg-white/15 px-2.5 py-1 text-xs font-black uppercase tracking-wider">
                  Tournament
                </span>
              )}
            </div>
            <h1 className="font-display text-3d-dark mt-4 text-3xl tracking-wide sm:text-4xl">
              {league.name}
            </h1>
            <p className="mt-2 text-sm font-semibold text-white/70">
              {country ? `${country.flag} ${country.name}` : "🌍 International"}
              {league.founded ? ` · Since ${league.founded}` : ""}
              {` · ${league.season}`}
            </p>
            <p className="mt-4 leading-relaxed text-white/80">
              {league.description}
            </p>
            {league.hubSlug && (
              <Link
                href={`/${league.hubSlug}/`}
                className="mt-6 inline-block rounded-lg bg-pitch-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-pitch-700"
              >
                Full {league.short} coverage →
              </Link>
            )}
          </div>
          <figure className="relative min-h-64 bg-navy-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={league.image}
              alt={IMAGE_CAPTIONS[heroFile] ?? league.name}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 bg-navy-950/70 px-3 py-1.5 text-[11px] text-white/80">
              {IMAGE_CAPTIONS[heroFile] ?? league.name} · {league.imageCredit}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Key facts */}
      <section aria-label="Key facts" className="mt-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Founded", value: league.founded ? String(league.founded) : "—" },
            { label: "Format", value: league.format },
            { label: "Category", value: league.gender },
            {
              label: league.type === "tournament" ? "Teams" : "Teams",
              value: league.participants
                ? `${league.participants} teams`
                : "Varies by edition",
            },
            { label: "Season", value: league.season },
            {
              label: "Defending champion",
              value: league.defendingChampion
                ? `${league.defendingChampion.team} (${league.defendingChampion.year})`
                : "—",
            },
          ].map((f) => (
            <div
              key={f.label}
              className="rounded-xl border border-line bg-white p-4 shadow-sm"
            >
              <p className="text-[11px] font-black uppercase tracking-wider text-ink-400">
                {f.label}
              </p>
              <p className="mt-1.5 text-sm font-bold leading-snug text-navy-900">
                {f.value}
              </p>
            </div>
          ))}
        </div>
        {league.officialWebsite && (
          <p className="mt-4 text-sm text-ink-600">
            Official website:{" "}
            <a
              href={league.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-pitch-700 underline underline-offset-2 hover:text-navy-900"
            >
              {league.officialWebsite.replace(/^https?:\/\//, "")}
            </a>{" "}
            (opens in a new tab)
          </p>
        )}
      </section>

      {/* Overview + landmark */}
      <section className="mt-12 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <h2 className="border-b-2 border-navy-900 pb-3 text-xl font-black tracking-tight text-navy-900">
            League overview
          </h2>
          <p className="mt-5 leading-relaxed text-ink-600">
            {league.description}
          </p>
          {country && (
            <p className="mt-4 leading-relaxed text-ink-600">
              {country.blurb}{" "}
              <Link
                href={`/leagues/country/${country.slug}/`}
                className="font-bold text-pitch-700 hover:text-navy-900"
              >
                See all {country.name} leagues →
              </Link>
            </p>
          )}
        </div>
        <figure className="lg:col-span-2">
          <div className="overflow-hidden rounded-xl border border-line shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={secondary.image}
              alt={secondary.name}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs leading-relaxed text-ink-400">
            {secondary.name} · {secondary.credit}
          </figcaption>
        </figure>
      </section>

      {/* Teams & squads */}
      <section className="mt-12">
        <h2 className="border-b-2 border-pitch-600 pb-3 text-xl font-black tracking-tight text-navy-900">
          {league.type === "tournament" ? "Teams & squads" : "Teams & uniforms"}
        </h2>
        <figure className="mt-6 overflow-hidden rounded-xl border border-line shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={teamsImage}
            alt={IMAGE_CAPTIONS[teamsImageFile] ?? "Cricket in action"}
            loading="lazy"
            className="aspect-[21/8] w-full object-cover"
          />
          <figcaption className="bg-navy-50 px-4 py-2 text-xs text-ink-600">
            {IMAGE_CAPTIONS[teamsImageFile] ?? "Cricket in action"} ·{" "}
            {CRICKET_IMAGE_CREDITS[teamsImageFile] ?? "Photo: WC Stats Pro"}
          </figcaption>
        </figure>

        {league.teams && !league.teamsAsChips && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {league.teams.map((t) => (
              <div
                key={t.name}
                className="overflow-hidden rounded-xl border border-line bg-white shadow-sm"
              >
                {/* Jersey colours */}
                <div
                  className="h-2.5 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${t.colors[0]} 0%, ${t.colors[0]} 55%, ${t.colors[1]} 55%, ${t.colors[1]} 100%)`,
                  }}
                  aria-hidden="true"
                />
                <div className="p-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block h-4 w-4 rounded-full ring-1 ring-black/10"
                      style={{ backgroundColor: t.colors[0] }}
                      aria-hidden="true"
                    />
                    <span
                      className="inline-block h-4 w-4 rounded-full ring-1 ring-black/10"
                      style={{ backgroundColor: t.colors[1] }}
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                      Jersey colours
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-extrabold leading-snug text-navy-900">
                    {t.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-ink-600">{t.city}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {league.teams && league.teamsAsChips && (
          <div className="mt-6 flex flex-wrap gap-2">
            {league.teams.map((t) => (
              <span
                key={t.name}
                className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-bold text-navy-900 shadow-sm"
              >
                {t.name}
                <span className="ml-1.5 font-medium text-ink-400">
                  · {t.city}
                </span>
              </span>
            ))}
          </div>
        )}

        {league.teamsNote && (
          <p className="mt-6 rounded-xl border border-line bg-navy-50 p-5 text-sm leading-relaxed text-ink-600">
            {league.teamsNote}
          </p>
        )}

        {league.type === "tournament" && (
          <p className="mt-6 rounded-xl border border-line bg-navy-50 p-5 text-sm leading-relaxed text-ink-600">
            Squads are announced by each national board ahead of every
            edition, so no squad list is published here. When a tournament
            squad is confirmed by the ICC or the Asian Cricket Council,
            WC Stats Pro covers it in the news section below.
          </p>
        )}
      </section>

      {/* Latest news */}
      <section className="mt-12">
        <h2 className="border-b-2 border-navy-900 pb-3 text-xl font-black tracking-tight text-navy-900">
          Latest {league.short} news
        </h2>
        {news.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {news.map((a) => (
              <ArticleCard key={a.slug} article={a} href={`/news/${a.slug}/`} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-ink-600">
            No {league.short} stories yet — our first ones are being written.
            In the meantime, browse{" "}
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

      {/* Live data — honest note, never invented numbers */}
      <section className="mt-12 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
        <h2 className="font-black text-navy-900">
          Live scores, fixtures &amp; points table
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-600">
          No verified live data is available on this page right now.
          WC Stats Pro publishes scores, fixtures and points tables only from
          official sources, and only when we can check them — so this
          section appears here as soon as the next {league.short}{" "}
          {league.type === "tournament" ? "edition" : "season"} is
          confirmed and we can verify the details. We never publish
          invented scores, fixtures or tables.
        </p>
        {league.officialWebsite && (
          <>
            <a
              href={league.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-lg bg-pitch-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-pitch-700"
            >
              See live scores on the official {league.short} website →
            </a>
            <p className="mt-2 text-xs text-ink-400">
              Opens the league&rsquo;s official website in a new tab.
              WC Stats Pro is not affiliated with {league.name}.
            </p>
          </>
        )}
        {!league.officialWebsite && league.scoreLinks?.live && (
          <>
            <a
              href={league.scoreLinks.live}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-lg bg-pitch-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-pitch-700"
            >
              See live scores on Cricbuzz →
            </a>
            <p className="mt-2 text-xs text-ink-400">
              Opens the Cricbuzz series page in a new tab. Cricbuzz is an
              independent score provider; WC Stats Pro is not affiliated with
              it.
            </p>
          </>
        )}
        {league.scoreLinks &&
          (league.scoreLinks.fixtures ||
            league.scoreLinks.results ||
            league.scoreLinks.pointsTable) && (
            <div className="mt-5 flex flex-wrap gap-3">
              {league.scoreLinks.fixtures && (
                <a
                  href={league.scoreLinks.fixtures}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-bold text-navy-900 transition hover:border-pitch-600 hover:text-pitch-700"
                >
                  View fixtures ↗
                </a>
              )}
              {league.scoreLinks.results && (
                <a
                  href={league.scoreLinks.results}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-bold text-navy-900 transition hover:border-pitch-600 hover:text-pitch-700"
                >
                  View results ↗
                </a>
              )}
              {league.scoreLinks.pointsTable && (
                <a
                  href={league.scoreLinks.pointsTable}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-bold text-navy-900 transition hover:border-pitch-600 hover:text-pitch-700"
                >
                  View points table ↗
                </a>
              )}
            </div>
          )}
        {league.scoreLinks &&
          (league.scoreLinks.fixtures ||
            league.scoreLinks.results ||
            league.scoreLinks.pointsTable) && (
            <p className="mt-3 text-xs text-ink-400">
              Fixture, result and table links open on the official or
              source website in a new tab — WC Stats Pro does not publish
              live scores itself.
            </p>
          )}
      </section>

      <div className="mt-12 rounded-2xl bg-navy-50 p-6">
        <h2 className="font-black text-navy-900">About this page</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-600">
          Everything on this page is original WC Stats Pro reporting or a
          stable, public fact about the competition. Team lists, formats
          and champions are checked before publication. Photographs are
          freely licensed and captioned honestly — generic action shots are
          never presented as a specific team or player.
        </p>
      </div>
    </div>
  );
}
