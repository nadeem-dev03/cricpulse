import { getAllArticles } from "@/lib/content";
import { SITE } from "@/lib/site";

// Google News sitemap: only articles from the last 48 hours, regenerated on
// every deploy (the daily news publish triggers a fresh build).
export const dynamic = "force-static";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function GET() {
  const cutoff = Date.now() - 48 * 60 * 60 * 1000;
  const items = [...getAllArticles("news"), ...getAllArticles("matches")]
    .filter((a) => new Date(`${a.date}T23:59:59Z`).getTime() >= cutoff)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 1000);
  const urls = items
    .map(
      (a) => `  <url>
    <loc>${SITE.url}/${a.type}/${a.slug}/</loc>
    <news:news>
      <news:publication>
        <news:name>${esc(SITE.name)}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${a.date}</news:publication_date>
      <news:title>${esc(a.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  });
}
