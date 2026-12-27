import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage, { articleUrl } from "@/components/ArticlePage";
import { getArticle, listSlugs } from "@/lib/content";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return listSlugs("records").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle("records", slug);
  if (!a) return {};
  const title = a.seoTitle ?? a.title;
  const description = a.seoDescription ?? a.excerpt;
  const url = articleUrl("records", slug);
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: url, "x-default": url } },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      publishedTime: a.date,
      authors: [a.author],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle("records", slug);
  if (!article) notFound();
  return (
    <ArticlePage
      type="records"
      article={article}
      sectionLabel="Records"
      sectionHref="/records/"
    />
  );
}
