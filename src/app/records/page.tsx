import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { getAllArticles } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Cricket Records — Most Runs, Wickets & Fastest Hundreds | ${SITE.name}`,
  description: "Verified cricket records: most runs, most wickets, fastest hundreds, best bowling figures and more — with sources.",
  alternates: { canonical: `${SITE.url}/records/` },
};

export default function Page() {
  const items = getAllArticles("records");
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3d-light text-3xl tracking-wide text-navy-900">
        Records
      </h1>
      <p className="mt-2 max-w-2xl text-ink-600">Verified cricket records: most runs, most wickets, fastest hundreds, best bowling figures and more — with sources.</p>
      {items.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <ArticleCard key={a.slug} article={a} href={`/records/${a.slug}/`} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-ink-600">
          Pages in this section are being written — check back soon.
        </p>
      )}
    </div>
  );
}
