import { SITE } from "@/lib/site";
import { LEAGUES } from "@/data/leagues";

/** Google structured data needs full ISO datetime; content dates are date-only. */
export function isoDateTime(d?: string): string | undefined {
  if (!d) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return `${d}T00:00:00+00:00`;
  const t = Date.parse(d);
  return Number.isNaN(t) ? undefined : new Date(t).toISOString();
}

export function alternatesFor(url: string) {
  return { canonical: url, languages: { en: url, "x-default": url } };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    logo: {
      "@type": "ImageObject",
      url: `${SITE.url}/icon-512.png`,
      width: 512,
      height: 512,
    },
    sameAs: ["https://twitter.com/wcstatspro"],
    founder: { "@type": "Person", name: "Muhammad Nadeem" },
    email: "editor@wcstatspro.com",
    contactPoint: { "@type": "ContactPoint", email: "editor@wcstatspro.com", contactType: "editorial", areaServed: "Worldwide", availableLanguage: "en" },
    areaServed: "Worldwide",
    knowsAbout: LEAGUES.map((l) => l.name),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@type": "NewsMediaOrganization", name: SITE.name, url: SITE.url },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE.url}/search/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function newsArticleJsonLd(a: {
  title: string;
  url: string;
  date: string;
  updated?: string;
  excerpt: string;
  author: string;
  image?: string;
  tags?: string[];
  competition?: string;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: a.title,
    description: a.excerpt,
    datePublished: isoDateTime(a.date),
    dateModified: isoDateTime(a.updated ?? a.date),
    author: { "@type": "Organization", name: a.author, url: `${SITE.url}/about/` },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: SITE.name,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/icon-512.png`, width: 512, height: 512 },
    },
    mainEntityOfPage: a.url,
    ...(a.tags && a.tags.length ? { keywords: a.tags.join(", ") } : {}),
    ...(a.competition ?? a.category ? { articleSection: a.competition ?? a.category } : {}),
    isAccessibleForFree: true,
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".article-lead"] },
    ...(a.image ? { image: [a.image] } : {}),
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function itemListJsonLd(items: { name: string; url: string }[], name?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    ...(name ? { name } : {}),
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: it.url })),
  };
}

export function collectionPageJsonLd(name: string, url: string, description: string, items?: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name, url, description, inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
    ...(items && items.length ? { mainEntity: itemListJsonLd(items, name) } : {}),
  };
}

export function sportsOrganizationJsonLd(league: {
  name: string; url: string; description?: string; foundingDate?: string | number;
  sameAs?: string | string[]; teams?: { name: string; url?: string }[];
}) {
  const sameAs = league.sameAs ? (Array.isArray(league.sameAs) ? league.sameAs : [league.sameAs]) : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: league.name,
    url: league.url,
    ...(league.description ? { description: league.description } : {}),
    ...(league.foundingDate ? { foundingDate: String(league.foundingDate) } : {}),
    ...(sameAs && sameAs.length ? { sameAs } : {}),
    sport: "Cricket",
    ...(league.teams && league.teams.length
      ? { member: league.teams.map((t) => ({ "@type": "SportsTeam", name: t.name, ...(t.url ? { url: t.url } : {}), sport: "Cricket" })) }
      : {}),
  };
}

export function personJsonLd(player: {
  name: string; url: string; description?: string; country?: string; role?: string;
  image?: string; date?: string; updated?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: player.url,
    ...(isoDateTime(player.date) ? { datePublished: isoDateTime(player.date) } : {}),
    ...(isoDateTime(player.updated ?? player.date) ? { dateModified: isoDateTime(player.updated ?? player.date) } : {}),
    inLanguage: "en",
    mainEntity: {
      "@type": "Person",
      name: player.name,
      url: player.url,
      ...(player.description ? { description: player.description } : {}),
      ...(player.country ? { nationality: player.country } : {}),
      ...(player.role ? { jobTitle: player.role } : {}),
      ...(player.image ? { image: player.image } : {}),
    },
  };
}

export function sportsTeamJsonLd(team: {
  name: string; url: string; description?: string; country?: string; league?: string; image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SportsTeam",
    name: team.name,
    url: team.url,
    sport: "Cricket",
    ...(team.description ? { description: team.description } : {}),
    ...(team.country ? { location: { "@type": "Country", name: team.country } } : {}),
    ...(team.league ? { memberOf: { "@type": "SportsOrganization", name: team.league } } : {}),
    ...(team.image ? { image: team.image } : {}),
  };
}

/** Renders a JSON-LD script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
