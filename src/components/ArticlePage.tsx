import Link from "next/link";
import type { Article, ArticleMeta, ContentType } from "@/lib/content";
import { formatDate, getRelated } from "@/lib/content";
import { CoverArt, CompetitionBadge } from "@/components/ArticleCard";
import ArticleCard from "@/components/ArticleCard";
import { JsonLd, breadcrumbJsonLd, newsArticleJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

export function articleUrl(type: ContentType, slug: string) {
  return `${SITE.url}/${type}/${slug}/`;
}

export function articleHref(type: ContentType, slug: string) {
  return `/${type}/${slug}/`;
}

export default function ArticlePage({
  type,
  article,
  sectionLabel,
  sectionHref,
}: {
  type: ContentType;
  article: Article;
  sectionLabel: string;
  sectionHref: string;
}) {
  const related = getRelated(article, 3);
  const url = articleUrl(type, article.slug);
  const crumbs = [
    { name: "Home", url: SITE.url },
    { name: sectionLabel, url: `${SITE.url}${sectionHref}` },
    { name: article.title, url },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <JsonLd data={newsArticleJsonLd({
        title: article.title,
        url,
        date: article.date,
        updated: article.updated,
        excerpt: article.excerpt,
        author: article.author,
        image: article.image ? `${SITE.url}${article.image}` : undefined,
      })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs font-semibold text-ink-400">
        <Link href="/" className="hover:text-pitch-700">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <Link href={sectionHref} className="hover:text-pitch-700">
          {sectionLabel}
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink-600">{article.title}</span>
      </nav>

      <div className="mt-5 flex items-center gap-2">
        <CompetitionBadge competition={article.competition} />
        <span className="rounded bg-navy-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-navy-800">
          {sectionLabel}
        </span>
      </div>

      <h1 className="font-display text-3d-light mt-4 text-3xl leading-[1.1] tracking-wide text-navy-900 sm:text-4xl">
        {article.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-600">
        {article.excerpt}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line py-3 text-sm text-ink-600">
        <span>
          By <strong className="text-navy-900">{article.author}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        {article.updated && (
          <>
            <span aria-hidden="true">·</span>
            <span>Updated {formatDate(article.updated)}</span>
          </>
        )}
        <span aria-hidden="true">·</span>
        <span>{article.readingMinutes} min read</span>
      </div>

      <div className="mt-6">
        <CoverArt
          title={article.title}
          competition={article.competition}
          image={article.image}
          imageAlt={article.imageAlt}
          className="aspect-[16/8] rounded-2xl"
        />
        {article.imageCredit && (
          <p className="mt-2 text-xs text-ink-400">
            Photo: {article.imageCredit}
          </p>
        )}
      </div>

      <div
        className="article-body mt-8"
        dangerouslySetInnerHTML={{ __html: article.contentHtml }}
      />

      {/* Sources — every fact traceable */}
      {article.sources && article.sources.length > 0 && (
        <section className="mt-10 rounded-xl bg-navy-50 p-5">
          <h2 className="text-sm font-black uppercase tracking-wider text-navy-900">
            Sources
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {article.sources.map((s) => (
              <li key={s}>
                <a
                  href={s}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-medium text-pitch-700 hover:text-navy-900"
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-ink-600">
            Figures and results on this page were verified against the sources
            above. If you spot an error, please tell us via the Contact page
            and we will correct it.
          </p>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-3d-light border-b-2 border-navy-900 pb-3 text-xl tracking-wide text-navy-900">
            Related stories
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r: ArticleMeta) => (
              <ArticleCard
                key={r.slug}
                article={r}
                href={`/news/${r.slug}/`}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
