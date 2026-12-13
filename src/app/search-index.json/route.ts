import { getAllArticles, type ContentType } from "@/lib/content";

export const dynamic = "force-static";

const TYPES: ContentType[] = ["news", "matches", "players", "teams", "records", "guides"];

export function GET() {
  const items = TYPES.flatMap((type) =>
    getAllArticles(type).map((a) => ({
      title: a.title,
      excerpt: a.excerpt,
      type,
      date: a.date,
      tags: a.tags ?? [],
      href: `/${type}/${a.slug}/`,
    }))
  ).sort((x, y) => y.date.localeCompare(x.date));
  return Response.json(items);
}
