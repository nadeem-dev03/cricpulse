import Link from "next/link";
import { LEAGUES, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 bg-navy-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="w-[280px] max-w-full overflow-hidden rounded-xl bg-[#01233f]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-full.jpg"
              alt="WC Stats Pro News — Cricket News & Guides"
              width={280}
              height={93}
              className="block h-auto w-full"
            />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            {SITE.description}
          </p>
          <p className="mt-4 text-xs text-white/50">
            All content is original and fact-checked. Scores, schedules and
            statistics are published only from official sources.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-pitch-500">
            Leagues
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {LEAGUES.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/${l.slug}/`}
                  className="text-white/80 hover:text-white"
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-pitch-500">
            Sections
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/news/" className="text-white/80 hover:text-white">
                Latest News
              </Link>
            </li>
            <li>
              <Link
                href="/matches/"
                className="text-white/80 hover:text-white"
              >
                Match Reports
              </Link>
            </li>
            <li>
              <Link
                href="/players/"
                className="text-white/80 hover:text-white"
              >
                Player Profiles
              </Link>
            </li>
            <li>
              <Link href="/teams/" className="text-white/80 hover:text-white">
                Teams
              </Link>
            </li>
            <li>
              <Link
                href="/records/"
                className="text-white/80 hover:text-white"
              >
                Records
              </Link>
            </li>
            <li>
              <Link
                href="/guides/"
                className="text-white/80 hover:text-white"
              >
                Cricket Guides
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-pitch-500">
            About
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/about/" className="text-white/80 hover:text-white">
                About WC Stats Pro
              </Link>
            </li>
            <li>
              <Link
                href="/editorial-policy/"
                className="text-white/80 hover:text-white"
              >
                Editorial Policy
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy/"
                className="text-white/80 hover:text-white"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/disclaimer/"
                className="text-white/80 hover:text-white"
              >
                Disclaimer
              </Link>
            </li>
            <li>
              <Link
                href="/contact/"
                className="text-white/80 hover:text-white"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/60 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} WC Stats Pro. All rights reserved.</p>
          <p>
            Independent cricket coverage. Not affiliated with the ICC, IPL,
            PSL, BBL, CPL or WPL.
          </p>
        </div>
      </div>
    </footer>
  );
}
