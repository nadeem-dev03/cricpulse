import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export type ContentType =
  | "news"
  | "guides"
  | "players"
  | "teams"
  | "records"
  | "matches";

export interface ArticleMeta {
  title: string;
  slug: string;
  date: string; // YYYY-MM-DD
  updated?: string;
  competition?: string; // ipl | psl | icc | bbl | cpl | wpl | international
  type: ContentType;
  excerpt: string;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  // Player/team enrichment (verified facts only, added by fact-checking).
  role?: string;
  country?: string;
  basedIn?: string;
  league?: string;
  author: string;
  featured?: boolean;
  tags?: string[];
  seoTitle?: string;
  seoDescription?: string;
  sources?: string[];
  readingMinutes: number;
}

export interface Article extends ArticleMeta {
  contentHtml: string;
  contentRaw: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content");

function dirFor(type: ContentType) {
  return path.join(CONTENT_DIR, type);
}

export function listSlugs(type: ContentType): string[] {
  const dir = dirFor(type);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function getArticle(type: ContentType, slug: string): Article | null {
  const file = path.join(dirFor(type), `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const contentHtml = remark().use(html).processSync(content).toString();
  return {
    title: data.title as string,
    slug: data.slug ?? slug,
    date: data.date as string,
    updated: data.updated as string | undefined,
    competition: data.competition as string | undefined,
    type,
    excerpt: (data.excerpt as string) ?? "",
    image: data.image as string | undefined,
    imageAlt: data.imageAlt as string | undefined,
    imageCredit: data.imageCredit as string | undefined,
    role: data.role as string | undefined,
    country: data.country as string | undefined,
    basedIn: data.basedIn as string | undefined,
    league: data.league as string | undefined,
    author: (data.author as string) ?? "WC Stats Pro Editorial Team",
    featured: Boolean(data.featured),
    tags: (data.tags as string[] | undefined) ?? [],
    seoTitle: data.seoTitle as string | undefined,
    seoDescription: data.seoDescription as string | undefined,
    sources: (data.sources as string[] | undefined) ?? [],
    readingMinutes: readingMinutes(content),
    contentHtml,
    contentRaw: content,
  };
}

export function getAllArticles(type: ContentType): ArticleMeta[] {
  return listSlugs(type)
    .map((slug) => getArticle(type, slug))
    .filter((a): a is Article => a !== null)
    .map(({ contentHtml: _h, contentRaw: _r, ...meta }) => meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getAllNews(): ArticleMeta[] {
  return getAllArticles("news");
}

export function getNewsByCompetition(competition: string): ArticleMeta[] {
  return getAllNews().filter((a) => a.competition === competition);
}

export function getRelated(
  current: ArticleMeta,
  count = 3
): ArticleMeta[] {
  const types: ContentType[] = ["news", "matches", "players", "teams", "guides", "records"];
  const currentTags = new Set((current.tags ?? []).map((t) => t.toLowerCase()));
  return types
    .flatMap((type) => getAllArticles(type))
    .filter((a) => !(a.type === current.type && a.slug === current.slug))
    .map((a) => {
      const sharedTags = (a.tags ?? []).filter((t) => currentTags.has(t.toLowerCase())).length;
      const sameCompetition = a.competition && current.competition && a.competition === current.competition ? 1 : 0;
      return { a, score: sharedTags * 100 + sameCompetition * 10 };
    })
    .sort((x, y) => y.score - x.score || (x.a.date < y.a.date ? 1 : x.a.date > y.a.date ? -1 : 0))
    .slice(0, count)
    .map(({ a }) => a);
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
