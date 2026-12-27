import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy`,
  description: "WC Stats Pro Privacy Policy — what data we collect and how we use it.",
  alternates: { canonical: `${SITE.url}/privacy-policy/`, languages: { en: `${SITE.url}/privacy-policy/`, "x-default": `${SITE.url}/privacy-policy/` } },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3d-light text-3xl tracking-wide text-navy-900">Privacy Policy</h1>
      <div className="article-body mt-6"><p><em>Last updated: 4 December 2026.</em></p>
<p>WC Stats Pro respects your privacy. This page explains what data this website collects and how it is used.</p>
<h2>Data we collect</h2>
<ul>
<li><strong>Analytics:</strong> we use privacy-friendly analytics (Cloudflare Web Analytics) to understand which pages are visited. This does not use cookies and does not identify individual visitors.</li>
<li><strong>Contact emails:</strong> if you email us, we keep your message only to reply and to act on it. We do not sell or share your email address.</li>
<li><strong>Cookies:</strong> this site does not set tracking cookies. The content management admin (used only by our editors) uses standard login cookies for authentication.</li>
</ul>
<h2>Advertising</h2>
<p>This site may in future show ads through Google AdSense. Google may use cookies to show ads based on your visits to this and other sites. You can opt out of personalised advertising in your Google Ads Settings. We do not control Google's advertising cookies.</p>
<h2>Third-party links</h2>
<p>Our articles link to external sources (for example, official cricket boards and scorecard providers). Those sites have their own privacy policies.</p>
<h2>Changes</h2>
<p>If this policy changes, the updated version will be published on this page with a new date.</p>
<h2>Contact</h2>
<p>Questions about this policy: editor@wcstatspro.com.</p></div>
    </div>
  );
}
