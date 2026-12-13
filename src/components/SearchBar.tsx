"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (q.trim()) router.push(`/search/?q=${encodeURIComponent(q.trim())}`);
      }}
      className={
        compact
          ? "flex w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 focus-within:border-pitch-400 focus-within:bg-white/15"
          : "flex w-full max-w-xl items-center gap-2 rounded-full border-2 border-pitch-500 bg-white px-4 py-2.5 shadow-lg focus-within:ring-4 focus-within:ring-pitch-500/30"
      }
    >
      <svg aria-hidden viewBox="0 0 24 24" className={compact ? "h-4 w-4 shrink-0 text-white/80" : "h-5 w-5 shrink-0 text-pitch-600"} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search teams, players, news…"
        aria-label="Search WC Stats Pro"
        className={
          compact
            ? "w-full bg-transparent text-sm font-semibold text-white placeholder:text-white/60 focus:outline-none"
            : "w-full bg-transparent text-base font-semibold text-navy-900 placeholder:text-ink-400 focus:outline-none"
        }
      />
      {!compact && (
        <button type="submit" className="shrink-0 rounded-full bg-pitch-600 px-4 py-1.5 text-sm font-black text-white transition hover:bg-pitch-700">
          Search
        </button>
      )}
    </form>
  );
}
