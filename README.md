# WC Stats Pro — International Cricket News

A professional, mobile-friendly cricket news website covering the IPL, PSL,
ICC events, BBL, CPL, WPL and international cricket. Original news, match
reports, player profiles, team pages, records and educational guides.

- **Stack:** Next.js 16 (App Router, static export) + Tailwind CSS 4 +
  Markdown content + Decap CMS 3 (GitHub backend) + Cloudflare Pages (free)
- **No database, no paid API, no paid service.** Launch cost = the domain
  only (~$10–15/year).
- **Live scores:** none at launch, by design. Results are published only
  after matches end, from official sources.
- **Content rules:** original writing only, every fact sourced, no invented
  scores or statistics. See [CONTENT_GUIDE.md](CONTENT_GUIDE.md).

## Project layout

```
cricpulse/
├── src/
│   ├── app/            # Routes: home, /news, /[league] hubs, /matches,
│   │                   # /guides, /players, /teams, /records, static pages,
│   │                   # sitemap.ts, robots.ts
│   ├── components/     # Header, Footer, ArticleCard, ArticlePage
│   └── lib/            # content.ts (Markdown loading), site.ts, seo.tsx
├── content/            # Markdown articles (news, matches, guides,
│                       # players, teams, records)
├── public/
│   ├── admin/          # Decap CMS (index.html + config.yml)
│   └── images/         # Site graphics + CMS uploads
├── workers/
│   └── oauth-proxy/    # Cloudflare Worker for Decap GitHub login
├── CONTENT_GUIDE.md    # Writing + fact-checking rules
└── DEPLOYMENT.md       # Step-by-step launch instructions
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into out/
```

## Publish an article

- **Easy way:** open `https://<site>/admin/`, log in with GitHub, write,
  and publish. Decap commits the Markdown file to the repo; Cloudflare
  Pages rebuilds and deploys automatically.
- **Direct way:** add a Markdown file under `content/<type>/` following
  [CONTENT_GUIDE.md](CONTENT_GUIDE.md), commit, and push to `main`.

## Domain status (9 December 2026)

- `cricpulse.com` is **taken** (registered at GoDaddy).
- **Live domain: `wcstatspro.com`** — bought by the owner 9 Dec 2026 and
  connected on Vercel (apex A → 76.76.21.21, www CNAME →
  cname.vercel-dns.com). `cricpulsenews.com` was the earlier preferred
  domain but was never purchased.
- The site URL is set to `https://www.wcstatspro.com` in
  `src/lib/site.ts` and `public/admin/config.yml`. If the owner picks a
  different domain, change it in those two places and redeploy.

## Accounts for this project (user-confirmed 4 Dec 2026)

- **GitHub repo: `nadeem-dev03/cricpulse`** (NOT Nadeem-dev01).
- **Cloudflare account: nadeemstack15@gmail.com** — deploy Cloudflare Pages
  and the OAuth Worker under this account.
- **Vercel:** also deploys here (user asked 4 Dec 2026) — same repo, Vercel
  account nadeem-dev03 (fazal.b7396@gmail.com), Hobby plan, build
  `npm run build`, output `out`. Both hosts are free; Cloudflare is the
  primary, Vercel the mirror.
- The GitHub OAuth app for Decap CMS is created under the nadeem-dev03
  GitHub account.

## Design notes

- Display font **Anton** (Google Fonts, free OFL) loaded via
  `next/font/google` as `--font-display`; body stays Geist. Headlines use
  the `.text-3d-dark` / `.text-3d-accent` / `.text-3d-light` extrusion
  classes in `src/app/globals.css`, and the hero headline floats gently
  (`.animate-float-3d`, disabled under `prefers-reduced-motion`). Added
  4 Dec 2026 at the owner's request ("3D animation wala font").
- **Logo (owner-supplied artwork, 9 Dec 2026):** after the rebrand to
  WC Stats Pro the owner sent three logo variants and picked the first —
  gold World Cup trophy + globe + red ball + green stats bars with
  "WCStatsPro" in a navy banner (black background). The full lockup is the
  footer logo (`public/images/logo-full.jpg`, black background recoloured
  to the footer navy #01233f so it blends) and the social-share image
  (`public/images/logo-og.jpg`, 1200×630, black background kept). The
  gold-trophy crop is the header mark (`public/images/logo-icon.png`),
  the favicon (`src/app/icon.png` + `src/app/favicon.ico`), the Apple
  touch icon (`src/app/apple-icon.png`) and the Organization JSON-LD logo
  (`public/images/logo.png`). The other two variants (wide swoosh
  wordmarks, no trophy) were NOT used. The old CricPulse logo files were
  replaced the same day; the logo goes live with the next Vercel deploy
  (deploy is blocked — see Domain status).

## Global Cricket Leagues (added 4 Dec 2026)

- **Scope (owner-confirmed): international leagues only** — 21 leagues +
  10 ICC/ACC tournaments from 14 countries. Local/domestic leagues are
  deliberately excluded (no TNPL, Syed Mushtaq Ali, Sheffield Shield,
  County Championship, etc.) — they will only be added one by one when
  there is real news to cover.
- **One data file:** `src/data/leagues.ts` — countries, leagues,
  tournaments, teams with jersey colours, founded year, season window,
  defending champion (only where highly confident), unique 60–120 word
  descriptions. Captains are omitted everywhere (they change too often
  to keep accurate without a live feed).
- **Routes:** `/leagues/` (search + country/format filter, grouped by
  country, separate International Tournaments section), `/leagues/[slug]/`
  (31 pages: hero, key facts, overview + country landmark photo, teams
  with jersey-colour swatches, latest verified news, honest "no verified
  live data" note), `/leagues/country/[country]/` (14 country pages with
  a landmark hero image). All static (`generateStaticParams` +
  `dynamicParams=false`), unique titles/descriptions/canonicals,
  BreadcrumbList JSON-LD (league/country pages) and ItemList JSON-LD
  (hub). All routes are in `src/app/sitemap.ts`. "Leagues" is in the
  main nav (`NAV_LINKS`) after News; the homepage has one compact
  "Global Cricket Leagues" teaser section.
- **Images:** league pages show a licensed cricket photo (hero) + the
  country's landmark photo (overview, with caption) + a second licensed
  cricket photo in the Teams section (honest caption, never presented as
  a specific team or captain). Landmarks (Wikimedia Commons, CC BY /
  CC BY-SA / public domain, verified via the Commons API) live in
  `public/images/landmarks/` and are credited in
  `public/images/IMAGE_CREDITS.md`: Taj Mahal, Faisal Mosque, Sydney
  Opera House, Big Ben, National Parliament House Dhaka, Table Mountain,
  Sigiriya, Pashupatinath Temple, Statue of Liberty, Burj Khalifa,
  Kensington Oval, Sky Tower, Darul Aman Palace, Atomium.
- **No-invented-data rule:** no fixtures, scores, results, points
  tables or statistics are shown anywhere in this section. The live
  scores/fixtures/points-table card says plainly that no verified live
  data is available. Teams are listed only for leagues with stable
  franchises; Abu Dhabi T10 and EUT20 Belgium say so explicitly
  (teams vary by season); tournaments say squads are announced per
  edition. The Vitality Blast lists its 18 counties as name chips
  (no invented kit colours).
- **Official-website links (added 4 Dec 2026, extended same day):**
  the live-scores card on each league/tournament page has a "See live
  scores on the official website" button linking to that competition's
  official site, opening in a new tab (`target="_blank"`,
  `rel="noopener noreferrer"`), with a note that WC Stats Pro is not
  affiliated. Plain outbound links need no permission; no official
  content is copied, framed or embedded. The button appears only where
  the official URL is known (22 of 31 pages: 15 leagues + 7 ICC
  tournaments, including EUT20 `eu-t20.com` and NPL `npl-t20.com`,
  both verified 4 Dec 2026). Leagues without an
  official site show a "See live scores on Cricbuzz" button instead,
  where a verified Cricbuzz series page exists (BPL, LPL, NPL, CSA
  T20 Challenge, Super Smash, Asia Cup, Abu Dhabi T10, Rising Stars,
  Women's Asia Cup, Women's World Cup). See "Live scores" below.
- **Modern photos (added 4 Dec 2026):** all 31 league/tournament hero
  images were swapped from the older Wikimedia set to modern colourful
  Pexels shots (packed night stadiums, players in bright T20 kits) in
  `public/images/modern/`; the Teams-section rotation and the
  tournament secondary image were swapped too. Two leagues keep the
  genuine women's photo `womens-batting.jpg` (WBBL, Women's Asia Cup).
  Hero images are checked per league so no national flag appears on
  the wrong league's page (e.g. PSL uses the MCG crowd, the India-flag
  stadium shot is only on the ODI World Cup page). Credits in
  `public/images/IMAGE_CREDITS.md`.
- **Hero video + league circles (added 4 Dec 2026, circles updated
  same day):** the homepage hero now plays a 10-second real stadium
  crowd clip
  (`public/videos/cricket-hero.mp4`, Sylhet, CC BY-SA 4.0, credited in
  `public/videos/VIDEO_CREDITS.md`) as a muted autoplay loop with a
  "Sound on/off" button (browsers block autoplay with sound). Hero
  content is reduced: headline + 2-line excerpt + meta + CTA, no side
  image. Under the hero — on the homepage and the /leagues/ hub — a
  slow-scrolling row of coloured circles (jersey colours) shows all
  21 leagues. Tapping a circle now opens that league's official score
  page (new tab) where one is verified; leagues without a verified
  official site open their WC Stats Pro league page instead. The caption
  says so plainly. The marquee pauses on hover and stops under
  prefers-reduced-motion.

## Global Cricket Countries (added 4 Dec 2026)

- **Scope:** 21 countries — 10 "Major Cricket Countries" (India,
  Pakistan, Australia, England, South Africa, New Zealand, Sri Lanka,
  Bangladesh, Afghanistan, West Indies) and 11 "Other International
  Cricket Countries" (Ireland, Zimbabwe, Netherlands, Scotland, Nepal,
  USA, Canada, UAE, Oman, Namibia, Papua New Guinea).
- **One data file:** `src/data/countries.ts` — same pattern as
  `leagues.ts`: slug, name, flag, board name + official site URL, ICC
  status + year (Test/ODI status only where highly confident), team
  nicknames (men/women where well-known), unique 60–120 word overview,
  domestic leagues (linked to our `/leagues/<slug>/` pages where they
  exist), tournaments hosted/associated (high-confidence examples
  only), famous grounds (well-known only; Afghanistan notes honestly
  that home matches are played in UAE/India), 4–5 FAQs, landmark
  photo + credit, article tags for related news. Captains and rankings
  are omitted everywhere.
- **Routes:** `/countries/` (search + group filter client component
  `CountriesExplorer.tsx`, two groups, country cards with flag + name
  + short description), `/countries/[slug]/` (21 pages). Each country
  page: H1, concise AEO summary near the top, overview, national team
  (men + women), domestic leagues, tournaments hosted (omitted where
  none — Nepal, Canada, Namibia, Papua New Guinea), famous grounds,
  "Fixtures & results" section with an honest note (no verified live
  data on the page) plus verified official links, related WC Stats Pro
  articles where matches exist (tag match, omitted if none), internal
  links to related leagues/countries, FAQ section + FAQPage JSON-LD,
  BreadcrumbList JSON-LD, unique title/meta/canonical/OG. All static
  (`generateStaticParams` + `dynamicParams=false`) and in
  `src/app/sitemap.ts` (22 routes). "Countries" is in the main nav
  (`NAV_LINKS`) after Leagues; the homepage has one compact "Global
  Cricket Countries" teaser section.
- **Board fixture links (verified 4 Dec 2026, corrected same day
  after final-URL checks):** `boardFixturesUrl` is set only where
  the board's fixtures page lands on a real fixtures page (checked
  with curl `-L`, final URL inspected — a bare 200 is not enough:
  CSA and SLC `/fixtures` bounce to the home page, and Cricket
  Ireland's bounces to an unrelated news article, so those three
  have NO fixture button). 10 countries: India
  (`bcci.tv/matches` — `/fixtures` redirects there), Australia
  (`cricket.com.au/matches` — same redirect), Bangladesh, West
  Indies, Zimbabwe, Scotland, USA, Canada, UAE (all `/fixtures`),
  Namibia (`cricketnamibia.com/fixtures-attach/` — `/fixtures`
  redirects there; page title "Attach - Fixtures"). No fixture
  button for Pakistan, England, New Zealand, Netherlands, Nepal,
  Oman, Papua New Guinea, Afghanistan, South Africa, Sri Lanka or
  Ireland (no verified fixture URL — England/NZ/KNCB/Oman/PNG
  `/fixtures` 404s; PCB, CAN and ACB home pages are bot-blocked for
  curl (403) but confirmed live via search results, so their board
  home links are shown). Afghanistan's board URL stays `cricket.af`
  (Wikipedia-listed official site); the newer `acb.af` portal is also
  curl-blocked (403).
- **Images:** landmark photos reuse `public/images/landmarks/` from
  the leagues section where one exists; 8 new ones were downloaded
  from Wikimedia Commons via the Commons API (CC BY / CC BY-SA / CC0,
  PIL-verified, credited in `public/images/IMAGE_CREDITS.md`):
  Ireland — Cliffs of Moher (Suicasmo, CC BY-SA 4.0); Zimbabwe —
  Victoria Falls (Bernard Gagnon, CC BY-SA 4.0); Netherlands —
  Kinderdijk windmills (John Samuel, CC BY-SA 4.0); Scotland —
  Edinburgh Castle (Peulle, CC BY 4.0); Canada — CN Tower, Toronto
  (Scott Webb, CC0); Oman — Sultan Qaboos Grand Mosque (Mostafameraji,
  CC BY-SA 4.0); Namibia — Dune 45, Sossusvlei (Giles Laurent,
  CC BY-SA 4.0); Papua New Guinea — Mount Wilhelm (Nomadtales,
  CC BY-SA 2.1 au).

## Live Scores / Fixtures / Results / Points Table (added 4 Dec 2026)

- **No live-score service, no API:** WC Stats Pro does not provide
  real-time scores. Every score/fixture/result/table link is an
  outbound link to an official source, opened in a new tab and
  labelled as external. Nothing is claimed as WC Stats Pro's own live
  data anywhere on the site.
- **Data:** `scoreLinks` on each entry in `src/data/leagues.ts`
  (`live`, `fixtures`, `results`, `pointsTable`) — 24 of 31
  competitions. A field exists only where its URL was verified with
  curl (HTTP 200) on 4 Dec 2026; a missing field means no button is
  shown. Official league sites first (IPL, PSL, BBL/WBBL, The
  Hundred, SA20, CPL/WCPL, ILT20, MLC, WPL, ICC tournaments, plus
  EUT20 `eu-t20.com` and NPL `npl-t20.com`, both verified 200),
  else a verified Cricbuzz series page: BPL 2025-26 (11328), LPL
  2026 (12316), NPL 2025 (11190), CSA T20 Challenge 2026 (13180),
  Abu Dhabi T10 2026 (13307), Super Smash 2025-26 (10763), Asia Cup
  2025 (10587), Rising Stars 2026 (13402), Women's Asia Cup 2026
  (12927), Women's World Cup 2025 (10009). ESPNcricinfo is
  curl-blocked, so no ESPNcricinfo links are used.
- **Verified official sub-paths:** IPL fixtures/results/points-table;
  PSL fixtures/results/points-table; The Hundred fixtures/results/
  standings; CPL fixtures/results/points-table; MLC schedule/results/
  standings; ILT20 matches/standings; WPL matches/points-table; BBL
  matches; SA20 fixtures; Men's T20 World Cup matches/standings;
  ODI World Cup standings.
- **Not verified / omitted:** Shpageeza, U19 World Cup, World Test
  Championship (live table), Women's T20 World Cup, Champions Trophy
  and Vitality Blast sub-paths — no verified official or Cricbuzz
  series URL found; their league pages show the honest "no verified
  live data" card and the /scores hub shows "No verified live-score
  link yet". (LPL's 2025 edition was postponed by SLC, but the 2026
  Cricbuzz series 12316 is verified and linked; CSA T20 uses the
  2026 series 13180, not the 2025 one.) BBL/SA20 points tables and
  WPL fixtures have no verified official path, so those buttons are
  omitted.
- **Routes:** `/scores/` hub (editorial intro stating honestly that
  WC Stats Pro does not provide real-time scores; cards for all 31
  competitions with their verified links; ItemList JSON-LD; linked
  from the homepage Leagues teaser, the `/leagues/` hub and every
  country page). "Scores" is in the main nav (`NAV_LINKS`) after
  Countries. Each league page's "Live scores" card keeps its official
  button and adds "View Fixtures", "View Results" and "View Points
  Table" buttons only where verified.
- **Top 12 international teams (added 10 Dec 2026, commit acb49a2):** 10 new team pages — England, New Zealand, Pakistan, South Africa, Sri Lanka, West Indies, Bangladesh, Afghanistan, Zimbabwe, Ireland — each with history, honours, leadership (as of early Dec 2026, verified), home grounds and its own uniform photo from Wikimedia Commons, credited in `public/images/IMAGE_CREDITS.md`. India photo FIXED: it wrongly reused Australia's 2015 celebration photo; now a real India trophy photo (Chubby Chandru, CC BY 2.0). Pakistan photo FIXED twice 10 Dec 2026: first a Gaddafi Stadium panorama, then two players in green training kit at the SCG (2010) — and finally, at the user's request, the whole team lifting the Champions Trophy at The Oval, 2017 (bmnnetwork, CC BY 2.0, via Flickr; 620x400, the largest freely available version).
- **Owner (added 10 Dec 2026):** Muhammad Nadeem is named as the site's owner and founder — About page "Owner" section + `founder` in the Organization JSON-LD. Article bylines stay "WC Stats Pro Editorial Team".
- **Players: 3 per team post-2000 + Imran Khan (added 10 Dec 2026):** 35 new player profiles with verified career facts and real Wikimedia photos, credited in `public/images/IMAGE_CREDITS.md` — Pakistan: Afridi, Younis, Babar, Imran; Australia: Ponting, Warne, Smith; India: Kohli, Dhoni (Sachin already had a real photo); England: Root, Stokes, Anderson; NZ: Williamson, Taylor, Boult; SA: de Villiers, Steyn, Kallis; SL: Sangakkara, Jayawardene, Muralitharan; WI: Lara, Gayle, Bravo; Bangladesh: Shakib, Mushfiqur, Tamim; Afghanistan: Rashid, Nabi, Ibrahim; Zimbabwe: Brendan Taylor, Raza; Ireland: O'Brien, Stirling, Balbirnie. Sean Williams (Zimbabwe) HELD BACK — no freely licensed photo of the cricketer exists anywhere (the only Commons file is the wrong person, an author); his draft stays local until a real photo is found. Babar draft aligned with the team page: Test captain since 5 Jul 2026 (Cricbuzz/A-Sports). Sri Lanka's is a practice shot — the best freely licensed team shot on Commons; swap if a better one appears.
- **3D style on every page (added 10 Dec 2026, commit 5682f0d):** the Anton display-font + extruded text-shadow treatment that was already on page heroes and article h1s now also covers article-body h2/h3 (every article/team/player/guide page's section headings, e.g. Honours, Leadership) and all card titles (ArticleCard, PlayerCard, TeamCard, LeagueCard). Header logo and Related-stories heading were already 3D. Card titles dropped the red hover colour so the 3D navy stays intact; cards still lift with hover:shadow-lg.
- **Header live-score strip (added 4 Dec 2026):** the secondary pill
  row under the main nav now lists the 10 famous leagues (IPL, PSL,
  BBL, The Hundred, SA20, CPL, ILT20, MLC, WPL, BPL) as buttons
  linking to their official score pages (new tab). BPL links to its
  verified Cricbuzz series page (no official BPL site exists). "All
  News" and "Match Reports" pills are kept. Main-nav links unchanged.

- **SEO/AEO/GEO + favicon fix (19 Dec 2026):** favicon.ico rebuilt with a real 48x48 layer (was 16/32 only while declaring 48 — likely why Google showed no favicon); added /icon-48/96/192/512.png with explicit sizes, 180x180 apple-touch-icon, /manifest.webmanifest and /llms.txt; WebSite schema gained SearchAction, Organization/NewsArticle publisher logo + sameAs, article author is now Organization. Thin pages enriched with FAQ sections from their own verified facts: Sachin Tendulkar, Australia, Afghanistan. Google still needs to recrawl before the favicon appears in search results.

- **Duplicate titles + Google News sitemap (19 Dec 2026):** stripped doubled "| WC Stats Pro" from 6 news seoTitles and the leagues/countries index titles; search page got its own title + noindex,follow; About/Contact titles shortened. Added automatic /news-sitemap.xml (news+matches from last 48h, regenerated each deploy, listed in robots.txt). NewsArticle schema now carries the article image; all 186 pages' JSON-LD validated as parseable, no duplicate titles remain (except 404).

## Next.js 16 notes (learned the hard way)

- `output: 'export'` + `cacheComponents` / `partialPrefetching` do **not**
  mix — they must stay off (see `next.config.ts`).
- `sitemap.ts` and `robots.ts` need `export const dynamic = 'force-static'`
  with static export.
- Dynamic routes need `generateStaticParams()` and
  `export const dynamicParams = false`; an empty `generateStaticParams`
  fails the build, so every content folder needs at least one file.
- Tailwind v4 CSS goes through the `@tailwindcss/turbopack` loader rule in
  `next.config.ts` (scaffold default — do not remove it).

- **Header logo one line (20 Dec 2026):** logo no longer wraps into the nav on laptop widths — "WC Stats Pro" is nowrap/shrink-0 at 1.45rem, stacked "Cricket News & Guides" tagline removed from brand block (tagline remains in top bar), nav nowrap.
- **Navbar cleaned (20 Dec 2026):** removed IPL/PSL/ICC/BBL/CPL/WPL/International/Guides/Records from main nav (pages still live, linked via Leagues/footer); nav now News, Leagues, Countries, Scores, Teams, Players + Search.

- **Daily news (24 Dec 2026):** Graeme Smith blacklist call on IPL–PSL
  contract row (news, featured) + banner SVG; match reports: Strikers
  beat Thunder by 4 wickets (BBL, 23 Dec), India beat Sri Lanka by 5
  wickets in 1st T20I Rajkot (22 Dec, catch-up), New Zealand Women
  3-0 ODI sweep over Bangladesh (23 Dec), Pakistan Women historic
  first ODI series win in West Indies, 2-1 (20 Dec, catch-up).
- **Daily news (25 Dec 2026):** Australia four changes for Boxing Day Test
  vs New Zealand — Murphy & Weatherald recalled, Cummins & Hazlewood
  return (news, featured) + banner SVG; match reports: India beat Sri
  Lanka by 30 runs in 2nd T20I Cuttack, series sealed 2-0 (24 Dec);
  Melbourne Renegades beat Hobart Hurricanes by 6 wickets (DLS) in BBL
  at Junction Oval (24 Dec).
- **Daily news (26 Dec 2026):** Kyle Jamieson 100 Test wickets in 25
  matches, equalling Sir Richard Hadlee's New Zealand record, on a
  rain-hit Boxing Day at the MCG (Australia 81/3 at tea) (news,
  featured) + banner SVG. No completed match since the previous run
  (Christmas Day), so no new match report / scores card.

- **SEO/AEO/GEO upgrade (27 Dec 2026):** SportsOrganization schema on all
  league pages (teams as members), ProfilePage/Person on player pages,
  SportsTeam on team + country pages, CollectionPage + ItemList on all
  index/hub pages, NewsArticle keywords/section/speakable, Organization
  knowsAbout + contactPoint + areaServed Worldwide, hreflang en/x-default
  sitewide, robots.txt explicit AI-crawler allow (GPTBot, ClaudeBot,
  PerplexityBot, Google-Extended), llms.txt expanded to all 31 leagues/
  tournaments + 21 countries, cross-type related stories (tag-scored
  news/match/player/team/guide/record) + Explore hub links on articles.
  Sitemaps resubmitted in GSC + Bing.
- **Daily news (28 Dec 2026):** India 259/6 beat Sri Lanka 242 by 17
  runs in 3rd T20I Pune (27 Dec), record 39 sixes, 3-0 sweep (news,
  featured) + banner SVG; match reports: India vs Sri Lanka 3rd T20I
  Pune; Sydney Thunder 176/7 beat Melbourne Renegades 141 by 35 runs
  in BBL (27 Dec, Bancroft retired out).
- **Daily news (29 Dec 2026):** Tom Blundell 112, first New Zealander
  with three Test centuries in Australia, NZ 374 lead Australia 228
  by 146 in Boxing Day Test at MCG (news, featured) + banner SVG;
  match report: Brisbane Heat 198/8 beat Adelaide Strikers 195/6 by
  3 runs in BBL at Gabba (28 Dec, Jacobs 58, Chapman 79*).
- **Daily news (30 Dec 2026):** Nathan Smith 6-77 bowled Australia out
  for 346 on day five of Boxing Day Test at MCG, NZ chasing 201 (27/1
  at tea) to seal first series win in Australia in 41 years (news,
  featured) + banner SVG; match report: Melbourne Stars 204/4 beat
  Hobart Hurricanes 142 by 62 runs in BBL at Bellerive Oval (29 Dec,
  Spoors 38* and 3-19, Stars top of ladder).
- **Daily news (31 Dec 2026):** New Zealand Cricket dismisses viral
  MCG ball-tampering claims over Devon Conway / Nathan Smith clip —
  "just a low five", no object exchanged; NZ 1-0 up, Sydney decider
  from 4 Jan (news, featured) + banner SVG; match report: Sydney
  Thunder 195/7 beat Perth Scorchers 112 by 83 runs in BBL at Perth
  Stadium (30 Dec, Gilkes 99 off 60, Ferguson 3-16, Andrews 3-28 —
  Scorchers' heaviest BBL defeat by runs) + player-card SVG.
- **Daily news (1 Jan 2027):** Ben Stokes 59 and 3-28, Haris Rauf
  4-17 as Adelaide Strikers 167/5 beat Melbourne Stars 103 by 64
  runs at Adelaide Oval on New Year's Eve (31 Dec) to go top of
  the BBL table (news, featured) + player-card SVG; match report:
  Adelaide Strikers vs Melbourne Stars, same result, for the
  scores-page result card.
- **Daily news (2 Jan 2027):** Saim Ayub 264* off 141 balls (18x4,
  20x6) for Kingsmen Academy vs Ghani Glass in Karachi (1 Jan) —
  highest List A score by a Pakistani, level with Rohit Sharma
  joint-3rd all-time; team 537/4, Pakistan's highest 50-over total,
  won by 335 runs (news, featured) + player-card SVG; match
  reports: Sydney Sixers 164/5 beat Melbourne Renegades 163/9 by
  1 run at MCG (Jordan 3-26, last-ball yorker) and Brisbane Heat
  159/2 beat Hobart Hurricanes 155/7 by 8 wickets at Gabba
  (Weibgen 76*, Heat top, Chaudhary knee injury), both 1 Jan BBL,
  each with player-card SVG, for scores-page result cards.
