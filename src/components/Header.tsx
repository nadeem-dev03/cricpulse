"use client";

import { useState } from "react";
import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/site";
import SearchBar from "@/components/SearchBar";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top bar */}
      <div className="bg-navy-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6">
          <p className="hidden text-navy-100 sm:block">
            {SITE.tagline}
          </p>
          <p className="text-navy-100 sm:hidden">WC Stats Pro</p>
          <div className="flex items-center gap-4">
            <Link href="/about/" className="hover:text-white">
              About
            </Link>
            <Link href="/contact/" className="hover:text-white">
              Contact
            </Link>
            <Link
              href="/editorial-policy/"
              className="hidden hover:text-white sm:inline"
            >
              Editorial Policy
            </Link>
          </div>
        </div>
      </div>

      {/* Brand + nav */}
      <div className="bg-navy-900 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-icon.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-lg"
            />
            <span className="leading-none">
              <span className="block font-display text-[1.7rem] leading-none tracking-wide">
                <span className="text-3d-dark">WC Stats</span>
                <span className="text-3d-accent"> Pro</span>
              </span>
              <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-100">
                Cricket News &amp; Guides
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            aria-label="Main"
            className="hidden items-center gap-1 text-sm font-semibold lg:flex"
          >
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-md px-2.5 py-2 text-white/90 transition hover:bg-navy-800 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden w-56 shrink-0 xl:block">
            <SearchBar compact />
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/30 text-white lg:hidden"
          >
            <span className="text-xl leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile nav */}
        {open && (
          <nav
            aria-label="Mobile"
            className="border-t border-white/10 bg-navy-900 px-4 pb-4 pt-2 lg:hidden"
          >
            <div className="mb-3">
              <SearchBar compact />
            </div>
            <div className="grid grid-cols-2 gap-1 text-sm font-semibold">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2.5 text-white/90 hover:bg-navy-800 hover:text-white"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>

      {/* League strip — live-score buttons for the 10 famous leagues.
          External official sites open in a new tab; BPL has no official
          site, so it links to its verified Cricbuzz series page. */}
      <div className="overflow-x-auto border-b border-line bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-1 px-4 py-2 sm:px-6">
          <span className="mr-1 whitespace-nowrap text-[11px] font-black uppercase tracking-wider text-ink-400">
            Live scores:
          </span>
          {[
            { href: "https://www.iplt20.com", label: "IPL", external: true },
            { href: "https://psl-t20.com", label: "PSL", external: true },
            { href: "https://www.bigbash.com.au", label: "BBL", external: true },
            { href: "https://www.thehundred.com", label: "The Hundred", external: true },
            { href: "https://www.sa20.co.za", label: "SA20", external: true },
            { href: "https://www.cplt20.com", label: "CPL", external: true },
            { href: "https://www.ilt20.ae", label: "ILT20", external: true },
            { href: "https://www.majorleaguecricket.com", label: "MLC", external: true },
            { href: "https://www.wplt20.com", label: "WPL", external: true },
            { href: "https://www.cricbuzz.com/cricket-series/11328/bangladesh-premier-league-2025-26", label: "BPL", external: true },
          ].map((l) =>
            l.external ? (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                title={`${l.label} live scores on the official website (opens in a new tab)`}
                className="whitespace-nowrap rounded-full border border-line px-3 py-1 text-xs font-bold text-navy-800 transition hover:border-pitch-600 hover:bg-pitch-50 hover:text-pitch-700"
              >
                {l.label} ↗
              </a>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                title="BPL — open the WC Stats Pro league page"
                className="whitespace-nowrap rounded-full border border-line px-3 py-1 text-xs font-bold text-navy-800 transition hover:border-pitch-600 hover:bg-pitch-50 hover:text-pitch-700"
              >
                {l.label}
              </Link>
            )
          )}
          <Link
            href="/news/"
            className="whitespace-nowrap rounded-full border border-line px-3 py-1 text-xs font-bold text-navy-800 transition hover:border-pitch-600 hover:bg-pitch-50 hover:text-pitch-700"
          >
            All News
          </Link>
          <Link
            href="/matches/"
            className="whitespace-nowrap rounded-full border border-line px-3 py-1 text-xs font-bold text-navy-800 transition hover:border-pitch-600 hover:bg-pitch-50 hover:text-pitch-700"
          >
            Match Reports
          </Link>
        </div>
      </div>
    </header>
  );
}
