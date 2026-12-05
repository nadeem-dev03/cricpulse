import Link from "next/link";
import type { LeagueEntry } from "@/data/leagues";
import { countryBySlug } from "@/data/leagues";

/** Card for one league or tournament — image, badges, country, link. */
export default function LeagueCard({ league }: { league: LeagueEntry }) {
  const country = countryBySlug(league.country);
  return (
    <article className="group overflow-hidden rounded-xl border border-line bg-white shadow-sm transition hover:shadow-lg">
      <Link href={`/leagues/${league.slug}/`} className="block">
        <div
          className="relative aspect-[16/9] overflow-hidden bg-navy-900"
          role="img"
          aria-label={league.name}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={league.image}
            alt={league.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-950/70 to-transparent" />
          <div className="absolute left-4 top-4 flex gap-2">
            <span className="rounded-full bg-pitch-600 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow">
              {league.format}
            </span>
            {league.type === "tournament" && (
              <span className="rounded-full bg-navy-900 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow">
                Tournament
              </span>
            )}
          </div>
          <div className="absolute bottom-3 right-4 rounded-full bg-navy-900/80 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-white">
            {league.short}
          </div>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs font-bold text-ink-400">
            {country ? `${country.flag} ${country.name}` : "🌍 International"}
            {" · "}
            {league.gender}
          </p>
          <h3 className="mt-1.5 text-lg font-extrabold leading-snug tracking-tight text-navy-900 group-hover:text-pitch-700">
            {league.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-600">
            {league.season}
            {league.founded ? ` · Since ${league.founded}` : ""}
            {league.participants ? ` · ${league.participants} teams` : ""}
          </p>
        </div>
      </Link>
    </article>
  );
}
