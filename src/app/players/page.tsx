import type { Metadata } from "next";
import { PlayerCard } from "@/components/SectionCards";
import { getAllArticles } from "@/lib/content";
import { SITE } from "@/lib/site";
import { JsonLd, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Cricket Player Profiles`,
  description:
    "Player profiles with career stories and verified records — from international stars to league specialists.",
  alternates: { canonical: `${SITE.url}/players/`, languages: { en: `${SITE.url}/players/`, "x-default": `${SITE.url}/players/` } },
};

export default function PlayersIndexPage() {
  const players = getAllArticles("players");
  const featured = players[0];
  const rest = players.slice(1);
  return (
    <div>
      <JsonLd data={collectionPageJsonLd("Cricket Players", SITE.url + "/players/", "Player profiles with verified stats, roles and career highlights.", players.map((a) => ({ name: a.title, url: SITE.url + "/players/" + a.slug + "/" })))} />
      <JsonLd data={itemListJsonLd(players.map((a) => ({ name: a.title, url: SITE.url + "/players/" + a.slug + "/" })), "Cricket Players")} />
      {/* Section hero */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-pitch-500">
            Player Profiles
          </p>
          <h1 className="font-display text-3d-light mt-3 text-3xl tracking-wide sm:text-4xl">
            The players who define the game
          </h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/80">
            Career stories and verified records — from international stars to
            league specialists. Every statistic is checked against official
            sources and labelled with its date.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {players.length === 0 && (
          <p className="text-ink-600">
            Player profiles are being written — check back soon.
          </p>
        )}

        {/* Featured player */}
        {featured && (
          <div className="mb-8">
            <PlayerCard player={featured} />
          </div>
        )}

        {rest.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <PlayerCard key={p.slug} player={p} />
            ))}
          </div>
        )}

        <p className="mt-10 rounded-xl bg-navy-50 p-5 text-sm leading-relaxed text-ink-600">
          <strong className="text-navy-900">A note on statistics:</strong>{" "}
          career totals for active players change with every match. Each
          profile states the date its figures were verified, and we update
          them regularly. Retired players&apos; totals are final.
        </p>
      </div>
    </div>
  );
}
