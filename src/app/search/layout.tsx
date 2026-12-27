import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Search Cricket News, Players & Teams",
  description:
    "Search WC Stats Pro for cricket news, match reports, player profiles, teams, records and guides.",
  alternates: { canonical: "https://www.wcstatspro.com/search/", languages: { en: "https://www.wcstatspro.com/search/", "x-default": "https://www.wcstatspro.com/search/" } },
  robots: { index: false, follow: true },
};

export default function SearchLayout({ children }: { children: ReactNode }) {
  return children;
}
