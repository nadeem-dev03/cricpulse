import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact Us`,
  description: "Contact the WC Stats Pro editorial team — corrections, tips, feedback and partnerships.",
  alternates: { canonical: `${SITE.url}/contact/`, languages: { en: `${SITE.url}/contact/`, "x-default": `${SITE.url}/contact/` } },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3d-light text-3xl tracking-wide text-navy-900">Contact WC Stats Pro</h1>
      <div className="article-body mt-6"><p>We welcome corrections, story tips, feedback and partnership enquiries. If you spot an error in any article — a wrong score, a wrong date, a wrong statistic — please tell us and we will check it and correct it.</p>
<h2>Email</h2>
<p>Editorial team: <strong>editor@wcstatspro.com</strong></p>
<h2>Corrections</h2>
<p>When you report an error, please include the article link and what is wrong. We aim to verify and correct genuine errors promptly, and we note corrections on the article itself.</p>
<h2>Story tips</h2>
<p>If you have a story tip, send it with a link to the source (an official announcement, a scorecard or a reputable publication). We only publish what we can verify.</p>
<h2>Guest contributions</h2>
<p>We do not publish paid guest posts or sponsored articles disguised as news. Genuine expert contributions are considered on merit — email us with your idea and your background.</p></div>
    </div>
  );
}
