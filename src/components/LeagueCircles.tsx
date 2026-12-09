import Link from "next/link";
import { LEAGUES, type LeagueEntry } from "@/data/leagues";

/**
 * Rotating league circles — every league as a coloured circle with its
 * short name, scrolling slowly in a loop under the hero banner.
 * Circle colour = the league's first team's primary jersey colour
 * (fallback brand colour where teams vary by season).
 *
 * Tapping a circle opens the league's official website for live scores
 * (new tab) where one is verified; leagues without a verified official
 * site open their WC Stats Pro league page instead.
 */
const FALLBACK_COLORS: Record<string, string> = {
  "vitality-blast": "#1d4ed8",
  "abu-dhabi-t10": "#dc2626",
  "eut20-belgium": "#0f766e",
};

function circleColor(slug: string, teams?: { colors: [string, string] }[]) {
  if (teams && teams.length > 0) return teams[0].colors[0];
  return FALLBACK_COLORS[slug] ?? "#0A2540";
}

export default function LeagueCircles() {
  const leagues = LEAGUES.filter((l) => l.type === "league");
  const row = [...leagues, ...leagues];

  return (
    <section
      aria-label="Browse leagues"
      className="overflow-hidden border-b border-line bg-white py-5"
    >
      <div className="league-marquee flex w-max items-center gap-4 px-2">
        {row.map((l: LeagueEntry, i: number) => {
          const isDuplicate = i >= leagues.length;
          const className =
            "flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-full p-1 text-center text-[10px] font-black leading-tight text-white shadow-sm transition hover:scale-110";
          const style = {
            backgroundColor: circleColor(l.slug, l.teams),
          };
          const label = l.officialWebsite
            ? `${l.short} — live scores on the official website (opens in a new tab)`
            : `${l.short} — open the ${l.name} page`;
          if (l.officialWebsite) {
            return (
              <a
                key={`${l.slug}-${i}`}
                href={l.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                aria-hidden={isDuplicate}
                tabIndex={isDuplicate ? -1 : undefined}
                className={className}
                style={style}
              >
                {l.short}
              </a>
            );
          }
          return (
            <Link
              key={`${l.slug}-${i}`}
              href={`/leagues/${l.slug}/`}
              aria-label={label}
              aria-hidden={isDuplicate}
              tabIndex={isDuplicate ? -1 : undefined}
              className={className}
              style={style}
            >
              {l.short}
            </Link>
          );
        })}
      </div>
      <p className="mt-3 text-center text-xs text-ink-400">
        Tap a circle for live scores — official sites open in a new tab;
        leagues without an official site open their WC Stats Pro page
      </p>
    </section>
  );
}
