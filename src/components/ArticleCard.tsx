import type { ArticleMeta } from "@/lib/content";
import { formatDate } from "@/lib/content";
import { leagueBySlug } from "@/lib/site";
import Link from "next/link";

/** Cover art: a real, freely licensed photograph when one is set,
 * otherwise the original navy/emerald monogram art (no photos). */
export function CoverArt({
  title,
  competition,
  image,
  imageAlt,
  className = "",
}: {
  title: string;
  competition?: string;
  image?: string;
  imageAlt?: string;
  className?: string;
}) {
  const league = competition ? leagueBySlug(competition) : undefined;
  const label = league ? league.short : "WC Stats Pro";
  // Two-letter monogram from the first word (e.g. "IP" for IPL, "AB" for Abhishek).
  const firstWord = title.replace(/^(The|A|An)\s+/i, "").split(/\s+/)[0] ?? "C";
  const monogram = firstWord.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase() || "C";

  if (image) {
    return (
      <div
        className={`relative overflow-hidden bg-navy-900 ${className}`}
        role="img"
        aria-label={imageAlt ?? title}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={imageAlt ?? title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-950/70 to-transparent" />
        <div className="absolute right-4 top-4 rounded-full bg-pitch-600 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow">
          {label}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-navy-900 ${className}`}
      role="img"
      aria-label={title}
    >
      {/* pitch stripes */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-y-0 left-1/4 w-px bg-white" />
        <div className="absolute inset-y-0 left-2/4 w-px bg-white" />
        <div className="absolute inset-y-0 left-3/4 w-px bg-white" />
      </div>
      {/* emerald pitch band */}
      <div className="absolute bottom-0 h-2 w-full bg-pitch-600" />
      <div className="absolute right-4 top-4 rounded-full bg-pitch-600 px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-white">
        {label}
      </div>
      <span className="relative select-none text-6xl font-black tracking-tight text-white/90 sm:text-7xl">
        {monogram}
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-6 left-5 h-9 w-9 rounded-full bg-[#c0392b] shadow-lg ring-4 ring-white/20"
      />
      {/* stumps */}
      <div className="absolute bottom-6 right-6 flex gap-1.5" aria-hidden="true">
        <span className="h-9 w-1.5 rounded-sm bg-amber-200" />
        <span className="h-9 w-1.5 rounded-sm bg-amber-200" />
        <span className="h-9 w-1.5 rounded-sm bg-amber-200" />
      </div>
    </div>
  );
}

export function CompetitionBadge({ competition }: { competition?: string }) {
  if (!competition) return null;
  const league = leagueBySlug(competition);
  return (
    <span className="inline-block rounded bg-pitch-600 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-white">
      {league ? league.short : competition}
    </span>
  );
}

export default function ArticleCard({
  article,
  href,
  large = false,
}: {
  article: ArticleMeta;
  href: string;
  large?: boolean;
}) {
  return (
    <article className="group overflow-hidden rounded-xl border border-line bg-white shadow-sm transition hover:shadow-lg">
      <Link href={href} className="block">
        <CoverArt
          title={article.title}
          competition={article.competition}
          image={article.image}
          imageAlt={article.imageAlt}
          className={large ? "aspect-[16/8]" : "aspect-[16/9]"}
        />
        <div className="p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <CompetitionBadge competition={article.competition} />
            <time
              dateTime={article.date}
              className="text-xs font-medium text-ink-400"
            >
              {formatDate(article.date)}
            </time>
            <span className="text-xs text-ink-400">
              · {article.readingMinutes} min read
            </span>
          </div>
          <h3
            className={`mt-2 font-extrabold leading-snug tracking-tight text-navy-900 group-hover:text-pitch-700 ${
              large ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
            }`}
          >
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-600">
            {article.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}
