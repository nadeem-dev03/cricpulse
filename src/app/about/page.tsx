import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `About Us`,
  description: "About WC Stats Pro — independent cricket news, written originally and fact-checked.",
  alternates: { canonical: `${SITE.url}/about/`, languages: { en: `${SITE.url}/about/`, "x-default": `${SITE.url}/about/` } },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3d-light text-3xl tracking-wide text-navy-900">About WC Stats Pro</h1>
      <div className="article-body mt-6"><p>WC Stats Pro is an independent cricket news website. We cover the IPL, PSL, ICC events, BBL, CPL, WPL and international cricket with original news, match reports, player profiles, team information, records and educational guides.</p>
<p>We started WC Stats Pro because cricket fans deserve coverage they can trust: no copied articles, no invented scores, no sensational headlines that the story cannot support. Every article on this site is written by our editorial team and checked against official sources before publication.</p>
<h2>What we cover</h2>
<ul>
<li><strong>News</strong> — what is happening in world cricket, reported accurately and in context.</li>
<li><strong>Match reports</strong> — verified results, key moments and player of the match.</li>
<li><strong>Player profiles</strong> — career stories and verified records.</li>
<li><strong>Teams</strong> — squads, history, home grounds and honours.</li>
<li><strong>Records</strong> — the numbers that define the game, with sources.</li>
<li><strong>Guides</strong> — cricket explained clearly, for new fans and old ones.</li>
</ul>
<h2>How we work</h2>
<p>We discover stories through public RSS feeds from major cricket publishers and official announcements from boards and leagues. We never copy articles and never republish content automatically. Every story is written in our own words, from multiple sources, and every statistic is verified. Our full standards are in our <a href="/editorial-policy/">Editorial Policy</a>.</p>
<h2>Owner</h2>
<p>WC Stats Pro is owned and operated by Muhammad Nadeem. He built the website and is responsible for its editorial standards.</p>
<h2>Independence</h2>
<p>WC Stats Pro is independent. We are not affiliated with the ICC, the IPL, the PSL, the BBL, the CPL, the WPL, or any cricket board, team or player. Team names and competition names are used to report on the sport.</p></div>
    </div>
  );
}
