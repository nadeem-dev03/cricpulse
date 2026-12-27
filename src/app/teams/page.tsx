import type { Metadata } from "next";
import { TeamCard } from "@/components/SectionCards";
import { getAllArticles } from "@/lib/content";
import { SITE } from "@/lib/site";
import { JsonLd, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Cricket Teams — Squads, History & Honours`,
  description:
    "Team pages with squads, history, home grounds and honours for international sides and T20 league franchises.",
  alternates: { canonical: `${SITE.url}/teams/`, languages: { en: `${SITE.url}/teams/`, "x-default": `${SITE.url}/teams/` } },
};

export default function TeamsIndexPage() {
  const teams = getAllArticles("teams");
  const internationals = teams.filter(
    (t) => !t.league || t.league === "international"
  );
  const franchises = teams.filter(
    (t) => t.league && t.league !== "international"
  );
  return (
    <div>
      <JsonLd data={collectionPageJsonLd("Cricket Teams", SITE.url + "/teams/", "Team pages with squads, history, home grounds and honours.", teams.map((a) => ({ name: a.title, url: SITE.url + "/teams/" + a.slug + "/" })))} />
      <JsonLd data={itemListJsonLd(teams.map((a) => ({ name: a.title, url: SITE.url + "/teams/" + a.slug + "/" })), "Cricket Teams")} />
      {/* Section hero */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-pitch-500">
            Teams
          </p>
          <h1 className="font-display text-3d-light mt-3 text-3xl tracking-wide sm:text-4xl">
            International sides &amp; league franchises
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/80">
            Squads, history, home grounds and honours — for national teams
            and the T20 franchises fans follow every season.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {teams.length === 0 && (
          <p className="text-ink-600">
            Team pages are being written — check back soon.
          </p>
        )}

        {internationals.length > 0 && (
          <>
            <h2 className="font-display text-3d-light border-b-2 border-navy-900 pb-3 text-xl tracking-wide text-navy-900">
              International teams
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {internationals.map((t) => (
                <TeamCard key={t.slug} team={t} />
              ))}
            </div>
          </>
        )}

        {franchises.length > 0 && (
          <>
            <h2 className="font-display text-3d-light mt-12 border-b-2 border-pitch-600 pb-3 text-xl tracking-wide text-navy-900">
              League franchises
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {franchises.map((t) => (
                <TeamCard key={t.slug} team={t} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
