import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeagueCard from "@/components/LeagueCard";
import { breadcrumbJsonLd, JsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { COUNTRIES, countryBySlug, leaguesByCountry } from "@/data/leagues";

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  const c = countryBySlug(country);
  if (!c) return {};
  return {
    title: `Cricket Leagues in ${c.name}`,
    description: `International cricket leagues from ${c.name} — ${c.blurb}`,
    alternates: { canonical: `${SITE.url}/leagues/country/${c.slug}/`, languages: { en: `${SITE.url}/leagues/country/${c.slug}/`, "x-default": `${SITE.url}/leagues/country/${c.slug}/` } },
  };
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  const c = countryBySlug(country);
  if (!c) notFound();
  const leagues = leaguesByCountry(c.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE.url },
          { name: "Leagues", url: `${SITE.url}/leagues/` },
          { name: c.name, url: `${SITE.url}/leagues/country/${c.slug}/` },
        ])}
      />

      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-400">
        <Link href="/" className="hover:text-pitch-700">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <Link href="/leagues/" className="hover:text-pitch-700">
          Leagues
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink-600">{c.name}</span>
      </nav>

      {/* Landmark hero */}
      <figure className="mt-5 overflow-hidden rounded-2xl border border-line shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={c.landmarkImage}
          alt={c.landmarkName}
          className="aspect-[21/9] w-full object-cover"
        />
        <figcaption className="bg-navy-900 px-4 py-2.5 text-xs text-white/80 sm:px-6">
          {c.landmarkName} · {c.landmarkCredit}
        </figcaption>
      </figure>

      <div className="mt-6">
        <h1 className="font-display text-3d-light text-3xl tracking-wide text-navy-900 sm:text-4xl">
          {c.flag} Cricket leagues in {c.name}
        </h1>
        <p className="mt-3 max-w-3xl leading-relaxed text-ink-600">
          {c.blurb}
        </p>
      </div>

      <h2 className="mt-10 border-b-2 border-navy-900 pb-3 text-xl font-black tracking-tight text-navy-900">
        {leagues.length} {leagues.length === 1 ? "league" : "leagues"} from{" "}
        {c.name}
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {leagues.map((l) => (
          <LeagueCard key={l.slug} league={l} />
        ))}
      </div>

      <p className="mt-10 text-sm leading-relaxed text-ink-600">
        Looking for every league in the world?{" "}
        <Link href="/leagues/" className="font-bold text-pitch-700">
          Browse all global cricket leagues →
        </Link>
      </p>
    </div>
  );
}
