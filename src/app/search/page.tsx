"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import SearchBar from "@/components/SearchBar";

interface Item {
  title: string;
  excerpt: string;
  type: string;
  date: string;
  tags: string[];
  href: string;
}

const LABELS: Record<string, string> = {
  news: "News",
  matches: "Match report",
  players: "Player",
  teams: "Team",
  records: "Record",
  guides: "Guide",
};

function Results() {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").toLowerCase().trim();
  const [items, setItems] = useState<Item[] | null>(null);

  useEffect(() => {
    fetch("/search-index.json")
      .then((r) => r.json())
      .then(setItems)
      .catch(() => setItems([]));
  }, []);

  const results = useMemo(() => {
    if (!items) return null;
    if (!q) return items.slice(0, 20);
    const words = q.split(/\s+/);
    return items.filter((i) => {
      const hay = `${i.title} ${i.excerpt} ${i.tags.join(" ")} ${i.type}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [items, q]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
        <h1 className="font-display text-3d-dark text-3xl tracking-wide sm:text-4xl">Search WC Stats Pro</h1>
        <p className="mt-2 text-white/80">Teams, players, match reports, records and guides — everything we have published.</p>
        <div className="mt-5">
          <SearchBar />
        </div>
      </div>

      <p className="mt-8 text-sm font-bold text-ink-400" aria-live="polite">
        {results === null
          ? "Searching…"
          : q
            ? `${results.length} result${results.length === 1 ? "" : "s"} for “${q}”`
            : "Latest on WC Stats Pro"}
      </p>

      <div className="mt-4 grid gap-4">
        {results?.map((i) => (
          <Link key={i.href} href={i.href} className="group rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:border-pitch-600 hover:shadow-md">
            <span className="rounded bg-pitch-50 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-pitch-700">
              {LABELS[i.type] ?? i.type}
            </span>
            <span className="ml-2 text-xs font-semibold text-ink-400">{i.date}</span>
            <h2 className="mt-2 text-lg font-extrabold leading-snug text-navy-900 group-hover:text-pitch-700">{i.title}</h2>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink-600">{i.excerpt}</p>
          </Link>
        ))}
        {results !== null && results.length === 0 && (
          <div className="rounded-2xl border border-line bg-white p-8 text-center">
            <p className="font-extrabold text-navy-900">No results for “{q}” yet</p>
            <p className="mt-1 text-sm text-ink-600">Try a team or player name, or browse the <Link href="/news/" className="font-bold text-pitch-700">latest news</Link>.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <Results />
    </Suspense>
  );
}
