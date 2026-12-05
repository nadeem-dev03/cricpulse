import Link from "next/link";
import type { ArticleMeta } from "@/lib/content";
import { CoverArt } from "@/components/ArticleCard";

/** Rich player card: photo (or monogram art), role + country badges. */
export function PlayerCard({ player }: { player: ArticleMeta }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-line bg-white shadow-sm transition hover:shadow-lg">
      <Link href={`/players/${player.slug}/`} className="block">
        <CoverArt
          title={player.title}
          competition={player.competition}
          image={player.image}
          imageAlt={player.imageAlt}
          className="aspect-[16/9]"
        />
        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            {player.role && (
              <span className="rounded bg-pitch-600 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-white">
                {player.role}
              </span>
            )}
            {player.country && (
              <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-white">
                {player.country}
              </span>
            )}
          </div>
          <h3 className="mt-2 text-lg font-extrabold leading-snug tracking-tight text-navy-900 group-hover:text-pitch-700">
            {player.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-600">
            {player.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}

/** Rich team card: photo (or monogram art), league/country + home badges. */
export function TeamCard({ team }: { team: ArticleMeta }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-line bg-white shadow-sm transition hover:shadow-lg">
      <Link href={`/teams/${team.slug}/`} className="block">
        <CoverArt
          title={team.title}
          competition={team.competition}
          image={team.image}
          imageAlt={team.imageAlt}
          className="aspect-[16/9]"
        />
        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            {team.league && (
              <span className="rounded bg-pitch-600 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-white">
                {team.league}
              </span>
            )}
            {team.country && (
              <span className="rounded bg-navy-900 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-white">
                {team.country}
              </span>
            )}
            {team.basedIn && (
              <span className="rounded bg-navy-50 px-2 py-0.5 text-[11px] font-bold text-navy-800">
                {team.basedIn}
              </span>
            )}
          </div>
          <h3 className="mt-2 text-lg font-extrabold leading-snug tracking-tight text-navy-900 group-hover:text-pitch-700">
            {team.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-600">
            {team.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}
