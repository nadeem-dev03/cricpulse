# WC Stats Pro Content Guide

How to write for WC Stats Pro. Every contributor — human or AI — follows this.

## The rules (non-negotiable)

1. **Original writing only.** Never copy sentences from another site. Read the sources, then write it in your own words.
2. **No invented data.** No score, statistic, date, squad, quote or schedule that you cannot point to a source for. If you cannot verify it, leave it out.
3. **Every article lists its sources** in the `sources` frontmatter field (full URLs). Readers must be able to check our work.
4. **Dates matter.** News articles are dated the day they are published. Match reports carry the match date. Statistics carry an "as of" date in the text.
5. **No live scores.** The site does not publish live scores. Results are published only after a match ends, from an official scorecard.
6. **Images:** only original graphics (the site's built-in cover art) or legally free images with attribution. Never use agency match photos (Getty/AP/EPA) without a licence.
7. **Language:** clear, plain English. Short paragraphs. Headings that say what the section is about. No hype, no clickbait, no sensational claims the story cannot support.

## Frontmatter (every file)

```yaml
---
title: "Article title"
slug: "article-slug"            # lowercase, hyphens, matches filename
date: "2026-12-04"              # YYYY-MM-DD
competition: "ipl"              # ipl | psl | icc | bbl | cpl | wpl | international (optional)
excerpt: "One or two sentences (max ~160 characters)."
image: ""                       # optional; cover art is generated if empty
author: "WC Stats Pro Editorial Team"
featured: false                 # true for at most one article (homepage hero)
tags: ["ipl", "auction"]
seoTitle: ""                    # optional, defaults to title
seoDescription: ""              # optional, defaults to excerpt
sources:
  - "https://www.espncricinfo.com/..."
  - "https://www.icc-cricket.com/..."
---
```

## File locations

- News: `content/news/<slug>.md`
- Match reports: `content/matches/<slug>.md`
- Guides: `content/guides/<slug>.md`
- Player profiles: `content/players/<slug>.md`
- Team pages: `content/teams/<slug>.md`
- Records: `content/records/<slug>.md`

## Lengths

- News: 500–900 words
- Match report: 600–1,000 words
- Guide: 900–1,500 words
- Player profile: 800–1,200 words
- Team page: 800–1,200 words
- Record page: 500–900 words

## RSS workflow (discovery only)

1. Check the feeds (ESPNcricinfo, BBC Sport, Cricbuzz, Wisden, ICC) for new headlines.
2. Pick stories worth covering and verify the facts by opening the source article.
3. Write originally, from multiple sources where possible.
4. Never copy, never auto-publish, never rewrite a single source sentence-by-sentence.

## Fact-checking checklist (before publishing)

- [ ] Every number in the article appears in a listed source
- [ ] Dates, venues and names spelled as the source spells them
- [ ] No quote unless the source quotes it
- [ ] "As of" date stated for any statistic that changes over time
- [ ] Sources listed, links working
- [ ] Nothing in the article is copied from anywhere
