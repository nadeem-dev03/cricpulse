/**
 * Global Cricket Leagues — the single source of truth for /leagues/.
 *
 * FACTS ONLY. Every team, founding year, season window and champion in
 * this file is a stable, public fact. Anything we cannot verify is left
 * out on purpose — no invented fixtures, scores, squads, points tables
 * or statistics anywhere on the site. Captains are omitted entirely:
 * they change too often to keep accurate without a live data feed.
 *
 * IMAGES: every photo is freely licensed. Cricket action/stadium photos
 * come from public/images/ (credits in IMAGE_CREDITS.md). Landmark
 * photos come from Wikimedia Commons (CC BY / CC BY-SA / public domain)
 * and live in public/images/landmarks/ — also credited there.
 */

export type LeagueFormat =
  | "T20"
  | "T10"
  | "100-ball"
  | "ODI"
  | "Test"
  | "Multi-format";

export type LeagueType = "league" | "tournament";

export interface LeagueTeam {
  name: string;
  city: string;
  /** Two jersey colours [primary, secondary] — the team's well-known colours. */
  colors: [string, string];
}

export interface LeagueEntry {
  slug: string;
  name: string;
  short: string;
  /** Country slug — "international" for ICC/ACC tournaments. */
  country: string;
  type: LeagueType;
  format: LeagueFormat;
  gender: "Men" | "Women" | "Men & Women";
  status: "active" | "seasonal";
  founded?: number;
  /** Season window, e.g. "March–May", or cadence for tournaments. */
  season: string;
  /** Number of teams (leagues) or participating teams (tournaments). */
  participants?: number;
  /** Stable, well-known teams with jersey colours. Omitted when teams
   * vary by season — see teamsNote in that case. */
  teams?: LeagueTeam[];
  /** Shown instead of a team list when teams vary by season. */
  teamsNote?: string;
  /** When true, render teams as plain name chips (no jersey colours),
   * e.g. the 18 Vitality Blast counties whose kits we do not list. */
  teamsAsChips?: boolean;
  /** Only when we are highly confident (team + year). */
  defendingChampion?: { team: string; year: string };
  /** Unique factual overview, 60–120 words. */
  description: string;
  /** Cricket action/stadium photo from public/images/. */
  image: string;
  imageCredit: string;
  /** Only when we are confident of the URL. */
  officialWebsite?: string;
  /** Verified external links for scores/fixtures/results/tables.
   * Each URL was curl-checked (HTTP 200) before inclusion; a missing
   * field means no verified URL exists, and no button is shown. */
  scoreLinks?: {
    /** Live-scores page (official site first, else Cricbuzz/ESPNcricinfo). */
    live?: string;
    fixtures?: string;
    results?: string;
    pointsTable?: string;
  };
  /** Existing news hub slug for cross-linking (ipl, psl, bbl, cpl, wpl, icc). */
  hubSlug?: string;
  /** Article tags used to find related WC Stats Pro news. */
  relatedTags: string[];
}

export interface Country {
  slug: string;
  name: string;
  flag: string;
  blurb: string;
  landmarkName: string;
  landmarkImage: string;
  landmarkCredit: string;
}

/** Short credit line for each licensed cricket photo we reuse. */
export const CRICKET_IMAGE_CREDITS: Record<string, string> = {
  "stadium-night.jpg": "Photo: Pexels",
  "stadium-day.jpg": "Photo: Dimpal2026, Wikimedia Commons (CC0)",
  "crowd.jpg": "Photo: Vijay Chennupati, Wikimedia Commons (CC BY 2.0)",
  "womens-batting.jpg":
    "Photo: University of Sydney Archives, Wikimedia Commons (CC BY 4.0)",
  "lords.jpg": "Photo: Jguk, Wikimedia Commons (CC BY-SA 3.0)",
  "bowling-action.jpg": "Photo: Joe Mabel, Wikimedia Commons (CC BY-SA 3.0)",
  "batting-action.jpg":
    "Photo: Acabashi, Wikimedia Commons (CC BY-SA 4.0)",
  "trophy-celebration.jpg":
    "Photo: Storm Machine, Wikimedia Commons (CC BY-SA 4.0)",
  "pitch.jpg": "Photo: BatAndBall, Wikimedia Commons (CC BY-SA 2.0)",
  "fielding-catch.jpg":
    "Photo: Anthony O'Neil, Wikimedia Commons (CC BY-SA 2.0)",
  "wicketkeeper.jpg": "Photo: GWO, Wikimedia Commons (CC BY-SA 3.0)",
  "test-match.jpg": "Photo: Powru, Wikimedia Commons (CC BY-SA 2.0)",
  "modern/px-36230651.jpg": "Photo: Pexels",
  "modern/px-36741131.jpg": "Photo: Pexels",
  "modern/px-36950379.jpg": "Photo: Pexels",
  "modern/px-29949985.jpg": "Photo: Pexels",
  "modern/px-31739439.jpg": "Photo: Pexels",
  "modern/px-37641499.jpg": "Photo: Pexels",
  "modern/px-13509971.jpg": "Photo: Pexels",
  "modern/px-13509805.jpg": "Photo: Pexels",
  "modern/px-13509631.jpg": "Photo: Pexels",
  "modern/px-30387504.jpg": "Photo: Pexels",
  "modern/px-30387498.jpg": "Photo: Pexels",
  "modern/px-30387500.jpg": "Photo: Pexels",
  "modern/px-30671896.jpg": "Photo: Pexels",
  "modern/px-30671898.jpg": "Photo: Pexels",
  "modern/px-27594195.jpg": "Photo: Pexels",
  "modern/px-29463867.jpg": "Photo: Pexels",
  "modern/px-37169804.jpg": "Photo: Pexels",
  "modern/px-21415109.jpg": "Photo: Pexels",
  "modern/px-28758998.jpg": "Photo: Pexels",
  "modern/px-28759014.jpg": "Photo: Pexels",
  "modern/px-30229973.jpg": "Photo: Pexels",
  "modern/px-7680896.jpg": "Photo: Pexels",
  "modern/px-35330492.jpg": "Photo: Pexels",
  "modern/px-41133965.jpg": "Photo: Pexels",
  "modern/px-30387502.jpg": "Photo: Lorien Trench, Pexels",
};

export const COUNTRIES: Country[] = [
  {
    slug: "india",
    name: "India",
    flag: "🇮🇳",
    blurb:
      "India is cricket's biggest market — home of the IPL and WPL, and the country that fills the world's largest stadium.",
    landmarkName: "Taj Mahal, Agra",
    landmarkImage: "/images/landmarks/india.jpg",
    landmarkCredit:
      "Photo: Antrix3, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    slug: "pakistan",
    name: "Pakistan",
    flag: "🇵🇰",
    blurb:
      "Pakistan is home of the PSL, a league famous for fast bowling and some of the loudest crowds in the game.",
    landmarkName: "Faisal Mosque, Islamabad",
    landmarkImage: "/images/landmarks/pakistan.jpg",
    landmarkCredit:
      "Photo: Fassifarooq, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    blurb:
      "Australia hosts the Big Bash through the summer holidays — the BBL and WBBL are the heartbeat of the Australian summer.",
    landmarkName: "Sydney Opera House",
    landmarkImage: "/images/landmarks/australia.jpg",
    landmarkCredit:
      "Photo: Benh LIEU SONG, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    slug: "england-wales",
    name: "England & Wales",
    flag: "🏴",
    blurb:
      "England and Wales invented the sport and its first professional T20 league — home of The Hundred and the Vitality Blast.",
    landmarkName: "Big Ben (Elizabeth Tower), London",
    landmarkImage: "/images/landmarks/england-wales.jpg",
    landmarkCredit:
      "Photo: Colin, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    slug: "bangladesh",
    name: "Bangladesh",
    flag: "🇧🇩",
    blurb:
      "Bangladesh's cricket passion runs deep — the BPL fills stadiums in Dhaka, Chattogram and Sylhet every winter.",
    landmarkName: "National Parliament House, Dhaka",
    landmarkImage: "/images/landmarks/bangladesh.jpg",
    landmarkCredit:
      "Photo: Ali Morshed Noton, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    slug: "south-africa",
    name: "South Africa",
    flag: "🇿🇦",
    blurb:
      "South Africa's SA20 is one of the youngest franchise leagues — and one of the most entertaining.",
    landmarkName: "Table Mountain, Cape Town",
    landmarkImage: "/images/landmarks/south-africa.jpg",
    landmarkCredit:
      "Photo: Dietmar Rabich, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    flag: "🇱🇰",
    blurb:
      "Sri Lanka's LPL gives the island's young players a stage alongside overseas stars every July.",
    landmarkName: "Sigiriya Rock",
    landmarkImage: "/images/landmarks/sri-lanka.jpg",
    landmarkCredit:
      "Photo: Zarniwoop und Zarquon, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    slug: "nepal",
    name: "Nepal",
    flag: "🇳🇵",
    blurb:
      "Cricket is the fastest-growing sport in Nepal — the first NPL season in 2024 drew huge crowds nationwide.",
    landmarkName: "Pashupatinath Temple, Kathmandu",
    landmarkImage: "/images/landmarks/nepal.jpg",
    landmarkCredit:
      "Photo: Nabin K. Sapkota, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    slug: "usa",
    name: "United States",
    flag: "🇺🇸",
    blurb:
      "Major League Cricket is the centrepiece of cricket's growth in the United States.",
    landmarkName: "Statue of Liberty, New York",
    landmarkImage: "/images/landmarks/usa.jpg",
    landmarkCredit:
      "Photo: Don Ramey Logan, Wikimedia Commons (CC BY 4.0)",
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    flag: "🇦🇪",
    blurb:
      "The UAE hosts two of world cricket's most international leagues — the ILT20 and the Abu Dhabi T10.",
    landmarkName: "Burj Khalifa, Dubai",
    landmarkImage: "/images/landmarks/uae.jpg",
    landmarkCredit:
      "Photo: Jpbowen, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    slug: "west-indies",
    name: "West Indies",
    flag: "🌴",
    blurb:
      "The Caribbean is where cricket meets carnival — home of the CPL, the game's great party league.",
    landmarkName: "Kensington Oval, Barbados",
    landmarkImage: "/images/landmarks/west-indies.jpg",
    landmarkCredit:
      "Photo: ROxBo, Wikimedia Commons (Public domain)",
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    flag: "🇳🇿",
    blurb:
      "New Zealand's Super Smash pairs men's and women's T20 through the Kiwi summer.",
    landmarkName: "Sky Tower, Auckland",
    landmarkImage: "/images/landmarks/new-zealand.jpg",
    landmarkCredit:
      "Photo: Krzysztof Golik, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    slug: "afghanistan",
    name: "Afghanistan",
    flag: "🇦🇫",
    blurb:
      "Afghanistan's Shpageeza League is the pathway that feeds one of world cricket's great rise stories.",
    landmarkName: "Darul Aman Palace, Kabul",
    landmarkImage: "/images/landmarks/afghanistan.jpg",
    landmarkCredit:
      "Photo: Ninara, Wikimedia Commons (CC BY 2.0)",
  },
  {
    slug: "belgium",
    name: "Belgium",
    flag: "🇧🇪",
    blurb:
      "Belgium is part of cricket's expansion across Europe, with the EUT20 tournament in Brussels.",
    landmarkName: "Atomium, Brussels",
    landmarkImage: "/images/landmarks/belgium.jpg",
    landmarkCredit:
      "Photo: Diego Delso, Wikimedia Commons (CC BY-SA 4.0)",
  },
];

export const LEAGUES: LeagueEntry[] = [
  {
    slug: "ipl",
    scoreLinks: {
      fixtures: "https://www.iplt20.com/matches/fixtures",
      results: "https://www.iplt20.com/matches/results",
      pointsTable: "https://www.iplt20.com/points-table",
    },
    name: "Indian Premier League",
    short: "IPL",
    country: "india",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2008,
    season: "March–May",
    participants: 10,
    teams: [
      { name: "Mumbai Indians", city: "Mumbai", colors: ["#004ba0", "#d4a017"] },
      { name: "Chennai Super Kings", city: "Chennai", colors: ["#f9cd05", "#0081e9"] },
      { name: "Royal Challengers Bengaluru", city: "Bengaluru", colors: ["#ff4545", "#000000"] },
      { name: "Kolkata Knight Riders", city: "Kolkata", colors: ["#3a225d", "#b3a258"] },
      { name: "Delhi Capitals", city: "Delhi", colors: ["#17479e", "#e31b23"] },
      { name: "Punjab Kings", city: "Mohali", colors: ["#ed1b24", "#f5c518"] },
      { name: "Rajasthan Royals", city: "Jaipur", colors: ["#ea1a85", "#1e3a8a"] },
      { name: "Sunrisers Hyderabad", city: "Hyderabad", colors: ["#f7a721", "#000000"] },
      { name: "Lucknow Super Giants", city: "Lucknow", colors: ["#64cff0", "#0a2540"] },
      { name: "Gujarat Titans", city: "Ahmedabad", colors: ["#1b2133", "#c9a227"] },
    ],
    defendingChampion: { team: "Royal Challengers Bengaluru", year: "2025" },
    description:
      "The Indian Premier League is the world's biggest Twenty20 league, run by the BCCI since 2008. Ten franchises play a two-month season every March to May, with an auction that draws the best players from every cricket nation. Matches fill stadiums of 50,000-plus and the league's broadcast rights are among the richest in world sport. The 2025 season ended with Royal Challengers Bengaluru lifting their first title. WC Stats Pro covers the IPL with original news, auction updates and match reports — all verified against official sources.",
    image: "/images/modern/px-36230651.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-36230651.jpg"],
    officialWebsite: "https://www.iplt20.com",
    hubSlug: "ipl",
    relatedTags: ["ipl"],
  },
  {
    slug: "wpl",
    scoreLinks: {
      fixtures: "https://www.wplt20.com/matches",
      pointsTable: "https://www.wplt20.com/points-table",
    },
    name: "Women's Premier League",
    short: "WPL",
    country: "india",
    type: "league",
    format: "T20",
    gender: "Women",
    status: "active",
    founded: 2023,
    season: "February–March",
    participants: 5,
    teams: [
      { name: "Mumbai Indians", city: "Mumbai", colors: ["#004ba0", "#d4a017"] },
      { name: "Delhi Capitals", city: "Delhi", colors: ["#17479e", "#e31b23"] },
      { name: "Royal Challengers Bengaluru", city: "Bengaluru", colors: ["#ff4545", "#000000"] },
      { name: "UP Warriorz", city: "Lucknow", colors: ["#7b2d8e", "#f5c518"] },
      { name: "Gujarat Giants", city: "Ahmedabad", colors: ["#f5a800", "#1b2133"] },
    ],
    defendingChampion: { team: "Mumbai Indians", year: "2025" },
    description:
      "The Women's Premier League is India's franchise Twenty20 competition for women, launched by the BCCI in 2023. Five teams contest a short, sharp season each February and March, and the league has quickly become the richest women's cricket competition in the world, attracting the biggest names in the women's game. Mumbai Indians won the 2025 title. WC Stats Pro covers the WPL with original news and match reports, verified against official sources.",
    image: "/images/modern/px-13509971.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-13509971.jpg"],
    officialWebsite: "https://www.wplt20.com",
    hubSlug: "wpl",
    relatedTags: ["wpl", "womens-premier-league"],
  },
  {
    slug: "psl",
    scoreLinks: {
      fixtures: "https://psl-t20.com/fixtures",
      results: "https://psl-t20.com/results",
      pointsTable: "https://psl-t20.com/points-table",
    },
    name: "Pakistan Super League",
    short: "PSL",
    country: "pakistan",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2016,
    season: "February–March",
    participants: 6,
    teams: [
      { name: "Islamabad United", city: "Islamabad", colors: ["#e31b23", "#000000"] },
      { name: "Karachi Kings", city: "Karachi", colors: ["#0066b3", "#f5c518"] },
      { name: "Lahore Qalandars", city: "Lahore", colors: ["#00a651", "#000000"] },
      { name: "Multan Sultans", city: "Multan", colors: ["#0e7c61", "#f5c518"] },
      { name: "Peshawar Zalmi", city: "Peshawar", colors: ["#ffd700", "#000000"] },
      { name: "Quetta Gladiators", city: "Quetta", colors: ["#5b2c8c", "#f5c518"] },
    ],
    defendingChampion: { team: "Lahore Qalandars", year: "2025" },
    description:
      "The Pakistan Super League is Pakistan's premier Twenty20 competition, run by the PCB since 2016. Six franchises play each February and March, with matches split between Lahore, Karachi, Rawalpindi and Multan, and the league is known for fast bowling, late drama and some of the loudest crowds in the game. Lahore Qalandars won the 2025 title, their third. WC Stats Pro covers the PSL with original news and match reports, verified against official sources.",
    image: "/images/modern/px-29949985.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-29949985.jpg"],
    officialWebsite: "https://psl-t20.com",
    hubSlug: "psl",
    relatedTags: ["psl"],
  },
  {
    slug: "bbl",
    scoreLinks: {
      fixtures: "https://www.bigbash.com.au/matches",
    },
    name: "Big Bash League",
    short: "BBL",
    country: "australia",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2011,
    season: "December–January",
    participants: 8,
    teams: [
      { name: "Adelaide Strikers", city: "Adelaide", colors: ["#00a6e0", "#0a2540"] },
      { name: "Brisbane Heat", city: "Brisbane", colors: ["#00b2a9", "#000000"] },
      { name: "Hobart Hurricanes", city: "Hobart", colors: ["#6a1b9a", "#c0c0c0"] },
      { name: "Melbourne Renegades", city: "Melbourne", colors: ["#e4002b", "#000000"] },
      { name: "Melbourne Stars", city: "Melbourne", colors: ["#00b140", "#000000"] },
      { name: "Perth Scorchers", city: "Perth", colors: ["#ff6b00", "#0a2540"] },
      { name: "Sydney Sixers", city: "Sydney", colors: ["#ec008c", "#000000"] },
      { name: "Sydney Thunder", city: "Sydney", colors: ["#7ac143", "#000000"] },
    ],
    defendingChampion: { team: "Hobart Hurricanes", year: "2024–25" },
    description:
      "The Big Bash League is Australia's Twenty20 competition, run by Cricket Australia since 2011. Eight city teams play across the summer holidays in December and January, in front of big family crowds, with the league famous for its entertainment, mic'd-up players and festival atmosphere. Hobart Hurricanes won the 2024-25 title, their first. WC Stats Pro covers the BBL with original news and match reports, verified against official sources.",
    image: "/images/modern/px-29949985.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-29949985.jpg"],
    officialWebsite: "https://www.bigbash.com.au",
    hubSlug: "bbl",
    relatedTags: ["bbl", "big-bash"],
  },
  {
    slug: "wbbl",
    scoreLinks: {
      fixtures: "https://www.bigbash.com.au/matches",
    },
    name: "Women's Big Bash League",
    short: "WBBL",
    country: "australia",
    type: "league",
    format: "T20",
    gender: "Women",
    status: "active",
    founded: 2015,
    season: "October–December",
    participants: 8,
    teams: [
      { name: "Adelaide Strikers", city: "Adelaide", colors: ["#00a6e0", "#0a2540"] },
      { name: "Brisbane Heat", city: "Brisbane", colors: ["#00b2a9", "#000000"] },
      { name: "Hobart Hurricanes", city: "Hobart", colors: ["#6a1b9a", "#c0c0c0"] },
      { name: "Melbourne Renegades", city: "Melbourne", colors: ["#e4002b", "#000000"] },
      { name: "Melbourne Stars", city: "Melbourne", colors: ["#00b140", "#000000"] },
      { name: "Perth Scorchers", city: "Perth", colors: ["#ff6b00", "#0a2540"] },
      { name: "Sydney Sixers", city: "Sydney", colors: ["#ec008c", "#000000"] },
      { name: "Sydney Thunder", city: "Sydney", colors: ["#7ac143", "#000000"] },
    ],
    defendingChampion: { team: "Melbourne Renegades", year: "2024–25" },
    description:
      "The Women's Big Bash League is Australia's Twenty20 competition for women, run by Cricket Australia since 2015. Eight teams — the women's sides of the BBL clubs — play from October to December, and the WBBL has been a driving force behind the professionalisation of women's cricket worldwide. Melbourne Renegades won the 2024-25 title. WC Stats Pro covers the WBBL with original news and match reports, verified against official sources.",
    image: "/images/womens-batting.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["womens-batting.jpg"],
    officialWebsite: "https://www.bigbash.com.au",
    relatedTags: ["wbbl", "womens-big-bash"],
  },
  {
    slug: "the-hundred",
    scoreLinks: {
      fixtures: "https://www.thehundred.com/fixtures",
      results: "https://www.thehundred.com/results",
      pointsTable: "https://www.thehundred.com/standings",
    },
    name: "The Hundred",
    short: "The Hundred",
    country: "england-wales",
    type: "league",
    format: "100-ball",
    gender: "Men",
    status: "active",
    founded: 2021,
    season: "July–August",
    participants: 8,
    teams: [
      { name: "Birmingham Phoenix", city: "Birmingham", colors: ["#ff6b00", "#000000"] },
      { name: "London Spirit", city: "London", colors: ["#0a2540", "#e31b23"] },
      { name: "Manchester Originals", city: "Manchester", colors: ["#000000", "#f5c518"] },
      { name: "Northern Superchargers", city: "Leeds", colors: ["#6a1b9a", "#00a6e0"] },
      { name: "Oval Invincibles", city: "London", colors: ["#00b5ad", "#0a2540"] },
      { name: "Southern Brave", city: "Southampton", colors: ["#0a2540", "#ec008c"] },
      { name: "Trent Rockets", city: "Nottingham", colors: ["#6a1b9a", "#f5c518"] },
      { name: "Welsh Fire", city: "Cardiff", colors: ["#e31b23", "#00b140"] },
    ],
    defendingChampion: { team: "Oval Invincibles", year: "2025" },
    description:
      "The Hundred is the England and Wales Cricket Board's 100-ball competition, launched in 2021. Eight city teams play a fast, family-friendly format — 100 balls per innings, bowled in sets of five or ten — every July and August, with men's and women's matches staged as double-headers. Oval Invincibles won the men's title in 2025. WC Stats Pro covers The Hundred with original news and match reports, verified against official sources.",
    image: "/images/modern/px-31739439.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-31739439.jpg"],
    officialWebsite: "https://www.thehundred.com",
    relatedTags: ["the-hundred", "hundred"],
  },
  {
    slug: "womens-hundred",
    scoreLinks: {
      fixtures: "https://www.thehundred.com/fixtures",
      results: "https://www.thehundred.com/results",
      pointsTable: "https://www.thehundred.com/standings",
    },
    name: "Women's Hundred",
    short: "Women's Hundred",
    country: "england-wales",
    type: "league",
    format: "100-ball",
    gender: "Women",
    status: "active",
    founded: 2021,
    season: "July–August",
    participants: 8,
    teams: [
      { name: "Birmingham Phoenix", city: "Birmingham", colors: ["#ff6b00", "#000000"] },
      { name: "London Spirit", city: "London", colors: ["#0a2540", "#e31b23"] },
      { name: "Manchester Originals", city: "Manchester", colors: ["#000000", "#f5c518"] },
      { name: "Northern Superchargers", city: "Leeds", colors: ["#6a1b9a", "#00a6e0"] },
      { name: "Oval Invincibles", city: "London", colors: ["#00b5ad", "#0a2540"] },
      { name: "Southern Brave", city: "Southampton", colors: ["#0a2540", "#ec008c"] },
      { name: "Trent Rockets", city: "Nottingham", colors: ["#6a1b9a", "#f5c518"] },
      { name: "Welsh Fire", city: "Cardiff", colors: ["#e31b23", "#00b140"] },
    ],
    description:
      "The Women's Hundred is the women's edition of the ECB's 100-ball competition, played alongside the men's tournament since 2021. Eight city teams contest 100-ball matches in July and August, and the competition has become a showcase for the women's game, with growing crowds and a final at Lord's. WC Stats Pro covers the Women's Hundred with original news and match reports, verified against official sources.",
    image: "/images/modern/px-30387504.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-30387504.jpg"],
    officialWebsite: "https://www.thehundred.com",
    relatedTags: ["womens-hundred", "the-hundred"],
  },
  {
    slug: "vitality-blast",
    name: "Vitality Blast",
    short: "Blast",
    country: "england-wales",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2003,
    season: "May–September",
    participants: 18,
    teamsAsChips: true,
    teams: [
      { name: "Derbyshire Falcons", city: "Derby", colors: ["#0a2540", "#f5c518"] },
      { name: "Durham", city: "Chester-le-Street", colors: ["#0a2540", "#f5c518"] },
      { name: "Essex Eagles", city: "Chelmsford", colors: ["#0a2540", "#f5c518"] },
      { name: "Glamorgan", city: "Cardiff", colors: ["#0a2540", "#f5c518"] },
      { name: "Gloucestershire", city: "Bristol", colors: ["#0a2540", "#f5c518"] },
      { name: "Hampshire Hawks", city: "Southampton", colors: ["#0a2540", "#f5c518"] },
      { name: "Kent Spitfires", city: "Canterbury", colors: ["#0a2540", "#f5c518"] },
      { name: "Lancashire Lightning", city: "Manchester", colors: ["#0a2540", "#f5c518"] },
      { name: "Leicestershire Foxes", city: "Leicester", colors: ["#0a2540", "#f5c518"] },
      { name: "Middlesex", city: "London", colors: ["#0a2540", "#f5c518"] },
      { name: "Northamptonshire Steelbacks", city: "Northampton", colors: ["#0a2540", "#f5c518"] },
      { name: "Nottinghamshire Outlaws", city: "Nottingham", colors: ["#0a2540", "#f5c518"] },
      { name: "Somerset", city: "Taunton", colors: ["#0a2540", "#f5c518"] },
      { name: "Surrey", city: "London", colors: ["#0a2540", "#f5c518"] },
      { name: "Sussex Sharks", city: "Hove", colors: ["#0a2540", "#f5c518"] },
      { name: "Warwickshire Bears", city: "Birmingham", colors: ["#0a2540", "#f5c518"] },
      { name: "Worcestershire Rapids", city: "Worcester", colors: ["#0a2540", "#f5c518"] },
      { name: "Yorkshire Vikings", city: "Leeds", colors: ["#0a2540", "#f5c518"] },
    ],
    description:
      "The Vitality Blast is England and Wales' domestic Twenty20 competition, first played in 2003 as the world's first professional T20 league. All 18 first-class counties take part, playing Friday-night matches through the summer from May to September, with Finals Day at Edgbaston as one of the biggest days in the English domestic calendar. WC Stats Pro covers the Blast with original news, verified against official sources.",
    image: "/images/modern/px-30387498.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-30387498.jpg"],
    officialWebsite: "https://www.ecb.co.uk",
    relatedTags: ["vitality-blast", "blast"],
  },
  {
    slug: "bpl",
    scoreLinks: {
      live: "https://www.cricbuzz.com/cricket-series/11328/bangladesh-premier-league-2025-26",
      fixtures: "https://www.cricbuzz.com/cricket-series/11328/bangladesh-premier-league-2025-26/matches",
      pointsTable: "https://www.cricbuzz.com/cricket-series/11328/bangladesh-premier-league-2025-26/points-table",
    },
    name: "Bangladesh Premier League",
    short: "BPL",
    country: "bangladesh",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2012,
    season: "December–February",
    participants: 7,
    teams: [
      { name: "Chattogram Kings", city: "Chattogram", colors: ["#0066b3", "#f5c518"] },
      { name: "Dhaka Capitals", city: "Dhaka", colors: ["#0a2540", "#e31b23"] },
      { name: "Durbar Rajshahi", city: "Rajshahi", colors: ["#7b1e1e", "#f5c518"] },
      { name: "Fortune Barishal", city: "Barishal", colors: ["#e31b23", "#00a651"] },
      { name: "Khulna Tigers", city: "Khulna", colors: ["#ff6b00", "#000000"] },
      { name: "Rangpur Riders", city: "Rangpur", colors: ["#0066b3", "#ff6b00"] },
      { name: "Sylhet Strikers", city: "Sylhet", colors: ["#00a651", "#f5c518"] },
    ],
    defendingChampion: { team: "Fortune Barishal", year: "2024–25" },
    description:
      "The Bangladesh Premier League is Bangladesh's franchise Twenty20 competition, run by the BCB since 2012. Seven franchises play each December to February, with matches in Dhaka, Chattogram and Sylhet, and the league draws big crowds and a strong following across Bangladesh. Fortune Barishal won the 2024-25 title. WC Stats Pro covers the BPL with original news and match reports, verified against official sources.",
    image: "/images/modern/px-30387500.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-30387500.jpg"],
    relatedTags: ["bpl"],
  },
  {
    slug: "sa20",
    scoreLinks: {
      fixtures: "https://www.sa20.co.za/fixtures",
    },
    name: "SA20",
    short: "SA20",
    country: "south-africa",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2023,
    season: "January–February",
    participants: 6,
    teams: [
      { name: "Durban's Super Giants", city: "Durban", colors: ["#0066b3", "#f5c518"] },
      { name: "Joburg Super Kings", city: "Johannesburg", colors: ["#ffd700", "#0066b3"] },
      { name: "MI Cape Town", city: "Cape Town", colors: ["#004ba0", "#d4a017"] },
      { name: "Paarl Royals", city: "Paarl", colors: ["#ec008c", "#0066b3"] },
      { name: "Pretoria Capitals", city: "Pretoria", colors: ["#0a2540", "#64cff0"] },
      { name: "Sunrisers Eastern Cape", city: "Gqeberha", colors: ["#ff6b00", "#00a651"] },
    ],
    defendingChampion: { team: "MI Cape Town", year: "2025" },
    description:
      "SA20 is South Africa's franchise Twenty20 league, launched by Cricket South Africa in 2023. Six teams play in January and February, in a short, sharp season built around sold-out stadiums and a player auction that brings the world's best to South African shores. MI Cape Town won the 2025 title. WC Stats Pro covers SA20 with original news and match reports, verified against official sources.",
    image: "/images/modern/px-37641499.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-37641499.jpg"],
    officialWebsite: "https://www.sa20.co.za",
    relatedTags: ["sa20"],
  },
  {
    slug: "csa-t20-challenge",
    scoreLinks: {
      live: "https://www.cricbuzz.com/cricket-series/13180/csa-t20-challenge-2026",
      fixtures: "https://www.cricbuzz.com/cricket-series/13180/csa-t20-challenge-2026/matches",
      pointsTable: "https://www.cricbuzz.com/cricket-series/13180/csa-t20-challenge-2026/points-table",
    },
    name: "CSA T20 Challenge",
    short: "CSA T20",
    country: "south-africa",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "seasonal",
    founded: 2003,
    season: "September–October",
    participants: 8,
    teams: [
      { name: "Dolphins", city: "Durban", colors: ["#00a651", "#000000"] },
      { name: "Titans", city: "Centurion", colors: ["#0066b3", "#f5c518"] },
      { name: "Lions", city: "Johannesburg", colors: ["#e31b23", "#f5c518"] },
      { name: "Western Province", city: "Cape Town", colors: ["#0066b3", "#ffffff"] },
      { name: "Warriors", city: "Gqeberha", colors: ["#00a651", "#000000"] },
      { name: "Knights", city: "Bloemfontein", colors: ["#0a2540", "#f5c518"] },
      { name: "North West Dragons", city: "Potchefstroom", colors: ["#e31b23", "#000000"] },
      { name: "Boland Rocks", city: "Paarl", colors: ["#7b1e1e", "#f5c518"] },
    ],
    description:
      "The CSA T20 Challenge is South Africa's domestic Twenty20 competition, first played in the 2003-04 season. Eight provincial teams contest the tournament, which has long been the pathway for South African players into the national side and the SA20. WC Stats Pro covers the CSA T20 Challenge with original news, verified against official sources.",
    image: "/images/modern/px-30671896.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-30671896.jpg"],
    relatedTags: ["csa-t20"],
  },
  {
    slug: "lpl",
    scoreLinks: {
      live: "https://www.cricbuzz.com/cricket-series/12316/lanka-premier-league-2026",
      fixtures: "https://www.cricbuzz.com/cricket-series/12316/lanka-premier-league-2026/matches",
      pointsTable: "https://www.cricbuzz.com/cricket-series/12316/lanka-premier-league-2026/points-table",
    },
    name: "Lanka Premier League",
    short: "LPL",
    country: "sri-lanka",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2020,
    season: "July",
    participants: 5,
    teams: [
      { name: "Colombo Strikers", city: "Colombo", colors: ["#0066b3", "#e31b23"] },
      { name: "Dambulla Sixers", city: "Dambulla", colors: ["#f5c518", "#000000"] },
      { name: "Galle Marvels", city: "Galle", colors: ["#0066b3", "#ffffff"] },
      { name: "Jaffna Kings", city: "Jaffna", colors: ["#e31b23", "#f5c518"] },
      { name: "Kandy Falcons", city: "Kandy", colors: ["#00a651", "#000000"] },
    ],
    defendingChampion: { team: "Jaffna Kings", year: "2024" },
    description:
      "The Lanka Premier League is Sri Lanka's franchise Twenty20 competition, first played in 2020. Five teams play each July, with matches in Colombo, Kandy and Dambulla, and the league gives Sri Lanka's young players a stage alongside overseas stars. Jaffna Kings won the 2024 title, their fourth. WC Stats Pro covers the LPL with original news and match reports, verified against official sources.",
    image: "/images/modern/px-30671898.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-30671898.jpg"],
    relatedTags: ["lpl"],
  },
  {
    slug: "npl",
    officialWebsite: "https://npl-t20.com",
    scoreLinks: {
      live: "https://www.cricbuzz.com/cricket-series/11190/npl-2025",
      fixtures: "https://www.cricbuzz.com/cricket-series/11190/npl-2025/matches",
      pointsTable: "https://www.cricbuzz.com/cricket-series/11190/npl-2025/points-table",
    },
    name: "Nepal Premier League",
    short: "NPL",
    country: "nepal",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "seasonal",
    founded: 2024,
    season: "November–December",
    participants: 8,
    teams: [
      { name: "Biratnagar Kings", city: "Biratnagar", colors: ["#6a1b9a", "#f5c518"] },
      { name: "Chitwan Rhinos", city: "Chitwan", colors: ["#00a651", "#000000"] },
      { name: "Janakpur Bolts", city: "Janakpur", colors: ["#f5c518", "#0066b3"] },
      { name: "Karnali Yaks", city: "Surkhet", colors: ["#7b1e1e", "#f5c518"] },
      { name: "Kathmandu Gurkhas", city: "Kathmandu", colors: ["#7b1e1e", "#000000"] },
      { name: "Lumbini Lions", city: "Lumbini", colors: ["#ff6b00", "#000000"] },
      { name: "Pokhara Avengers", city: "Pokhara", colors: ["#0066b3", "#ffffff"] },
      { name: "Sudurpaschim Royals", city: "Dhangadhi", colors: ["#0066b3", "#f5c518"] },
    ],
    defendingChampion: { team: "Janakpur Bolts", year: "2024" },
    description:
      "The Nepal Premier League is Nepal's franchise Twenty20 competition, launched by the Cricket Association of Nepal in 2024. Eight teams play in November and December, and the inaugural season drew huge crowds and national attention, reflecting cricket's rapid rise in Nepal. Janakpur Bolts won the first title. WC Stats Pro covers the NPL with original news and match reports, verified against official sources.",
    image: "/images/modern/px-27594195.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-27594195.jpg"],
    relatedTags: ["npl", "nepal-premier-league"],
  },
  {
    slug: "major-league-cricket",
    scoreLinks: {
      fixtures: "https://www.majorleaguecricket.com/schedule",
      results: "https://www.majorleaguecricket.com/results",
      pointsTable: "https://www.majorleaguecricket.com/standings",
    },
    name: "Major League Cricket",
    short: "MLC",
    country: "usa",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2023,
    season: "June–July",
    participants: 6,
    teams: [
      { name: "Los Angeles Knight Riders", city: "Los Angeles", colors: ["#6a1b9a", "#f5c518"] },
      { name: "MI New York", city: "New York", colors: ["#004ba0", "#d4a017"] },
      { name: "San Francisco Unicorns", city: "San Francisco", colors: ["#ff6b00", "#000000"] },
      { name: "Seattle Orcas", city: "Seattle", colors: ["#00b2a9", "#00a651"] },
      { name: "Texas Super Kings", city: "Dallas", colors: ["#ffd700", "#0066b3"] },
      { name: "Washington Freedom", city: "Washington, D.C.", colors: ["#e31b23", "#0066b3"] },
    ],
    defendingChampion: { team: "MI New York", year: "2025" },
    description:
      "Major League Cricket is the United States' professional Twenty20 league, launched in 2023. Six teams play in June and July, with matches in Texas, North Carolina and California, and the league is the centrepiece of cricket's growth in America ahead of the sport's return to the Olympics. MI New York won the 2025 title. WC Stats Pro covers MLC with original news and match reports, verified against official sources.",
    image: "/images/modern/px-36950379.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-36950379.jpg"],
    officialWebsite: "https://www.majorleaguecricket.com",
    relatedTags: ["mlc", "major-league-cricket"],
  },
  {
    slug: "ilt20",
    scoreLinks: {
      fixtures: "https://www.ilt20.ae/matches",
      pointsTable: "https://www.ilt20.ae/standings",
    },
    name: "International League T20",
    short: "ILT20",
    country: "uae",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2023,
    season: "January–February",
    participants: 6,
    teams: [
      { name: "Abu Dhabi Knight Riders", city: "Abu Dhabi", colors: ["#6a1b9a", "#f5c518"] },
      { name: "Desert Vipers", city: "Dubai", colors: ["#e31b23", "#000000"] },
      { name: "Dubai Capitals", city: "Dubai", colors: ["#0066b3", "#ffffff"] },
      { name: "Gulf Giants", city: "Dubai", colors: ["#00b2a9", "#f5c518"] },
      { name: "MI Emirates", city: "Abu Dhabi", colors: ["#004ba0", "#d4a017"] },
      { name: "Sharjah Warriors", city: "Sharjah", colors: ["#e31b23", "#f5c518"] },
    ],
    defendingChampion: { team: "Dubai Capitals", year: "2025" },
    description:
      "The International League T20 is the UAE's franchise Twenty20 competition, launched in 2023. Six teams play in January and February across Dubai, Abu Dhabi and Sharjah, with a playing XI rule that allows nine overseas players — the most of any major league — making it one of the most international tournaments in cricket. Dubai Capitals won the 2025 title. WC Stats Pro covers the ILT20 with original news and match reports, verified against official sources.",
    image: "/images/modern/px-29463867.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-29463867.jpg"],
    officialWebsite: "https://www.ilt20.ae",
    relatedTags: ["ilt20"],
  },
  {
    slug: "abu-dhabi-t10",
    scoreLinks: {
      live: "https://www.cricbuzz.com/cricket-series/13307/abu-dhabi-t10-league-2026",
      fixtures: "https://www.cricbuzz.com/cricket-series/13307/abu-dhabi-t10-league-2026/matches",
      pointsTable: "https://www.cricbuzz.com/cricket-series/13307/abu-dhabi-t10-league-2026/points-table",
    },
    name: "Abu Dhabi T10 League",
    short: "T10",
    country: "uae",
    type: "league",
    format: "T10",
    gender: "Men",
    status: "seasonal",
    founded: 2017,
    season: "November",
    teamsNote:
      "Team line-ups change every season — the T10 franchises are re-formed for each edition, so no fixed team list is published here.",
    description:
      "The Abu Dhabi T10 League is the world's leading ten-over cricket competition, first played in 2017. Teams play 10-over-a-side matches in November, with each game lasting about 90 minutes — a format built for fast entertainment, big hitting and a global television audience. Team line-ups change every season. WC Stats Pro covers the Abu Dhabi T10 with original news, verified against official sources.",
    image: "/images/modern/px-37169804.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-37169804.jpg"],
    relatedTags: ["abu-dhabi-t10", "t10"],
  },
  {
    slug: "caribbean-premier-league",
    scoreLinks: {
      fixtures: "https://www.cplt20.com/fixtures",
      results: "https://www.cplt20.com/results",
      pointsTable: "https://www.cplt20.com/points-table",
    },
    name: "Caribbean Premier League",
    short: "CPL",
    country: "west-indies",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2013,
    season: "August–September",
    participants: 6,
    teams: [
      { name: "Antigua & Barbuda Falcons", city: "North Sound", colors: ["#00a651", "#f5c518"] },
      { name: "Barbados Royals", city: "Bridgetown", colors: ["#0066b3", "#ec008c"] },
      { name: "Guyana Amazon Warriors", city: "Providence", colors: ["#00a651", "#e31b23"] },
      { name: "St Kitts & Nevis Patriots", city: "Basseterre", colors: ["#e31b23", "#0066b3"] },
      { name: "St Lucia Kings", city: "Gros Islet", colors: ["#0066b3", "#f5c518"] },
      { name: "Trinbago Knight Riders", city: "Port of Spain", colors: ["#e31b23", "#000000"] },
    ],
    description:
      "The Caribbean Premier League is the West Indies' franchise Twenty20 competition, first played in 2013. Six teams play in August and September, with matches across the Caribbean's most famous grounds, and the CPL is known for its party atmosphere, music and some of the most entertaining cricket in the world. WC Stats Pro covers the CPL with original news and match reports, verified against official sources.",
    image: "/images/modern/px-21415109.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-21415109.jpg"],
    officialWebsite: "https://www.cplt20.com",
    hubSlug: "cpl",
    relatedTags: ["cpl"],
  },
  {
    slug: "womens-caribbean-premier-league",
    scoreLinks: {
      fixtures: "https://www.cplt20.com/fixtures",
      results: "https://www.cplt20.com/results",
      pointsTable: "https://www.cplt20.com/points-table",
    },
    name: "Women's Caribbean Premier League",
    short: "WCPL",
    country: "west-indies",
    type: "league",
    format: "T20",
    gender: "Women",
    status: "active",
    founded: 2022,
    season: "August",
    participants: 3,
    teams: [
      { name: "Barbados Royals", city: "Bridgetown", colors: ["#0066b3", "#ec008c"] },
      { name: "Guyana Amazon Warriors", city: "Providence", colors: ["#00a651", "#e31b23"] },
      { name: "Trinbago Knight Riders", city: "Port of Spain", colors: ["#e31b23", "#000000"] },
    ],
    description:
      "The Women's Caribbean Premier League is the women's Twenty20 competition of the West Indies, first played in 2022. Three teams contest a short tournament each August, staged alongside the men's CPL, giving the region's women cricketers a franchise stage of their own. WC Stats Pro covers the WCPL with original news and match reports, verified against official sources.",
    image: "/images/modern/px-30387500.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-30387500.jpg"],
    officialWebsite: "https://www.cplt20.com",
    relatedTags: ["wcpl"],
  },
  {
    slug: "super-smash",
    scoreLinks: {
      live: "https://www.cricbuzz.com/cricket-series/10763/super-smash-2025-26",
      fixtures: "https://www.cricbuzz.com/cricket-series/10763/super-smash-2025-26/matches",
      pointsTable: "https://www.cricbuzz.com/cricket-series/10763/super-smash-2025-26/points-table",
    },
    name: "Super Smash",
    short: "Super Smash",
    country: "new-zealand",
    type: "league",
    format: "T20",
    gender: "Men & Women",
    status: "active",
    founded: 2005,
    season: "December–January",
    participants: 6,
    teams: [
      { name: "Auckland Aces", city: "Auckland", colors: ["#0066b3", "#ffffff"] },
      { name: "Canterbury Kings", city: "Christchurch", colors: ["#e31b23", "#000000"] },
      { name: "Central Stags", city: "Napier", colors: ["#00a651", "#000000"] },
      { name: "Northern Brave", city: "Hamilton", colors: ["#f5c518", "#7b1e1e"] },
      { name: "Otago Volts", city: "Dunedin", colors: ["#0066b3", "#f5c518"] },
      { name: "Wellington Firebirds", city: "Wellington", colors: ["#000000", "#f5c518"] },
    ],
    description:
      "The Super Smash is New Zealand's domestic Twenty20 competition, first played in the 2005-06 season. Six regional teams play from December to January, with men's and women's matches staged as double-headers through the New Zealand summer. WC Stats Pro covers the Super Smash with original news, verified against official sources.",
    image: "/images/modern/px-28758998.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-28758998.jpg"],
    relatedTags: ["super-smash"],
  },
  {
    slug: "shpageeza",
    name: "Shpageeza Cricket League",
    short: "Shpageeza",
    country: "afghanistan",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "seasonal",
    founded: 2013,
    season: "July–August",
    participants: 5,
    teams: [
      { name: "Amo Sharks", city: "Kunduz", colors: ["#0066b3", "#ffffff"] },
      { name: "Band-e-Amir Dragons", city: "Bamyan", colors: ["#00a651", "#000000"] },
      { name: "Boost Defenders", city: "Kandahar", colors: ["#e31b23", "#000000"] },
      { name: "Mis Ainak Knights", city: "Khost", colors: ["#ff6b00", "#000000"] },
      { name: "Speen Ghar Tigers", city: "Jalalabad", colors: ["#f5c518", "#00a651"] },
    ],
    description:
      "The Shpageeza Cricket League is Afghanistan's domestic Twenty20 competition, first played in 2013. Five regional teams contest the tournament, which has become the main pathway for Afghan players into the national team and the world's franchise leagues. WC Stats Pro covers the Shpageeza Cricket League with original news, verified against official sources.",
    image: "/images/modern/px-28759014.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-28759014.jpg"],
    relatedTags: ["shpageeza"],
  },
  {
    slug: "eut20-belgium",
    officialWebsite: "https://eu-t20.com",
    name: "EUT20 Belgium",
    short: "EUT20",
    country: "belgium",
    type: "league",
    format: "T20",
    gender: "Men",
    status: "seasonal",
    season: "Summer",
    teamsNote:
      "Team line-ups vary by edition — EUT20 Belgium brings together club sides from across Europe, so no fixed team list is published here.",
    description:
      "EUT20 Belgium is a European Twenty20 competition staged in Belgium, bringing together teams from across the continent's growing cricket scene. The tournament is part of cricket's expansion in Europe, where the sport is played by a fast-growing community of clubs and players. Team line-ups vary by edition. WC Stats Pro covers EUT20 Belgium with original news, verified against official sources.",
    image: "/images/modern/px-41133965.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-41133965.jpg"],
    relatedTags: ["eut20"],
  },
  {
    slug: "icc-mens-t20-world-cup",
    scoreLinks: {
      fixtures: "https://www.icc-cricket.com/tournaments/t20cricketworldcup/matches",
      pointsTable: "https://www.icc-cricket.com/tournaments/t20cricketworldcup/standings",
    },
    name: "ICC Men's T20 World Cup",
    short: "T20 World Cup",
    country: "international",
    type: "tournament",
    format: "T20",
    gender: "Men",
    status: "active",
    founded: 2007,
    season: "Every 2 years",
    participants: 20,
    defendingChampion: { team: "India", year: "2024" },
    description:
      "The ICC Men's T20 World Cup is cricket's global Twenty20 championship, first played in 2007. Twenty teams contest the tournament every two years, and it has produced some of the sport's most famous moments — from the first final in Johannesburg to India's title win in 2024. The next edition is one of the most-watched events in world cricket. WC Stats Pro covers the tournament with original news and match reports, verified against official sources.",
    image: "/images/modern/px-7680896.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-7680896.jpg"],
    officialWebsite: "https://www.icc-cricket.com",
    hubSlug: "icc",
    relatedTags: ["t20-world-cup", "world-cup"],
  },
  {
    slug: "icc-womens-t20-world-cup",
    name: "ICC Women's T20 World Cup",
    short: "Women's T20 WC",
    country: "international",
    type: "tournament",
    format: "T20",
    gender: "Women",
    status: "active",
    founded: 2009,
    season: "Every 2 years",
    participants: 12,
    defendingChampion: { team: "New Zealand", year: "2024" },
    description:
      "The ICC Women's T20 World Cup is the global championship for women's Twenty20 cricket, first played in 2009. Twelve teams contest the tournament every two years, and it has grown into one of the biggest events in the women's game — New Zealand won the 2024 edition in Dubai. WC Stats Pro covers the tournament with original news and match reports, verified against official sources.",
    image: "/images/modern/px-13509805.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-13509805.jpg"],
    officialWebsite: "https://www.icc-cricket.com",
    hubSlug: "icc",
    relatedTags: ["womens-t20-world-cup", "world-cup"],
  },
  {
    slug: "icc-cricket-world-cup",
    scoreLinks: {
      pointsTable: "https://www.icc-cricket.com/tournaments/cricketworldcup/standings",
    },
    name: "ICC Cricket World Cup",
    short: "World Cup",
    country: "international",
    type: "tournament",
    format: "ODI",
    gender: "Men",
    status: "active",
    founded: 1975,
    season: "Every 4 years",
    participants: 10,
    defendingChampion: { team: "Australia", year: "2023" },
    description:
      "The ICC Cricket World Cup is the sport's oldest global tournament, first played in England in 1975. Ten teams contest the 50-over championship every four years, and the World Cup final is the biggest single match in cricket. Australia won the 2023 edition in Ahmedabad, their sixth title. WC Stats Pro covers the World Cup with original news and match reports, verified against official sources.",
    image: "/images/modern/px-36741131.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-36741131.jpg"],
    officialWebsite: "https://www.icc-cricket.com",
    hubSlug: "icc",
    relatedTags: ["world-cup-2027", "world-cup", "odi-world-cup"],
  },
  {
    slug: "icc-womens-cricket-world-cup",
    scoreLinks: {
      live: "https://www.cricbuzz.com/cricket-series/10009/icc-womens-world-cup-2025",
      fixtures: "https://www.cricbuzz.com/cricket-series/10009/icc-womens-world-cup-2025/matches",
      pointsTable: "https://www.cricbuzz.com/cricket-series/10009/icc-womens-world-cup-2025/points-table",
    },
    name: "ICC Women's Cricket World Cup",
    short: "Women's World Cup",
    country: "international",
    type: "tournament",
    format: "ODI",
    gender: "Women",
    status: "active",
    founded: 1973,
    season: "Every 4 years",
    participants: 8,
    defendingChampion: { team: "Australia", year: "2022" },
    description:
      "The ICC Women's Cricket World Cup is the global 50-over championship for women, first played in 1973 — two years before the men's tournament. Eight teams contest the event every four years, and it remains the pinnacle of the women's one-day game. Australia won the 2022 edition. WC Stats Pro covers the tournament with original news and match reports, verified against official sources.",
    image: "/images/modern/px-13509631.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-13509631.jpg"],
    officialWebsite: "https://www.icc-cricket.com",
    hubSlug: "icc",
    relatedTags: ["womens-world-cup", "world-cup"],
  },
  {
    slug: "icc-world-test-championship",
    name: "ICC World Test Championship",
    short: "WTC",
    country: "international",
    type: "tournament",
    format: "Test",
    gender: "Men",
    status: "active",
    founded: 2019,
    season: "Two-year cycle",
    participants: 9,
    defendingChampion: { team: "South Africa", year: "2025" },
    description:
      "The ICC World Test Championship is the global championship for Test cricket, first played in the 2019-21 cycle. Nine teams play Test series over two years, with the top two meeting in a one-off final. South Africa won the 2023-25 final at Lord's, beating Australia to lift their first WTC title. WC Stats Pro covers the World Test Championship with original news and match reports, verified against official sources.",
    image: "/images/modern/px-30229973.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-30229973.jpg"],
    officialWebsite: "https://www.icc-cricket.com",
    hubSlug: "icc",
    relatedTags: ["wtc", "test-cricket"],
  },
  {
    slug: "icc-champions-trophy",
    name: "ICC Champions Trophy",
    short: "Champions Trophy",
    country: "international",
    type: "tournament",
    format: "ODI",
    gender: "Men",
    status: "active",
    founded: 1998,
    season: "Every 4 years",
    participants: 8,
    defendingChampion: { team: "India", year: "2025" },
    description:
      "The ICC Champions Trophy is the 50-over tournament for the world's top eight one-day teams, first played in 1998. India won the 2025 edition, beating New Zealand in the final in Dubai, to lift their third Champions Trophy. WC Stats Pro covers the Champions Trophy with original news and match reports, verified against official sources.",
    image: "/images/modern/px-7680896.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-7680896.jpg"],
    officialWebsite: "https://www.icc-cricket.com",
    hubSlug: "icc",
    relatedTags: ["champions-trophy"],
  },
  {
    slug: "asia-cup",
    scoreLinks: {
      live: "https://www.cricbuzz.com/cricket-series/10587/asia-cup-2025",
      fixtures: "https://www.cricbuzz.com/cricket-series/10587/asia-cup-2025/matches",
      pointsTable: "https://www.cricbuzz.com/cricket-series/10587/asia-cup-2025/points-table",
    },
    name: "Asia Cup",
    short: "Asia Cup",
    country: "international",
    type: "tournament",
    format: "Multi-format",
    gender: "Men",
    status: "active",
    founded: 1984,
    season: "Every 2 years",
    participants: 8,
    defendingChampion: { team: "India", year: "2025" },
    description:
      "The Asia Cup is the continental championship of Asian cricket, first played in 1984. The tournament alternates between ODI and T20 formats and is organised by the Asian Cricket Council, featuring India, Pakistan, Sri Lanka, Bangladesh, Afghanistan and associate qualifiers. India won the 2025 edition, played in the T20 format in the UAE. WC Stats Pro covers the Asia Cup with original news and match reports, verified against official sources.",
    image: "/images/modern/px-30387502.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-30387502.jpg"],
    relatedTags: ["asia-cup"],
  },
  {
    slug: "acc-mens-emerging-teams-asia-cup",
    scoreLinks: {
      live: "https://www.cricbuzz.com/cricket-series/13402/acc-mens-asia-cup-rising-stars-2026",
      fixtures: "https://www.cricbuzz.com/cricket-series/13402/acc-mens-asia-cup-rising-stars-2026/matches",
      pointsTable: "https://www.cricbuzz.com/cricket-series/13402/acc-mens-asia-cup-rising-stars-2026/points-table",
    },
    name: "ACC Men's Emerging Teams Asia Cup",
    short: "Emerging Asia Cup",
    country: "international",
    type: "tournament",
    format: "ODI",
    gender: "Men",
    status: "active",
    founded: 2013,
    season: "Every 2 years",
    participants: 8,
    description:
      "The ACC Men's Emerging Teams Asia Cup is the Asian Cricket Council's tournament for the next generation of players, first played in 2013. Under-23 and 'A' teams from Asia's full members compete alongside the continent's leading associate sides, and the tournament has become a scouting ground for future internationals. WC Stats Pro covers the tournament with original news, verified against official sources.",
    image: "/images/modern/px-37169804.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-37169804.jpg"],
    relatedTags: ["emerging-teams-asia-cup"],
  },
  {
    slug: "acc-womens-asia-cup",
    scoreLinks: {
      live: "https://www.cricbuzz.com/cricket-series/12927/womens-asia-cup-2026",
      fixtures: "https://www.cricbuzz.com/cricket-series/12927/womens-asia-cup-2026/matches",
      pointsTable: "https://www.cricbuzz.com/cricket-series/12927/womens-asia-cup-2026/points-table",
    },
    name: "ACC Women's Asia Cup",
    short: "Women's Asia Cup",
    country: "international",
    type: "tournament",
    format: "Multi-format",
    gender: "Women",
    status: "active",
    founded: 2004,
    season: "Every 2 years",
    participants: 8,
    defendingChampion: { team: "Sri Lanka", year: "2024" },
    description:
      "The ACC Women's Asia Cup is the continental championship for women's cricket in Asia, first played in 2004. Eight teams contest the tournament, which has been played in both ODI and T20 formats, and Sri Lanka won the 2024 edition, beating India in the final in Dambulla. WC Stats Pro covers the Women's Asia Cup with original news, verified against official sources.",
    image: "/images/womens-batting.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["womens-batting.jpg"],
    relatedTags: ["womens-asia-cup", "asia-cup"],
  },
  {
    slug: "icc-under-19-world-cup",
    name: "ICC Under-19 World Cup",
    short: "U19 World Cup",
    country: "international",
    type: "tournament",
    format: "ODI",
    gender: "Men",
    status: "active",
    founded: 1988,
    season: "Every 2 years",
    participants: 16,
    defendingChampion: { team: "Australia", year: "2024" },
    description:
      "The ICC Under-19 World Cup is the global championship for junior cricketers, first played in 1988. Sixteen teams contest the 50-over tournament every two years, and it has launched the careers of many of the game's biggest stars. Australia won the 2024 edition in South Africa. WC Stats Pro covers the Under-19 World Cup with original news, verified against official sources.",
    image: "/images/modern/px-30229973.jpg",
    imageCredit: CRICKET_IMAGE_CREDITS["modern/px-30229973.jpg"],
    officialWebsite: "https://www.icc-cricket.com",
    hubSlug: "icc",
    relatedTags: ["under-19-world-cup", "u19"],
  },
];

/* ---------------- helpers ---------------- */

export function leagueBySlug(slug: string): LeagueEntry | undefined {
  return LEAGUES.find((l) => l.slug === slug);
}

export function countryBySlug(slug: string): Country | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}

export function leaguesByCountry(countrySlug: string): LeagueEntry[] {
  return LEAGUES.filter(
    (l) => l.country === countrySlug && l.type === "league"
  );
}

export function allTournaments(): LeagueEntry[] {
  return LEAGUES.filter((l) => l.type === "tournament");
}

export function allLeaguesOnly(): LeagueEntry[] {
  return LEAGUES.filter((l) => l.type === "league");
}

export const LEAGUE_FORMATS: LeagueFormat[] = [
  "T20",
  "T10",
  "100-ball",
  "ODI",
  "Test",
  "Multi-format",
];
