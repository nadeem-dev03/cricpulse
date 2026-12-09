"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  COUNTRIES,
  majorCountries,
  otherCountries,
  type CountryEntry,
} from "@/data/countries";

/**
 * Search + filter explorer for /countries/. Static export safe: all data
 * is passed in from the data file; only the filter state lives in the
 * browser. Same pattern as LeaguesExplorer.
 */
function CountryCard({ country }: { country: CountryEntry }) {
  return (
    <Link
      href={`/countries/${country.slug}/`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:border-pitch-600 hover:shadow-md"
    >
      <div className="relative h-32 overflow-hidden bg-navy-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={country.landmarkImage}
          alt={country.landmarkName}
          loading="lazy"
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-lg bg-navy-950/70 px-2 py-1 text-2xl leading-none">
          {country.flag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold leading-snug text-navy-900 group-hover:text-pitch-700">
          {country.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-600">
          {country.summary}
        </p>
        <span className="mt-4 text-sm font-bold text-pitch-700">
          {country.name} cricket →
        </span>
      </div>
    </Link>
  );
}

export default function CountriesExplorer() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");

  const q = query.trim().toLowerCase();
  const matches = (c: CountryEntry) =>
    !q || c.name.toLowerCase().includes(q) || c.board.toLowerCase().includes(q);

  const major = useMemo(
    () => majorCountries().filter(matches),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q]
  );
  const other = useMemo(
    () => otherCountries().filter(matches),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q]
  );

  const hasFilter = q !== "" || group !== "all";

  return (
    <div>
      {/* Search + filters */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <label className="flex-1">
          <span className="sr-only">Search countries</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a country — e.g. India, Pakistan, Ireland…"
            className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400 focus:border-pitch-600 focus:ring-2 focus:ring-pitch-100"
          />
        </label>
        <label>
          <span className="sr-only">Filter by group</span>
          <select
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm font-semibold text-navy-900 outline-none focus:border-pitch-600 sm:w-auto"
          >
            <option value="all">All countries</option>
            <option value="major">Major Cricket Countries</option>
            <option value="other">Other International Countries</option>
          </select>
        </label>
        {hasFilter && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setGroup("all");
            }}
            className="rounded-lg px-3 py-2.5 text-sm font-bold text-pitch-700 hover:bg-pitch-50"
          >
            Clear
          </button>
        )}
      </div>

      {/* Major Cricket Countries */}
      {(group === "all" || group === "major") && (
        <section className="mt-12">
          <div className="flex items-end justify-between border-b-2 border-navy-900 pb-3">
            <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900 sm:text-2xl">
              Major Cricket Countries
            </h2>
            <span className="text-sm font-bold text-ink-400">
              {major.length} countries
            </span>
          </div>
          {major.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {major.map((c) => (
                <CountryCard key={c.slug} country={c} />
              ))}
            </div>
          ) : (
            <p className="mt-6 text-ink-600">
              No major cricket countries match your search.
            </p>
          )}
        </section>
      )}

      {/* Other International Cricket Countries */}
      {(group === "all" || group === "other") && (
        <section className="mt-14">
          <div className="flex items-end justify-between border-b-2 border-pitch-600 pb-3">
            <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900 sm:text-2xl">
              Other International Cricket Countries
            </h2>
            <span className="text-sm font-bold text-ink-400">
              {other.length} countries
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-600">
            ICC Associate Members and the newest Full Members — every one
            with its national team, domestic leagues, grounds and the latest
            verified WC Stats Pro news.
          </p>
          {other.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {other.map((c) => (
                <CountryCard key={c.slug} country={c} />
              ))}
            </div>
          ) : (
            <p className="mt-6 text-ink-600">
              No other countries match your search.
            </p>
          )}
        </section>
      )}

      {major.length === 0 && other.length === 0 && (
        <p className="mt-10 rounded-xl border border-line bg-white p-6 text-center text-ink-600">
          No countries match your search. Try a different name.
        </p>
      )}

      <p className="mt-10 text-center text-sm text-ink-400">
        {COUNTRIES.length} countries · {majorCountries().length} major ·{" "}
        {otherCountries().length} other international
      </p>
    </div>
  );
}
