import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Editorial Policy`,
  description: "WC Stats Pro Editorial Policy — how we report, verify and correct.",
  alternates: { canonical: `${SITE.url}/editorial-policy/`, languages: { en: `${SITE.url}/editorial-policy/`, "x-default": `${SITE.url}/editorial-policy/` } },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3d-light text-3xl tracking-wide text-navy-900">Editorial Policy</h1>
      <div className="article-body mt-6"><p><em>Last updated: 4 December 2026.</em></p>
<h2>Originality</h2>
<p>Every article on WC Stats Pro is written originally by our editorial team. We discover stories through public RSS feeds and official announcements, but we never copy articles, never republish content automatically, and never present another publisher's work as our own.</p>
<h2>Verification</h2>
<p>No score, statistic, schedule or news claim is published without a source we trust — an official board or league announcement, an official scorecard, or a reputable cricket publication. Where two sources disagree, we say so or we wait until the fact is confirmed. We never invent statistics, scores or quotes.</p>
<h2>Sources</h2>
<p>Articles list their sources at the bottom of the page so readers can check our work.</p>
<h2>Corrections</h2>
<p>When we get something wrong, we correct it promptly and note the correction on the article. Readers can report errors via the <a href="/contact/">Contact page</a>.</p>
<h2>Independence and advertising</h2>
<p>WC Stats Pro is independent and not affiliated with any board, league, team or player. We do not accept payment for coverage. If the site ever carries advertising, it will be clearly labelled as advertising and will not influence what we write.</p>
<h2>Images</h2>
<p>We use only images we created ourselves or that are legally free to use, with attribution where required. We do not use copyrighted match photography without a licence.</p></div>
    </div>
  );
}
