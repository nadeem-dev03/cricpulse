"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import LeagueCard from "@/components/LeagueCard";
import {
  COUNTRIES,
  LEAGUE_FORMATS,
  allLeaguesOnly,
  allTournaments,
} from "@/data/leagues";

/**
 * Search + filter explorer for /leagues/. Static export safe: all data
 * is passed in as props from the server page; only the filter state
 * lives in the browser.
 */
export default function LeaguesExplorer() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("all");
  const [format, setFormat] = useState("all");

  const leagues = allLeaguesOnly();
  const tournaments = allTournaments();

  const matches = (name: string, hay: string) =>
    hay.toLowerCase().includes(name);

  const filteredLeagues = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leagues.filter((l) => {
      if (country !== "all" && l.country !== country) return false;
      if (format !== "all" && l.format !== format) return false;
      if (!q) return true;
      const countryName =
        COUNTRIES.find((c) => c.slug === l.country)?.name ?? "";
      return (
        matches(q, l.name) ||
        matches(q, l.short) ||
        matches(q, countryName)
      );
    });
  }, [query, country, format, leagues]);

  const filteredTournaments = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tournaments.filter((t) => {
      if (format !== "all" && t.format !== format) return false;
      if (!q) return true;
      return matches(q, t.name) || matches(q, t.short);
    });
  }, [query, format, tournaments]);

  const hasFilter = query.trim() !== "" || country !== "all" || format !== "all";

  return (
    <div>
      {/* Search + filters */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <label className="flex-1">
          <span className="sr-only">Search leagues</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a league — e.g. IPL, PSL, SA20…"
            className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-400 focus:border-pitch-600 focus:ring-2 focus:ring-pitch-100"
          />
        </label>
        <label>
          <span className="sr-only">Filter by country</span>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm font-semibold text-navy-900 outline-none focus:border-pitch-600 sm:w-auto"
          >
            <option value="all">All countries</option>
            {COUNTRIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.flag} {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Filter by format</span>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm font-semibold text-navy-900 outline-none focus:border-pitch-600 sm:w-auto"
          >
            <option value="all">All formats</option>
            {LEAGUE_FORMATS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
        {hasFilter && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCountry("all");
              setFormat("all");
            }}
            className="rounded-lg px-3 py-2.5 text-sm font-bold text-pitch-700 hover:bg-pitch-50"
          >
            Clear
          </button>
        )}
      </div>

      {/* Leagues grouped by country */}
      {COUNTRIES.map((c) => {
        const list = filteredLeagues.filter((l) => l.country === c.slug);
        if (list.length === 0) return null;
        return (
          <section key={c.slug} id={c.slug} className="mt-12">
            <div className="flex items-end justify-between border-b-2 border-navy-900 pb-3">
              <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900 sm:text-2xl">
                {c.flag} {c.name}
              </h2>
              <Link
                href={`/leagues/country/${c.slug}/`}
                className="text-sm font-bold text-pitch-700 hover:text-navy-900"
              >
                {c.name} leagues →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((l) => (
                <LeagueCard key={l.slug} league={l} />
              ))}
            </div>
          </section>
        );
      })}

      {filteredLeagues.length === 0 && (
        <p className="mt-10 rounded-xl border border-line bg-white p-6 text-center text-ink-600">
          No leagues match your search. Try a different name, country or
          format.
        </p>
      )}

      {/* International tournaments */}
      <section className="mt-14">
        <div className="flex items-end justify-between border-b-2 border-pitch-600 pb-3">
          <h2 className="font-display text-3d-light text-xl tracking-wide text-navy-900 sm:text-2xl">
            🌍 International Tournaments
          </h2>
          <span className="text-sm font-bold text-ink-400">
            {filteredTournaments.length} tournaments
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-600">
          The ICC and Asian Cricket Council championships — World Cups, the
          World Test Championship, the Champions Trophy and the Asia Cup.
        </p>
        {filteredTournaments.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTournaments.map((t) => (
              <LeagueCard key={t.slug} league={t} />
            ))}
          </div>
        ) : (
          <p className="mt-6 text-ink-600">
            No tournaments match your search.
          </p>
        )}
      </section>
    </div>
  );
}
