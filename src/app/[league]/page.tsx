import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { getAllArticles, getNewsByCompetition } from "@/lib/content";
import { LEAGUES, leagueBySlug, SITE } from "@/lib/site";
import { JsonLd, breadcrumbJsonLd, collectionPageJsonLd, itemListJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return LEAGUES.map((l) => ({ league: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ league: string }>;
}): Promise<Metadata> {
  const { league } = await params;
  const l = leagueBySlug(league);
  if (!l) return {};
  return {
    title: `${l.name} News, Reports & Analysis`,
    description: l.description,
    alternates: { canonical: `${SITE.url}/${l.slug}/`, languages: { en: `${SITE.url}/${l.slug}/`, "x-default": `${SITE.url}/${l.slug}/` } },
  };
}

export default async function LeagueHubPage({
  params,
}: {
  params: Promise<{ league: string }>;
}) {
  const { league } = await params;
  const l = leagueBySlug(league);
  if (!l) notFound();
  const news = getNewsByCompetition(l.slug);
  const guides = getAllArticles("guides").filter((g) =>
    (g.tags ?? []).includes(l.slug)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", url: SITE.url }, { name: l.name, url: SITE.url + "/" + l.slug + "/" }])} />
      <JsonLd data={collectionPageJsonLd(l.name + " News, Reports & Analysis", SITE.url + "/" + l.slug + "/", l.description, [...news.map((a) => ({ name: a.title, url: SITE.url + "/news/" + a.slug + "/" })), ...guides.map((a) => ({ name: a.title, url: SITE.url + "/guides/" + a.slug + "/" }))])} />
      <JsonLd data={itemListJsonLd([...news.map((a) => ({ name: a.title, url: SITE.url + "/news/" + a.slug + "/" })), ...guides.map((a) => ({ name: a.title, url: SITE.url + "/guides/" + a.slug + "/" }))], l.name)} />
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-400">
        <Link href="/" className="hover:text-pitch-700">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink-600">{l.name}</span>
      </nav>

      <div className="mt-5 rounded-2xl bg-navy-900 p-6 text-white sm:p-8">
        <span className="inline-block rounded bg-pitch-600 px-2.5 py-1 text-xs font-black uppercase tracking-wider">
          {l.short}
        </span>
        <h1 className="font-display text-3d-dark mt-4 text-3xl tracking-wide sm:text-4xl">
          {l.name}
        </h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-white/80">
          {l.description}
        </p>
      </div>

      <h2 className="mt-10 border-b-2 border-navy-900 pb-3 text-xl font-black tracking-tight text-navy-900">
        Latest {l.short} news
      </h2>
      {news.length > 0 ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((a) => (
            <ArticleCard key={a.slug} article={a} href={`/news/${a.slug}/`} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-ink-600">
          No {l.short} stories yet — our first ones are being written. In the
          meantime, browse{" "}
          <Link href="/news/" className="font-bold text-pitch-700">
            all cricket news
          </Link>
          .
        </p>
      )}

      {guides.length > 0 && (
        <>
          <h2 className="mt-12 border-b-2 border-pitch-600 pb-3 text-xl font-black tracking-tight text-navy-900">
            {l.short} guides
          </h2>
          <ul className="mt-6 space-y-4">
            {guides.map((g) => (
              <li key={g.slug} className="border-b border-line pb-4">
                <Link href={`/guides/${g.slug}/`} className="group block">
                  <span className="block text-base font-bold leading-snug text-navy-900 group-hover:text-pitch-700">
                    {g.title}
                  </span>
                  <span className="mt-1 block text-sm text-ink-600">
                    {g.excerpt}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-12 rounded-2xl bg-navy-50 p-6">
        <h2 className="font-black text-navy-900">About this hub</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-600">
          Everything on this page is original WC Stats Pro reporting. Match
          results and statistics are verified against official sources before
          publication. We do not publish scores or schedules we cannot verify.
        </p>
      </div>
    </div>
  );
}
