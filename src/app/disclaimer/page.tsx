import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Disclaimer`,
  description: "WC Stats Pro Disclaimer — accuracy, sources and limits of our content.",
  alternates: { canonical: `${SITE.url}/disclaimer/`, languages: { en: `${SITE.url}/disclaimer/`, "x-default": `${SITE.url}/disclaimer/` } },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3d-light text-3xl tracking-wide text-navy-900">Disclaimer</h1>
      <div className="article-body mt-6"><p><em>Last updated: 4 December 2026.</em></p>
<h2>Accuracy</h2>
<p>We work hard to keep every score, statistic, date and fact on this site accurate, and we verify them against official sources before publication. But cricket moves fast and mistakes can happen. If you find an error, please contact us and we will correct it. WC Stats Pro is not liable for decisions made on the basis of information on this site.</p>
<h2>Scores and schedules</h2>
<p>Match results, fixtures and statistics are published from official sources only. We do not publish live scores. Fixtures and squads can change after publication; always check the official source for the latest information.</p>
<h2>Opinions</h2>
<p>Analysis and opinion pieces are the views of their authors, not necessarily the views of WC Stats Pro.</p>
<h2>External links</h2>
<p>Links to other websites are provided for reference. We are not responsible for their content.</p>
<h2>Trademarks</h2>
<p>Team names, competition names (IPL, PSL, BBL, CPL, WPL, ICC) and logos belong to their owners and are used here only to report on the sport.</p></div>
    </div>
  );
}
