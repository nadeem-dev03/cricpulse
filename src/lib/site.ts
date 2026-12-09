export const SITE = {
  name: "WC Stats Pro",
  tagline: "Cricket news, reports and guides — accurate, original, always.",
  // Live domain (bought by the owner 9 Dec 2026, connected on Vercel;
  // was cricpulsenews.com before, which was never purchased).
  url: "https://www.wcstatspro.com",
  description:
    "WC Stats Pro covers IPL, PSL, ICC events, BBL, CPL, WPL and international cricket with original news, match reports, player profiles, team information, records and educational guides.",
  author: "WC Stats Pro Editorial Team",
  twitter: "@wcstatspro",
  email: "editor@wcstatspro.com",
} as const;

export type LeagueSlug =
  | "ipl"
  | "psl"
  | "icc"
  | "bbl"
  | "cpl"
  | "wpl"
  | "international";

export const LEAGUES: {
  slug: LeagueSlug;
  name: string;
  short: string;
  description: string;
  color: string;
}[] = [
  {
    slug: "ipl",
    name: "Indian Premier League",
    short: "IPL",
    description:
      "News, match reports, points-table explainers and player stories from the Indian Premier League.",
    color: "#0a2540",
  },
  {
    slug: "psl",
    name: "Pakistan Super League",
    short: "PSL",
    description:
      "News, match reports and analysis from the Pakistan Super League.",
    color: "#047857",
  },
  {
    slug: "icc",
    name: "ICC Events",
    short: "ICC",
    description:
      "World Cups, the World Test Championship, Champions Trophy and all ICC tournaments.",
    color: "#1d4f82",
  },
  {
    slug: "bbl",
    name: "Big Bash League",
    short: "BBL",
    description:
      "News and reports from Australia's Big Bash League — men's and women's.",
    color: "#065f46",
  },
  {
    slug: "cpl",
    name: "Caribbean Premier League",
    short: "CPL",
    description:
      "News, match reports and player stories from the Caribbean Premier League.",
    color: "#16406b",
  },
  {
    slug: "wpl",
    name: "Women's Premier League",
    short: "WPL",
    description:
      "News and analysis from the Women's Premier League and women's international cricket.",
    color: "#059669",
  },
  {
    slug: "international",
    name: "International Cricket",
    short: "International",
    description:
      "Test, ODI and T20I series, bilateral tours and world cricket beyond the leagues.",
    color: "#0a2540",
  },
];

export const NAV_LINKS = [
  { href: "/news/", label: "News" },
  { href: "/leagues/", label: "Leagues" },
  { href: "/countries/", label: "Countries" },
  { href: "/scores/", label: "Scores" },
  { href: "/ipl/", label: "IPL" },
  { href: "/psl/", label: "PSL" },
  { href: "/icc/", label: "ICC" },
  { href: "/bbl/", label: "BBL" },
  { href: "/cpl/", label: "CPL" },
  { href: "/wpl/", label: "WPL" },
  { href: "/international/", label: "International" },
  { href: "/guides/", label: "Guides" },
  { href: "/records/", label: "Records" },
  { href: "/players/", label: "Players" },
  { href: "/teams/", label: "Teams" },
] as const;

export function leagueBySlug(slug: string) {
  return LEAGUES.find((l) => l.slug === slug);
}
