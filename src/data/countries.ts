/**
 * Global Cricket Countries — the single source of truth for /countries/.
 *
 * FACTS ONLY. Every board, ICC status, nickname, ground and tournament
 * in this file is a stable, public fact. Anything we cannot verify is
 * left out on purpose — no invented fixtures, scores, results, squads,
 * points tables or statistics anywhere on the site. Captains and
 * rankings are omitted entirely: they change too often to keep accurate
 * without a live data feed.
 *
 * IMAGES: landmark photos come from Wikimedia Commons (CC BY / CC BY-SA /
 * public domain) and live in public/images/landmarks/ — credited in
 * public/images/IMAGE_CREDITS.md. Board and fixture links are included
 * only after verification (see the URL check in the project notes).
 */

export type CountryGroup = "major" | "other";

export interface CountryGround {
  name: string;
  city: string;
  note?: string;
}

export interface CountryLeague {
  name: string;
  /** /leagues/<slug>/ link when a WC Stats Pro league page exists. */
  leagueSlug?: string;
  note?: string;
}

export interface CountryFaq {
  q: string;
  a: string;
}

export interface CountryEntry {
  slug: string;
  name: string;
  flag: string;
  group: CountryGroup;
  board: string;
  /** Verified official board website. */
  boardUrl?: string;
  /** Verified official fixtures page. */
  boardFixturesUrl?: string;
  /** ICC membership + status, e.g. "Full Member · Test status since 1932". */
  iccStatus: string;
  menNickname?: string;
  womenNickname?: string;
  /** 1–2 sentence AEO summary shown at the top of the page. */
  summary: string;
  /** Unique factual overview, 60–120 words. */
  overview: string;
  domesticLeagues: CountryLeague[];
  /** High-confidence hosted/associated tournaments only. */
  tournamentsHosted: string[];
  grounds: CountryGround[];
  faqs: CountryFaq[];
  landmarkName: string;
  landmarkImage: string;
  landmarkCredit: string;
  /** Article tags used to find related WC Stats Pro news. */
  relatedTags: string[];
}

export const COUNTRIES: CountryEntry[] = [
  {
    slug: "india",
    name: "India",
    flag: "🇮🇳",
    group: "major",
    board: "Board of Control for Cricket in India (BCCI)",
    boardUrl: "https://www.bcci.tv",
    boardFixturesUrl: "https://www.bcci.tv/matches",
    iccStatus: "Full Member · Test status since 1932",
    menNickname: "Men in Blue",
    womenNickname: "Women in Blue",
    summary:
      "India is the world's biggest cricket nation — home of the IPL and WPL, two-time ODI World Cup winners, and the country that fills the world's largest cricket stadium.",
    overview:
      "India is the largest and richest cricket nation in the world. The Board of Control for Cricket in India (BCCI) runs the sport from Mumbai, and the men's national team — the Men in Blue — has won the ODI World Cup twice, in 1983 and 2011, and the T20 World Cup twice, in 2007 and 2024. The Indian Premier League, founded in 2008, is the world's biggest franchise league, and the Women's Premier League, launched in 2023, is the richest women's competition. India has hosted the ODI World Cup in 1987, 1996, 2011 and 2023, and the T20 World Cup in 2016. Cricket fills the Narendra Modi Stadium in Ahmedabad, the largest cricket stadium in the world.",
    domesticLeagues: [
      { name: "Indian Premier League (IPL)", leagueSlug: "ipl" },
      { name: "Women's Premier League (WPL)", leagueSlug: "wpl" },
      { name: "Ranji Trophy", note: "First-class domestic championship" },
      { name: "Syed Mushtaq Ali Trophy", note: "Domestic T20 championship" },
    ],
    tournamentsHosted: [
      "ODI World Cup 1987 (co-host)",
      "ODI World Cup 1996 (co-host)",
      "ODI World Cup 2011 (co-host, winners)",
      "T20 World Cup 2016",
      "ODI World Cup 2023",
    ],
    grounds: [
      { name: "Narendra Modi Stadium", city: "Ahmedabad", note: "Largest cricket stadium in the world" },
      { name: "Eden Gardens", city: "Kolkata" },
      { name: "Wankhede Stadium", city: "Mumbai" },
      { name: "M. Chinnaswamy Stadium", city: "Bengaluru" },
      { name: "Arun Jaitley Stadium", city: "New Delhi" },
      { name: "MA Chidambaram Stadium", city: "Chennai" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of India?",
        a: "India's men's national team, known as the Men in Blue, is run by the Board of Control for Cricket in India (BCCI). The women's team is India Women. Both play Test, ODI and T20I cricket, and India has won the ODI World Cup twice (1983 and 2011) and the T20 World Cup twice (2007 and 2024).",
      },
      {
        q: "Which cricket leagues are played in India?",
        a: "India's two franchise leagues are the Indian Premier League (IPL, men, since 2008) and the Women's Premier League (WPL, women, since 2023). The domestic calendar also includes the first-class Ranji Trophy and the Syed Mushtaq Ali Trophy for T20 cricket.",
      },
      {
        q: "What are the major cricket grounds in India?",
        a: "The most famous grounds are the Narendra Modi Stadium in Ahmedabad (the largest cricket stadium in the world), Eden Gardens in Kolkata, Wankhede Stadium in Mumbai, M. Chinnaswamy Stadium in Bengaluru, Arun Jaitley Stadium in New Delhi and MA Chidambaram Stadium in Chennai.",
      },
      {
        q: "Where can I find India cricket fixtures?",
        a: "The BCCI publishes India's fixtures on its official website, bcci.tv. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments has India hosted?",
        a: "India has hosted the ODI World Cup in 1987, 1996, 2011 and 2023, and the T20 World Cup in 2016. India won the 2011 ODI World Cup on home soil, beating Sri Lanka in the final at the Wankhede Stadium in Mumbai.",
      },
    ],
    landmarkName: "Taj Mahal, Agra",
    landmarkImage: "/images/landmarks/india.jpg",
    landmarkCredit: "Photo: Antrix3, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["india", "ipl", "wpl"],
  },
  {
    slug: "pakistan",
    name: "Pakistan",
    flag: "🇵🇰",
    group: "major",
    board: "Pakistan Cricket Board (PCB)",
    boardUrl: "https://www.pcb.com.pk",
    iccStatus: "Full Member · Test status since 1952",
    menNickname: "Green Shirts",
    womenNickname: "Pakistan Women",
    summary:
      "Pakistan is home of the PSL, famous for fast bowling and some of the loudest crowds in the game — 1992 World Cup winners and 2017 Champions Trophy winners.",
    overview:
      "Pakistan has been a Full Member of the ICC since 1952, the year it first played Test cricket. The men's national team, known as the Green Shirts, won the ODI World Cup in 1992 under Imran Khan and the Champions Trophy in 2017, and reached the T20 World Cup final in 2007 before winning the title in 2009. The Pakistan Super League, founded in 2016, is the country's franchise T20 competition and is known for fast bowling, late drama and huge crowds. International cricket returned to Pakistan in full in the late 2010s, and Lahore, Karachi, Rawalpindi and Multan now host regular home series.",
    domesticLeagues: [
      { name: "Pakistan Super League (PSL)", leagueSlug: "psl" },
      { name: "Quaid-e-Azam Trophy", note: "First-class domestic championship" },
      { name: "National T20 Cup", note: "Domestic T20 championship" },
    ],
    tournamentsHosted: [
      "ODI World Cup 1987 (co-host)",
      "ODI World Cup 1996 (co-host)",
      "Champions Trophy 2025",
    ],
    grounds: [
      { name: "Gaddafi Stadium", city: "Lahore" },
      { name: "National Stadium", city: "Karachi" },
      { name: "Rawalpindi Cricket Stadium", city: "Rawalpindi" },
      { name: "Multan Cricket Stadium", city: "Multan" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Pakistan?",
        a: "Pakistan's men's national team, known as the Green Shirts, is run by the Pakistan Cricket Board (PCB). Pakistan has played Test cricket since 1952, won the ODI World Cup in 1992, and won the Champions Trophy in 2017. The women's team is Pakistan Women.",
      },
      {
        q: "Which cricket leagues are played in Pakistan?",
        a: "The Pakistan Super League (PSL) is Pakistan's franchise T20 league, founded in 2016. The domestic calendar also includes the first-class Quaid-e-Azam Trophy and the National T20 Cup.",
      },
      {
        q: "What are the major cricket grounds in Pakistan?",
        a: "The main international grounds are Gaddafi Stadium in Lahore, the National Stadium in Karachi, Rawalpindi Cricket Stadium and Multan Cricket Stadium. PSL matches are split between these four cities.",
      },
      {
        q: "Where can I find Pakistan cricket fixtures?",
        a: "The Pakistan Cricket Board publishes fixtures on its official website, pcb.com.pk. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Pakistan?",
        a: "Pakistan co-hosted the ODI World Cup in 1987 and 1996, won the World Cup in Australia in 1992, and hosted the Champions Trophy in 2025.",
      },
    ],
    landmarkName: "Faisal Mosque, Islamabad",
    landmarkImage: "/images/landmarks/pakistan.jpg",
    landmarkCredit: "Photo: Fassifarooq, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["pakistan", "psl"],
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    group: "major",
    board: "Cricket Australia (CA)",
    boardUrl: "https://www.cricket.com.au",
    boardFixturesUrl: "https://www.cricket.com.au/matches",
    iccStatus: "Full Member · Test status since 1877",
    menNickname: "Baggy Greens",
    womenNickname: "Southern Stars",
    summary:
      "Australia has played Test cricket since 1877 and holds the most ODI World Cup titles — home of the Big Bash, the summer holiday T20 league.",
    overview:
      "Australia played in the first-ever Test match, against England at the Melbourne Cricket Ground in 1877, and remains one of the strongest teams in every format. The men's team has won the ODI World Cup six times — more than any other country — and the women's team, long known as the Southern Stars, is the most successful in women's cricket. The Big Bash League and Women's Big Bash League run through the Australian summer holidays and are the heartbeat of the season. Australia co-hosted the World Cup in 1992 and 2015, winning the 2015 edition at home, and hosted the T20 World Cup in 2022.",
    domesticLeagues: [
      { name: "Big Bash League (BBL)", leagueSlug: "bbl" },
      { name: "Women's Big Bash League (WBBL)", leagueSlug: "wbbl" },
      { name: "Sheffield Shield", note: "First-class domestic championship" },
      { name: "Marsh One-Day Cup", note: "Domestic one-day championship" },
    ],
    tournamentsHosted: [
      "ODI World Cup 1992 (co-host)",
      "ODI World Cup 2015 (co-host, winners)",
      "T20 World Cup 2022",
    ],
    grounds: [
      { name: "Melbourne Cricket Ground", city: "Melbourne" },
      { name: "Sydney Cricket Ground", city: "Sydney" },
      { name: "The Gabba", city: "Brisbane" },
      { name: "Adelaide Oval", city: "Adelaide" },
      { name: "Optus Stadium", city: "Perth" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Australia?",
        a: "Australia's men's national team, known as the Baggy Greens in Test cricket, is run by Cricket Australia. Australia has played Test cricket since 1877 and has won the ODI World Cup six times, more than any other country. The women's team, long known as the Southern Stars, is the most successful in women's cricket.",
      },
      {
        q: "Which cricket leagues are played in Australia?",
        a: "The Big Bash League (BBL, men) and Women's Big Bash League (WBBL, women) are Australia's franchise T20 leagues, played through the summer holidays. The domestic calendar also includes the first-class Sheffield Shield and the Marsh One-Day Cup.",
      },
      {
        q: "What are the major cricket grounds in Australia?",
        a: "The most famous grounds are the Melbourne Cricket Ground, the Sydney Cricket Ground, The Gabba in Brisbane, Adelaide Oval and Optus Stadium in Perth. The first Test match was played at the MCG in 1877.",
      },
      {
        q: "Where can I find Australia cricket fixtures?",
        a: "Cricket Australia publishes fixtures on its official website, cricket.com.au. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments has Australia hosted?",
        a: "Australia co-hosted the ODI World Cup in 1992 and 2015 — winning the 2015 edition at the MCG — and hosted the T20 World Cup in 2022.",
      },
    ],
    landmarkName: "Sydney Opera House",
    landmarkImage: "/images/landmarks/australia.jpg",
    landmarkCredit: "Photo: Benh LIEU SONG, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["australia", "bbl", "wbbl"],
  },
  {
    slug: "england",
    name: "England",
    flag: "🏴󐁧󐁢󐁥󐁮󐁧󐁿",
    group: "major",
    board: "England and Wales Cricket Board (ECB)",
    boardUrl: "https://www.ecb.co.uk",
    iccStatus: "Full Member · Test status since 1877",
    menNickname: "Three Lions",
    womenNickname: "England Women",
    summary:
      "England and Wales invented the sport and host its most famous ground, Lord's — 2019 World Cup winners and home of The Hundred and the Vitality Blast.",
    overview:
      "England and Wales invented cricket, and the national team — representing both countries under the England and Wales Cricket Board (ECB) — played in the first Test match, against Australia in 1877. England won its first ODI World Cup at Lord's in 2019, beating New Zealand in a tied final decided on a boundary countback, and won the T20 World Cup in 2010 and 2022. The Hundred, launched in 2021, and the Vitality Blast are England's short-format competitions, and the County Championship is the oldest first-class competition in the world. Lord's in London, the home of cricket, has hosted more international matches than any other ground.",
    domesticLeagues: [
      { name: "The Hundred", leagueSlug: "the-hundred" },
      { name: "Women's Hundred", leagueSlug: "womens-hundred" },
      { name: "Vitality Blast", leagueSlug: "vitality-blast" },
      { name: "County Championship", note: "First-class county championship" },
    ],
    tournamentsHosted: [
      "ODI World Cup 1975",
      "ODI World Cup 1979",
      "ODI World Cup 1983",
      "ODI World Cup 1999",
      "ODI World Cup 2019 (winners)",
      "Champions Trophy 2013",
      "Champions Trophy 2017",
    ],
    grounds: [
      { name: "Lord's Cricket Ground", city: "London", note: "Home of cricket" },
      { name: "The Oval", city: "London" },
      { name: "Edgbaston", city: "Birmingham" },
      { name: "Old Trafford", city: "Manchester" },
      { name: "Headingley", city: "Leeds" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of England?",
        a: "The England men's team represents England and Wales and is run by the England and Wales Cricket Board (ECB). England has played Test cricket since 1877, won the ODI World Cup in 2019 and the T20 World Cup in 2010 and 2022. The women's team is England Women.",
      },
      {
        q: "Which cricket leagues are played in England?",
        a: "England's short-format competitions are The Hundred (men and women), launched in 2021, and the Vitality Blast (men's T20). The County Championship is the oldest first-class competition in the world.",
      },
      {
        q: "What are the major cricket grounds in England?",
        a: "Lord's in London is the home of cricket. The Oval, also in London, hosted the first Test match in England. Edgbaston in Birmingham, Old Trafford in Manchester and Headingley in Leeds are the other famous Test grounds.",
      },
      {
        q: "Where can I find England cricket fixtures?",
        a: "The ECB publishes fixtures on its official website, ecb.co.uk. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments has England hosted?",
        a: "England hosted the first three ODI World Cups (1975, 1979 and 1983), the 1999 World Cup, and the 2019 World Cup, which England won at Lord's. England also hosted the Champions Trophy in 2013 and 2017.",
      },
    ],
    landmarkName: "Big Ben (Elizabeth Tower), London",
    landmarkImage: "/images/landmarks/england-wales.jpg",
    landmarkCredit: "Photo: Colin, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["england", "the-hundred", "vitality-blast"],
  },
  {
    slug: "south-africa",
    name: "South Africa",
    flag: "🇿🇦",
    group: "major",
    board: "Cricket South Africa (CSA)",
    boardUrl: "https://cricket.co.za",
    iccStatus: "Full Member · Test status since 1889",
    menNickname: "Proteas",
    womenNickname: "Proteas Women",
    summary:
      "South Africa's Proteas play at some of the most beautiful grounds in world cricket — home of the SA20, one of the youngest and most entertaining franchise leagues.",
    overview:
      "South Africa first played Test cricket in 1889, then spent 22 years out of the international game before readmission in 1991. Since then the Proteas have been one of the strongest teams in the world, reaching the T20 World Cup final in 2024 and winning the World Test Championship in 2025. South Africa hosted the 2003 ODI World Cup and the first T20 World Cup in 2007. The SA20, launched in 2023, is one of the youngest franchise leagues and one of the most entertaining. Newlands in Cape Town, with Table Mountain behind it, is one of the most beautiful cricket grounds anywhere.",
    domesticLeagues: [
      { name: "SA20", leagueSlug: "sa20" },
      { name: "CSA T20 Challenge", leagueSlug: "csa-t20-challenge" },
      { name: "CSA 4-Day Series", note: "First-class domestic championship" },
    ],
    tournamentsHosted: [
      "ODI World Cup 2003",
      "T20 World Cup 2007 (inaugural edition)",
      "Champions Trophy 2009",
    ],
    grounds: [
      { name: "Newlands", city: "Cape Town" },
      { name: "Wanderers Stadium", city: "Johannesburg" },
      { name: "SuperSport Park", city: "Centurion" },
      { name: "Kingsmead", city: "Durban" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of South Africa?",
        a: "South Africa's men's national team, known as the Proteas, is run by Cricket South Africa (CSA). South Africa first played Test cricket in 1889, returned to international cricket in 1991, reached the T20 World Cup final in 2024 and won the World Test Championship in 2025. The women's team is the Proteas Women.",
      },
      {
        q: "Which cricket leagues are played in South Africa?",
        a: "The SA20 is South Africa's franchise T20 league, launched in 2023. The domestic calendar also includes the CSA T20 Challenge and the CSA 4-Day Series, the first-class championship.",
      },
      {
        q: "What are the major cricket grounds in South Africa?",
        a: "The most famous grounds are Newlands in Cape Town, the Wanderers in Johannesburg, SuperSport Park in Centurion and Kingsmead in Durban. Newlands, with Table Mountain behind it, is one of the most photographed grounds in world cricket.",
      },
      {
        q: "Where can I find South Africa cricket fixtures?",
        a: "Cricket South Africa publishes fixtures on its official website, cricket.co.za. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments has South Africa hosted?",
        a: "South Africa hosted the ODI World Cup in 2003, the first T20 World Cup in 2007 and the Champions Trophy in 2009.",
      },
    ],
    landmarkName: "Table Mountain, Cape Town",
    landmarkImage: "/images/landmarks/south-africa.jpg",
    landmarkCredit: "Photo: Dietmar Rabich, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["south-africa", "sa20"],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    flag: "🇳🇿",
    group: "major",
    board: "New Zealand Cricket (NZC)",
    boardUrl: "https://www.nzc.nz",
    iccStatus: "Full Member · Test status since 1930",
    menNickname: "Black Caps",
    womenNickname: "White Ferns",
    summary:
      "New Zealand's Black Caps and White Ferns punch far above their weight — inaugural World Test Championship winners and home of the Super Smash summer T20 league.",
    overview:
      "New Zealand has played Test cricket since 1930 and, despite a small population, is one of the most consistent teams in the world. The Black Caps won the first World Test Championship in 2021, beating India in the final, and reached the ODI World Cup final in 2015 and 2019. The women's team, the White Ferns, won the ODI World Cup in 2000 and the T20 World Cup in 2024. The Super Smash pairs men's and women's T20 through the New Zealand summer. New Zealand co-hosted the World Cup in 1992 and 2015 and hosted the Women's World Cup in 2022.",
    domesticLeagues: [
      { name: "Super Smash", leagueSlug: "super-smash" },
      { name: "Plunket Shield", note: "First-class domestic championship" },
      { name: "Ford Trophy", note: "Domestic one-day championship" },
    ],
    tournamentsHosted: [
      "ODI World Cup 1992 (co-host)",
      "ODI World Cup 2015 (co-host)",
      "Women's World Cup 2022",
    ],
    grounds: [
      { name: "Basin Reserve", city: "Wellington" },
      { name: "Eden Park", city: "Auckland" },
      { name: "Hagley Oval", city: "Christchurch" },
      { name: "Seddon Park", city: "Hamilton" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of New Zealand?",
        a: "New Zealand's men's national team, known as the Black Caps, is run by New Zealand Cricket (NZC). New Zealand has played Test cricket since 1930 and won the first World Test Championship in 2021. The women's team is the White Ferns, who won the ODI World Cup in 2000 and the T20 World Cup in 2024.",
      },
      {
        q: "Which cricket leagues are played in New Zealand?",
        a: "The Super Smash is New Zealand's T20 league, with men's and women's competitions played side by side through the summer. The domestic calendar also includes the first-class Plunket Shield and the one-day Ford Trophy.",
      },
      {
        q: "What are the major cricket grounds in New Zealand?",
        a: "The most famous grounds are the Basin Reserve in Wellington, Eden Park in Auckland, Hagley Oval in Christchurch and Seddon Park in Hamilton. Eden Park hosted the 2015 World Cup final.",
      },
      {
        q: "Where can I find New Zealand cricket fixtures?",
        a: "New Zealand Cricket publishes fixtures on its official website, nzc.nz. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments has New Zealand hosted?",
        a: "New Zealand co-hosted the ODI World Cup in 1992 and 2015, and hosted the Women's World Cup in 2022.",
      },
    ],
    landmarkName: "Sky Tower, Auckland",
    landmarkImage: "/images/landmarks/new-zealand.jpg",
    landmarkCredit: "Photo: Krzysztof Golik, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["new-zealand", "super-smash"],
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    flag: "🇱🇰",
    group: "major",
    board: "Sri Lanka Cricket (SLC)",
    boardUrl: "https://www.srilankacricket.lk",
    iccStatus: "Full Member · Test status since 1982",
    menNickname: "Lions",
    womenNickname: "Sri Lanka Women",
    summary:
      "Sri Lanka's Lions won the 1996 World Cup and the 2014 T20 World Cup — home of the LPL and the famous Galle fortress by the sea.",
    overview:
      "Sri Lanka became a Full Member of the ICC in 1982 and won the ODI World Cup in 1996, beating Australia in the final in Lahore, in one of the great underdog stories in cricket. Sri Lanka also won the T20 World Cup in 2014 and reached the ODI World Cup final again in 2007 and 2011, the second time as co-hosts. The Lanka Premier League, founded in 2020, gives the island's young players a stage alongside overseas stars every July. Galle International Stadium, with its fort and ocean views, is one of the most distinctive Test grounds in the world.",
    domesticLeagues: [
      { name: "Lanka Premier League (LPL)", leagueSlug: "lpl" },
      { name: "Major League Tournament", note: "First-class domestic championship" },
    ],
    tournamentsHosted: [
      "ODI World Cup 1996 (co-host, winners)",
      "ODI World Cup 2011 (co-host)",
    ],
    grounds: [
      { name: "Galle International Stadium", city: "Galle" },
      { name: "R. Premadasa Stadium", city: "Colombo" },
      { name: "Pallekele International Cricket Stadium", city: "Kandy" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Sri Lanka?",
        a: "Sri Lanka's men's national team, known as the Lions, is run by Sri Lanka Cricket (SLC). Sri Lanka has played Test cricket since 1982, won the ODI World Cup in 1996 and the T20 World Cup in 2014. The women's team is Sri Lanka Women.",
      },
      {
        q: "Which cricket leagues are played in Sri Lanka?",
        a: "The Lanka Premier League (LPL) is Sri Lanka's franchise T20 league, founded in 2020. The domestic calendar also includes the first-class Major League Tournament.",
      },
      {
        q: "What are the major cricket grounds in Sri Lanka?",
        a: "The most famous grounds are Galle International Stadium, with its fort and ocean views, R. Premadasa Stadium in Colombo and Pallekele International Cricket Stadium in Kandy.",
      },
      {
        q: "Where can I find Sri Lanka cricket fixtures?",
        a: "Sri Lanka Cricket publishes fixtures on its official website, srilankacricket.lk. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Sri Lanka?",
        a: "Sri Lanka co-hosted the ODI World Cup in 1996 — and won it — and again in 2011. Sri Lanka won the T20 World Cup in 2014 in Bangladesh.",
      },
    ],
    landmarkName: "Sigiriya Rock",
    landmarkImage: "/images/landmarks/sri-lanka.jpg",
    landmarkCredit:
      "Photo: Zarniwoop und Zarquon, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["sri-lanka", "lpl"],
  },
  {
    slug: "bangladesh",
    name: "Bangladesh",
    flag: "🇧🇩",
    group: "major",
    board: "Bangladesh Cricket Board (BCB)",
    boardUrl: "https://www.tigercricket.com.bd",
    boardFixturesUrl: "https://www.tigercricket.com.bd/fixtures",
    iccStatus: "Full Member · Test status since 2000",
    menNickname: "Tigers",
    womenNickname: "Bangladesh Women",
    summary:
      "Bangladesh's Tigers play in front of some of the loudest crowds in cricket — home of the BPL and host of the 2014 T20 World Cup.",
    overview:
      "Bangladesh became a Full Member of the ICC in 2000, the year it first played Test cricket, after winning the 1997 ICC Trophy to qualify for the 1999 World Cup. The Tigers have grown into one of the strongest teams in white-ball cricket, especially at home, where the crowds at Mirpur are among the loudest in the game. The Bangladesh Premier League, founded in 2012, fills stadiums in Dhaka, Chattogram and Sylhet every winter. Bangladesh co-hosted the ODI World Cup in 2011 and hosted the T20 World Cup in 2014.",
    domesticLeagues: [
      { name: "Bangladesh Premier League (BPL)", leagueSlug: "bpl" },
      { name: "National Cricket League", note: "First-class domestic championship" },
      { name: "Dhaka Premier Division Cricket League", note: "Domestic one-day championship" },
    ],
    tournamentsHosted: [
      "ODI World Cup 2011 (co-host)",
      "T20 World Cup 2014",
    ],
    grounds: [
      { name: "Sher-e-Bangla National Cricket Stadium", city: "Mirpur, Dhaka" },
      { name: "Zahur Ahmed Chowdhury Stadium", city: "Chattogram" },
      { name: "Sylhet International Cricket Stadium", city: "Sylhet" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Bangladesh?",
        a: "Bangladesh's men's national team, known as the Tigers, is run by the Bangladesh Cricket Board (BCB). Bangladesh has played Test cricket since 2000 and is one of the strongest white-ball teams in the world, especially at home. The women's team is Bangladesh Women.",
      },
      {
        q: "Which cricket leagues are played in Bangladesh?",
        a: "The Bangladesh Premier League (BPL) is Bangladesh's franchise T20 league, founded in 2012. The domestic calendar also includes the first-class National Cricket League and the Dhaka Premier Division Cricket League.",
      },
      {
        q: "What are the major cricket grounds in Bangladesh?",
        a: "The main international grounds are the Sher-e-Bangla National Cricket Stadium in Mirpur, Dhaka, the Zahur Ahmed Chowdhury Stadium in Chattogram and the Sylhet International Cricket Stadium.",
      },
      {
        q: "Where can I find Bangladesh cricket fixtures?",
        a: "The Bangladesh Cricket Board publishes fixtures on its official website, tigercricket.com.bd. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments has Bangladesh hosted?",
        a: "Bangladesh co-hosted the ODI World Cup in 2011 and hosted the T20 World Cup in 2014.",
      },
    ],
    landmarkName: "National Parliament House, Dhaka",
    landmarkImage: "/images/landmarks/bangladesh.jpg",
    landmarkCredit:
      "Photo: Ali Morshed Noton, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["bangladesh", "bpl"],
  },
  {
    slug: "afghanistan",
    name: "Afghanistan",
    flag: "🇦🇫",
    group: "major",
    board: "Afghanistan Cricket Board (ACB)",
    boardUrl: "https://cricket.af",
    iccStatus: "Full Member since 2017 · Test status since 2017",
    menNickname: "Afghan Atalan",
    summary:
      "Afghanistan is one of world cricket's great rise stories — from refugee camps to Full Member in under two decades, with a fearsome spin attack and the Shpageeza League at home.",
    overview:
      "Afghanistan's rise is one of the great stories in world cricket. The game grew in refugee camps in Pakistan in the 1990s, and the national team climbed from the lowest divisions of world cricket to Full Membership of the ICC in 2017, playing its first Test against India in 2018. Afghanistan's spin bowlers are among the most feared in the world, and the team reached the T20 World Cup semi-finals in 2024. The Shpageeza Cricket League is the country's franchise T20 competition. Because Afghanistan has no international-standard home ground, its home matches are played in the UAE and India.",
    domesticLeagues: [
      { name: "Shpageeza Cricket League", leagueSlug: "shpageeza" },
      { name: "Ahmad Shah Abdali 4-day Tournament", note: "First-class domestic championship" },
    ],
    tournamentsHosted: [],
    grounds: [
      { name: "Alokozay Kabul International Cricket Ground", city: "Kabul", note: "Main domestic ground" },
      { name: "Sharjah Cricket Stadium", city: "Sharjah, UAE", note: "Regular home venue" },
      { name: "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Stadium", city: "Lucknow, India", note: "Home venue" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Afghanistan?",
        a: "Afghanistan's men's national team, known as the Afghan Atalan, is run by the Afghanistan Cricket Board (ACB). Afghanistan became a Full Member of the ICC in 2017 and played its first Test against India in 2018. The team reached the T20 World Cup semi-finals in 2024.",
      },
      {
        q: "Which cricket leagues are played in Afghanistan?",
        a: "The Shpageeza Cricket League is Afghanistan's franchise T20 competition. The domestic calendar also includes the Ahmad Shah Abdali 4-day Tournament, the first-class championship.",
      },
      {
        q: "Where does Afghanistan play its home matches?",
        a: "Afghanistan has no international-standard home ground, so its home matches are played in the UAE — usually at Sharjah Cricket Stadium — and in India, including Lucknow. Domestic cricket is centred on the Alokozay Kabul International Cricket Ground.",
      },
      {
        q: "Where can I find Afghanistan cricket fixtures?",
        a: "The Afghanistan Cricket Board publishes fixtures on its official website, cricket.af. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Afghanistan?",
        a: "Afghanistan has not hosted an ICC tournament. The team qualified for its first ODI World Cup in 2015 and reached the T20 World Cup semi-finals in 2024.",
      },
    ],
    landmarkName: "Darul Aman Palace, Kabul",
    landmarkImage: "/images/landmarks/afghanistan.jpg",
    landmarkCredit: "Photo: Ninara, Wikimedia Commons (CC BY 2.0)",
    relatedTags: ["afghanistan", "shpageeza"],
  },
  {
    slug: "west-indies",
    name: "West Indies",
    flag: "🌴",
    group: "major",
    board: "Cricket West Indies (CWI)",
    boardUrl: "https://www.windiescricket.com",
    boardFixturesUrl: "https://www.windiescricket.com/fixtures",
    iccStatus: "Full Member · Test status since 1928",
    menNickname: "Men in Maroon",
    womenNickname: "Windies Women",
    summary:
      "The West Indies is where cricket meets carnival — two-time ODI World Cup winners, two-time T20 World Cup winners, and home of the CPL, the game's great party league.",
    overview:
      "The West Indies is a team of fifteen Caribbean nations and territories playing together under Cricket West Indies, and for two decades it was the most feared team in the world. The West Indies won the first two ODI World Cups, in 1975 and 1979, and the T20 World Cup in 2012 and 2016, the only team to win the T20 title twice. The Caribbean Premier League, founded in 2013, is the game's great party league, filling grounds from Barbados to Guyana every summer. The West Indies hosted the ODI World Cup in 2007, the T20 World Cup in 2010 and co-hosted the T20 World Cup in 2024.",
    domesticLeagues: [
      { name: "Caribbean Premier League (CPL)", leagueSlug: "caribbean-premier-league" },
      { name: "Women's Caribbean Premier League (WCPL)", leagueSlug: "womens-caribbean-premier-league" },
      { name: "Regional Four Day Competition", note: "First-class domestic championship" },
      { name: "Super50 Cup", note: "Domestic one-day championship" },
    ],
    tournamentsHosted: [
      "ODI World Cup 2007",
      "T20 World Cup 2010",
      "T20 World Cup 2024 (co-host)",
    ],
    grounds: [
      { name: "Kensington Oval", city: "Bridgetown, Barbados" },
      { name: "Sabina Park", city: "Kingston, Jamaica" },
      { name: "Queen's Park Oval", city: "Port of Spain, Trinidad" },
      { name: "Providence Stadium", city: "Georgetown, Guyana" },
      { name: "Daren Sammy National Cricket Stadium", city: "Gros Islet, St Lucia" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of West Indies?",
        a: "The West Indies is a team of fifteen Caribbean nations and territories playing together under Cricket West Indies (CWI). Known as the Men in Maroon, the West Indies won the first two ODI World Cups (1975 and 1979) and the T20 World Cup in 2012 and 2016. The women's team is the Windies Women.",
      },
      {
        q: "Which cricket leagues are played in West Indies?",
        a: "The Caribbean Premier League (CPL, men) and Women's Caribbean Premier League (WCPL, women) are the region's franchise T20 leagues. The domestic calendar also includes the first-class Regional Four Day Competition and the one-day Super50 Cup.",
      },
      {
        q: "What are the major cricket grounds in West Indies?",
        a: "The most famous grounds are Kensington Oval in Barbados, Sabina Park in Jamaica, Queen's Park Oval in Trinidad, Providence Stadium in Guyana and the Daren Sammy National Cricket Stadium in St Lucia.",
      },
      {
        q: "Where can I find West Indies cricket fixtures?",
        a: "Cricket West Indies publishes fixtures on its official website, windiescricket.com. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments has West Indies hosted?",
        a: "The West Indies hosted the ODI World Cup in 2007, the T20 World Cup in 2010 and co-hosted the T20 World Cup in 2024 with the United States.",
      },
    ],
    landmarkName: "Kensington Oval, Barbados",
    landmarkImage: "/images/landmarks/west-indies.jpg",
    landmarkCredit: "Photo: ROxBo, Wikimedia Commons (Public domain)",
    relatedTags: ["west-indies", "cpl", "caribbean-premier-league"],
  },
  {
    slug: "ireland",
    name: "Ireland",
    flag: "🇮🇪",
    group: "other",
    board: "Cricket Ireland",
    boardUrl: "https://www.cricketireland.ie",
    iccStatus: "Full Member since 2017 · Test status since 2017",
    summary:
      "Ireland became a Full Member in 2017 after famous World Cup wins over Pakistan and England — a small island with a fast-growing cricket culture.",
    overview:
      "Ireland's cricket story is one of the great modern rises. The team announced itself by beating Pakistan at the 2007 World Cup and England at the 2011 World Cup, then won Full Membership of the ICC in 2017 and played its first Test against Pakistan in 2018. Ireland plays its home matches at Malahide near Dublin and Stormont in Belfast. The Inter-Provincial Trophy is the domestic T20 competition, feeding a national team that now plays Tests, ODIs and T20Is against the world's best sides.",
    domesticLeagues: [
      { name: "Inter-Provincial Trophy", note: "Domestic T20 competition" },
      { name: "Inter-Provincial Championship", note: "First-class domestic championship" },
    ],
    tournamentsHosted: [
      "ODI World Cup 1999 (hosted one match)",
    ],
    grounds: [
      { name: "Malahide Cricket Club Ground", city: "Dublin" },
      { name: "Stormont", city: "Belfast" },
      { name: "Castle Avenue", city: "Dublin" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Ireland?",
        a: "Ireland's men's national team is run by Cricket Ireland. Ireland became a Full Member of the ICC in 2017 and played its first Test against Pakistan in 2018. The women's team is Ireland Women.",
      },
      {
        q: "Which cricket leagues are played in Ireland?",
        a: "The Inter-Provincial Trophy is Ireland's domestic T20 competition, played between Leinster Lightning, Northern Knights and Munster Reds. The Inter-Provincial Championship is the first-class competition.",
      },
      {
        q: "What are the major cricket grounds in Ireland?",
        a: "Ireland's home grounds are the Malahide Cricket Club Ground near Dublin, Stormont in Belfast and Castle Avenue in Dublin.",
      },
      {
        q: "Where can I find Ireland cricket fixtures?",
        a: "Cricket Ireland publishes fixtures on its official website, cricketireland.ie. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Ireland?",
        a: "Ireland hosted one match at the 1999 ODI World Cup. The team's most famous results are the wins over Pakistan at the 2007 World Cup and England at the 2011 World Cup.",
      },
    ],
    landmarkName: "Cliffs of Moher",
    landmarkImage: "/images/landmarks/ireland.jpg",
    landmarkCredit: "Photo: Suicasmo, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["ireland"],
  },
  {
    slug: "zimbabwe",
    name: "Zimbabwe",
    flag: "🇿🇼",
    group: "other",
    board: "Zimbabwe Cricket (ZC)",
    boardUrl: "https://www.zimcricket.org",
    boardFixturesUrl: "https://www.zimcricket.org/fixtures",
    iccStatus: "Full Member · Test status since 1992",
    menNickname: "Chevrons",
    womenNickname: "Zimbabwe Women",
    summary:
      "Zimbabwe's Chevrons play at Harare Sports Club and Queens Sports Club — 1992 Test debutants who co-hosted the 2003 World Cup.",
    overview:
      "Zimbabwe has played Test cricket since 1992, when it became a Full Member of the ICC. The Chevrons' most famous win came at the 1999 World Cup, beating South Africa, and the team has produced world-class players including the Flower brothers, Andy and Grant. Zimbabwe co-hosted the 2003 World Cup with South Africa and Kenya. Domestic cricket is built around the Logan Cup, the first-class championship, and the national team plays its home matches at Harare Sports Club and Queens Sports Club in Bulawayo.",
    domesticLeagues: [
      { name: "Logan Cup", note: "First-class domestic championship" },
      { name: "Zimbabwe Domestic Twenty20", note: "Domestic T20 competition" },
    ],
    tournamentsHosted: [
      "ODI World Cup 2003 (co-host)",
    ],
    grounds: [
      { name: "Harare Sports Club", city: "Harare" },
      { name: "Queens Sports Club", city: "Bulawayo" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Zimbabwe?",
        a: "Zimbabwe's men's national team, known as the Chevrons, is run by Zimbabwe Cricket (ZC). Zimbabwe has played Test cricket since 1992. The women's team is Zimbabwe Women.",
      },
      {
        q: "Which cricket leagues are played in Zimbabwe?",
        a: "The Logan Cup is Zimbabwe's first-class domestic championship, and the Zimbabwe Domestic Twenty20 is the domestic T20 competition.",
      },
      {
        q: "What are the major cricket grounds in Zimbabwe?",
        a: "Zimbabwe's home grounds are Harare Sports Club in Harare and Queens Sports Club in Bulawayo.",
      },
      {
        q: "Where can I find Zimbabwe cricket fixtures?",
        a: "Zimbabwe Cricket publishes fixtures on its official website, zimcricket.org. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Zimbabwe?",
        a: "Zimbabwe co-hosted the ODI World Cup in 2003 with South Africa and Kenya. The Chevrons' most famous World Cup win came in 1999, beating South Africa.",
      },
    ],
    landmarkName: "Victoria Falls",
    landmarkImage: "/images/landmarks/zimbabwe.jpg",
    landmarkCredit: "Photo: Bernard Gagnon, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["zimbabwe"],
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    flag: "🇳🇱",
    group: "other",
    board: "Royal Dutch Cricket Association (KNCB)",
    boardUrl: "https://www.kncb.nl",
    iccStatus: "Associate Member · ODI status",
    summary:
      "The Netherlands is one of Europe's strongest Associate teams — famous for World Cup upsets, including wins over South Africa and Bangladesh at the 2023 World Cup.",
    overview:
      "The Netherlands is one of the strongest Associate Members in world cricket, with ODI status and a history of World Cup upsets. The Dutch beat South Africa and Bangladesh at the 2023 ODI World Cup and have played in five T20 World Cups. Cricket in the Netherlands is centred on Amsterdam and Rotterdam, where the VRA Cricket Ground and Hazelaarweg host international matches. The Topklasse is the country's top domestic league, and the Dutch T20 Cup is the short-format competition.",
    domesticLeagues: [
      { name: "Topklasse", note: "Top domestic league" },
      { name: "Dutch T20 Cup", note: "Domestic T20 competition" },
    ],
    tournamentsHosted: [
      "ODI World Cup 1999 (hosted one match)",
    ],
    grounds: [
      { name: "VRA Cricket Ground", city: "Amstelveen" },
      { name: "Hazelaarweg", city: "Rotterdam" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Netherlands?",
        a: "The Netherlands men's national team is run by the Royal Dutch Cricket Association (KNCB). The Netherlands is an Associate Member of the ICC with ODI status, and has played in five T20 World Cups. The women's team is Netherlands Women.",
      },
      {
        q: "Which cricket leagues are played in Netherlands?",
        a: "The Topklasse is the Netherlands' top domestic league, and the Dutch T20 Cup is the short-format competition.",
      },
      {
        q: "What are the major cricket grounds in Netherlands?",
        a: "The main international grounds are the VRA Cricket Ground in Amstelveen and Hazelaarweg in Rotterdam.",
      },
      {
        q: "Where can I find Netherlands cricket fixtures?",
        a: "The KNCB publishes fixtures on its official website, kncb.nl. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Netherlands?",
        a: "The Netherlands hosted one match at the 1999 ODI World Cup. The team's most famous results are the wins over South Africa and Bangladesh at the 2023 ODI World Cup.",
      },
    ],
    landmarkName: "Kinderdijk Windmills",
    landmarkImage: "/images/landmarks/netherlands.jpg",
    landmarkCredit: "Photo: John Samuel, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["netherlands"],
  },
  {
    slug: "scotland",
    name: "Scotland",
    flag: "🏴󐁧󐁢󐁳󐁣󐁴󐁿",
    group: "other",
    board: "Cricket Scotland",
    boardUrl: "https://www.cricketscotland.com",
    boardFixturesUrl: "https://www.cricketscotland.com/fixtures",
    iccStatus: "Associate Member · ODI status",
    summary:
      "Scotland is one of Europe's leading Associate teams — famous for beating England at The Grange in 2018 and for regular T20 World Cup appearances.",
    overview:
      "Scotland is one of the strongest Associate Members in world cricket, with ODI status and regular appearances at T20 World Cups. The team's most famous win came in 2018, beating England at The Grange in Edinburgh in a one-off ODI. Scotland hosted two matches at the 1999 ODI World Cup and plays its home matches at The Grange in Edinburgh and Mannofield in Aberdeen. The Scottish Cup and the regional leagues form the domestic structure that feeds the national team.",
    domesticLeagues: [
      { name: "Scottish Cup", note: "Domestic one-day cup competition" },
      { name: "Eastern and Western Premier Leagues", note: "Regional top divisions" },
    ],
    tournamentsHosted: [
      "ODI World Cup 1999 (hosted two matches)",
    ],
    grounds: [
      { name: "The Grange", city: "Edinburgh" },
      { name: "Mannofield", city: "Aberdeen" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Scotland?",
        a: "Scotland's men's national team is run by Cricket Scotland. Scotland is an Associate Member of the ICC with ODI status and a regular at T20 World Cups. The women's team is Scotland Women.",
      },
      {
        q: "Which cricket leagues are played in Scotland?",
        a: "The Scottish Cup is the domestic one-day cup competition, and the Eastern and Western Premier Leagues are the regional top divisions.",
      },
      {
        q: "What are the major cricket grounds in Scotland?",
        a: "Scotland's home grounds are The Grange in Edinburgh and Mannofield in Aberdeen. The Grange hosted Scotland's famous win over England in 2018.",
      },
      {
        q: "Where can I find Scotland cricket fixtures?",
        a: "Cricket Scotland publishes fixtures on its official website, cricketscotland.com. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Scotland?",
        a: "Scotland hosted two matches at the 1999 ODI World Cup. The team's most famous result is the ODI win over England at The Grange in 2018.",
      },
    ],
    landmarkName: "Edinburgh Castle",
    landmarkImage: "/images/landmarks/scotland.jpg",
    landmarkCredit: "Photo: Peulle, Wikimedia Commons (CC BY 4.0)",
    relatedTags: ["scotland"],
  },
  {
    slug: "nepal",
    name: "Nepal",
    flag: "🇳🇵",
    group: "other",
    board: "Cricket Association of Nepal (CAN)",
    boardUrl: "https://cricketnepal.org.np",
    iccStatus: "Associate Member · ODI status since 2018",
    summary:
      "Nepal is the fastest-growing cricket nation in Asia — ODI status since 2018, huge crowds at Kirtipur, and the first Nepal Premier League season in 2024.",
    overview:
      "Cricket is the fastest-growing sport in Nepal. The national team gained ODI status in 2018 and now plays regular one-day internationals at the Tribhuvan University Cricket Ground in Kirtipur, where crowds are among the most passionate in Associate cricket. The first Nepal Premier League season in 2024 drew huge crowds nationwide and gave the country's young players a professional stage. Nepal's rise has been built on a strong domestic structure and a fanbase that fills every ground the team plays at.",
    domesticLeagues: [
      { name: "Nepal Premier League (NPL)", leagueSlug: "npl" },
      { name: "Prime Minister Cup", note: "Domestic one-day championship" },
    ],
    tournamentsHosted: [],
    grounds: [
      { name: "Tribhuvan University Cricket Ground", city: "Kirtipur" },
      { name: "Mulpani Cricket Ground", city: "Kathmandu" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Nepal?",
        a: "Nepal's men's national team is run by the Cricket Association of Nepal (CAN). Nepal is an Associate Member of the ICC and has held ODI status since 2018. The women's team is Nepal Women.",
      },
      {
        q: "Which cricket leagues are played in Nepal?",
        a: "The Nepal Premier League (NPL) is Nepal's franchise T20 league, first played in 2024. The domestic calendar also includes the Prime Minister Cup, the one-day championship.",
      },
      {
        q: "What are the major cricket grounds in Nepal?",
        a: "The main international grounds are the Tribhuvan University Cricket Ground in Kirtipur and the Mulpani Cricket Ground in Kathmandu.",
      },
      {
        q: "Where can I find Nepal cricket fixtures?",
        a: "The Cricket Association of Nepal publishes fixtures on its official website, cricketnepal.org.np. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Nepal?",
        a: "Nepal has not hosted an ICC tournament. The team's biggest milestones are gaining ODI status in 2018 and the launch of the Nepal Premier League in 2024.",
      },
    ],
    landmarkName: "Pashupatinath Temple, Kathmandu",
    landmarkImage: "/images/landmarks/nepal.jpg",
    landmarkCredit: "Photo: Nabin K. Sapkota, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["nepal", "npl"],
  },
  {
    slug: "usa",
    name: "United States",
    flag: "🇺🇸",
    group: "other",
    board: "USA Cricket",
    boardUrl: "https://www.usacricket.org",
    boardFixturesUrl: "https://www.usacricket.org/fixtures",
    iccStatus: "Associate Member · ODI status since 2019",
    summary:
      "Cricket is growing fast in the United States — Major League Cricket is the centrepiece, and the USA co-hosted the 2024 T20 World Cup.",
    overview:
      "The United States is one of the fastest-growing cricket markets in the world. The country co-hosted the T20 World Cup in 2024 with the West Indies, and the USA team reached the Super 8 stage, beating Pakistan along the way. Major League Cricket, launched in 2023, is the centrepiece of the American game, played at Grand Prairie Stadium in Texas and other venues. The USA has held ODI status since 2019, and Minor League Cricket feeds players into the national team from clubs across the country.",
    domesticLeagues: [
      { name: "Major League Cricket (MLC)", leagueSlug: "major-league-cricket" },
      { name: "Minor League Cricket", note: "Development T20 league" },
    ],
    tournamentsHosted: [
      "T20 World Cup 2024 (co-host)",
    ],
    grounds: [
      { name: "Grand Prairie Stadium", city: "Grand Prairie, Texas" },
      { name: "Broward County Stadium", city: "Lauderhill, Florida" },
      { name: "Church Street Park", city: "Morrisville, North Carolina" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of United States?",
        a: "The United States men's national team is run by USA Cricket. The USA is an Associate Member of the ICC and has held ODI status since 2019. The team reached the Super 8 stage of the 2024 T20 World Cup, beating Pakistan on the way. The women's team is USA Women.",
      },
      {
        q: "Which cricket leagues are played in United States?",
        a: "Major League Cricket (MLC) is the United States' franchise T20 league, launched in 2023. Minor League Cricket is the development T20 league that feeds players into the national team.",
      },
      {
        q: "What are the major cricket grounds in United States?",
        a: "The main international grounds are Grand Prairie Stadium in Texas, Broward County Stadium in Lauderhill, Florida, and Church Street Park in Morrisville, North Carolina.",
      },
      {
        q: "Where can I find United States cricket fixtures?",
        a: "USA Cricket publishes fixtures on its official website, usacricket.org. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments has United States hosted?",
        a: "The United States co-hosted the T20 World Cup in 2024 with the West Indies. The USA team reached the Super 8 stage of the tournament.",
      },
    ],
    landmarkName: "Statue of Liberty, New York",
    landmarkImage: "/images/landmarks/usa.jpg",
    landmarkCredit: "Photo: Don Ramey Logan, Wikimedia Commons (CC BY 4.0)",
    relatedTags: ["usa", "major-league-cricket", "mlc"],
  },
  {
    slug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    group: "other",
    board: "Cricket Canada",
    boardUrl: "https://cricketcanada.org",
    boardFixturesUrl: "https://www.cricketcanada.org/fixtures",
    iccStatus: "Associate Member · ODI status",
    summary:
      "Canada played at the 2003 World Cup and returned to the T20 World Cup in 2024 — home of the Global T20 Canada league in Toronto.",
    overview:
      "Canada is one of the oldest cricket-playing countries outside the Test world, with the game dating back to the 19th century. Canada played at the ODI World Cup in 2003 and 2007 and returned to the T20 World Cup in 2024. The Global T20 Canada league, played in Toronto, brings international stars to Canadian grounds each summer. Canada's home matches are played at the Maple Leaf Cricket Club in King City, Ontario, and the Toronto Cricket, Skating and Curling Club.",
    domesticLeagues: [
      { name: "Global T20 Canada (GT20)", note: "Franchise T20 league in Toronto" },
    ],
    tournamentsHosted: [],
    grounds: [
      { name: "Maple Leaf Cricket Club", city: "King City, Ontario" },
      { name: "Toronto Cricket, Skating and Curling Club", city: "Toronto" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Canada?",
        a: "Canada's men's national team is run by Cricket Canada. Canada is an Associate Member of the ICC with ODI status, and played at the ODI World Cup in 2003 and 2007 and the T20 World Cup in 2024. The women's team is Canada Women.",
      },
      {
        q: "Which cricket leagues are played in Canada?",
        a: "The Global T20 Canada (GT20) is Canada's franchise T20 league, played in Toronto. It brings international players to Canadian grounds each summer.",
      },
      {
        q: "What are the major cricket grounds in Canada?",
        a: "Canada's home grounds are the Maple Leaf Cricket Club in King City, Ontario, and the Toronto Cricket, Skating and Curling Club in Toronto.",
      },
      {
        q: "Where can I find Canada cricket fixtures?",
        a: "Cricket Canada publishes fixtures on its official website, cricketcanada.org. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Canada?",
        a: "Canada has not hosted an ICC tournament. The team played at the ODI World Cup in 2003 and 2007 and returned to the T20 World Cup in 2024.",
      },
    ],
    landmarkName: "CN Tower, Toronto",
    landmarkImage: "/images/landmarks/canada.jpg",
    landmarkCredit: "Photo: Scott Webb, Wikimedia Commons (CC0)",
    relatedTags: ["canada"],
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    flag: "🇦🇪",
    group: "other",
    board: "Emirates Cricket Board",
    boardUrl: "https://www.emiratescricket.com",
    boardFixturesUrl: "https://www.emiratescricket.com/fixtures",
    iccStatus: "Associate Member · ODI status",
    summary:
      "The UAE is world cricket's neutral home — host of the 2021 T20 World Cup, the ILT20 and the Abu Dhabi T10, with three international grounds.",
    overview:
      "The United Arab Emirates is world cricket's neutral home. Dubai, Sharjah and Abu Dhabi host more international cricket than almost anywhere else, and the UAE stepped in to host the 2021 T20 World Cup when it moved from India, as well as the Women's T20 World Cup in 2024. The ILT20 and the Abu Dhabi T10 are the country's two franchise leagues, played in the UAE winter. The UAE national team has ODI status and has played at the ODI World Cup and the T20 World Cup.",
    domesticLeagues: [
      { name: "International League T20 (ILT20)", leagueSlug: "ilt20" },
      { name: "Abu Dhabi T10", leagueSlug: "abu-dhabi-t10" },
    ],
    tournamentsHosted: [
      "T20 World Cup 2021",
      "Women's T20 World Cup 2024",
    ],
    grounds: [
      { name: "Dubai International Cricket Stadium", city: "Dubai" },
      { name: "Sharjah Cricket Stadium", city: "Sharjah" },
      { name: "Sheikh Zayed Cricket Stadium", city: "Abu Dhabi" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of UAE?",
        a: "The United Arab Emirates men's national team is run by the Emirates Cricket Board. The UAE is an Associate Member of the ICC with ODI status, and has played at the ODI World Cup and the T20 World Cup. The women's team is UAE Women.",
      },
      {
        q: "Which cricket leagues are played in UAE?",
        a: "The International League T20 (ILT20) and the Abu Dhabi T10 are the UAE's two franchise leagues, played in the winter months.",
      },
      {
        q: "What are the major cricket grounds in UAE?",
        a: "The three international grounds are the Dubai International Cricket Stadium, Sharjah Cricket Stadium and Sheikh Zayed Cricket Stadium in Abu Dhabi. Sharjah is one of the most-used international grounds in the world.",
      },
      {
        q: "Where can I find UAE cricket fixtures?",
        a: "The Emirates Cricket Board publishes fixtures on its official website, emiratescricket.com. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments has UAE hosted?",
        a: "The UAE hosted the T20 World Cup in 2021 and the Women's T20 World Cup in 2024. The country also regularly hosts Pakistan's and Afghanistan's home matches.",
      },
    ],
    landmarkName: "Burj Khalifa, Dubai",
    landmarkImage: "/images/landmarks/uae.jpg",
    landmarkCredit: "Photo: Jpbowen, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["uae", "ilt20", "abu-dhabi-t10"],
  },
  {
    slug: "oman",
    name: "Oman",
    flag: "🇴🇲",
    group: "other",
    board: "Oman Cricket",
    boardUrl: "https://www.omancricket.org",
    iccStatus: "Associate Member · ODI status since 2019",
    summary:
      "Oman is a rising Associate team with ODI status since 2019 — co-host of the 2021 T20 World Cup first round at the Al Amerat ground in Muscat.",
    overview:
      "Oman is one of the fastest-rising Associate teams in world cricket. The national team gained ODI status in 2019 and has played at the T20 World Cup, hosting first-round matches of the 2021 edition at the Oman Cricket Academy Ground in Al Amerat, near Muscat. Oman's cricket is built on a large expatriate community and a strong domestic structure, and the Oman D20 League is the country's T20 competition. The Al Amerat ground, set against the mountains outside Muscat, is one of the most scenic in Associate cricket.",
    domesticLeagues: [
      { name: "Oman D20 League", note: "Domestic T20 competition" },
    ],
    tournamentsHosted: [
      "T20 World Cup 2021 (first-round matches)",
    ],
    grounds: [
      { name: "Oman Cricket Academy Ground", city: "Al Amerat, Muscat" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Oman?",
        a: "Oman's men's national team is run by Oman Cricket. Oman is an Associate Member of the ICC and has held ODI status since 2019, and has played at the T20 World Cup. The women's team is Oman Women.",
      },
      {
        q: "Which cricket leagues are played in Oman?",
        a: "The Oman D20 League is Oman's domestic T20 competition, played at the Oman Cricket Academy Ground in Al Amerat.",
      },
      {
        q: "What are the major cricket grounds in Oman?",
        a: "Oman's international cricket is played at the Oman Cricket Academy Ground in Al Amerat, near Muscat. The ground hosted first-round matches of the 2021 T20 World Cup.",
      },
      {
        q: "Where can I find Oman cricket fixtures?",
        a: "Oman Cricket publishes fixtures on its official website, omancricket.org. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Oman?",
        a: "Oman hosted first-round matches of the 2021 T20 World Cup at Al Amerat. The national team has also played at the T20 World Cup finals.",
      },
    ],
    landmarkName: "Sultan Qaboos Grand Mosque, Muscat",
    landmarkImage: "/images/landmarks/oman.jpg",
    landmarkCredit: "Photo: Mostafameraji, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["oman"],
  },
  {
    slug: "namibia",
    name: "Namibia",
    flag: "🇳🇦",
    group: "other",
    board: "Cricket Namibia",
    boardUrl: "https://cricketnamibia.com",
    boardFixturesUrl: "https://www.cricketnamibia.com/fixtures-attach/",
    iccStatus: "Associate Member · ODI status since 2019",
    menNickname: "Eagles",
    summary:
      "Namibia's Eagles have ODI status since 2019 and have played at three T20 World Cups — a small nation with a strong cricket culture in Windhoek.",
    overview:
      "Namibia is one of Africa's strongest Associate teams. The Eagles gained ODI status in 2019 and have played at the T20 World Cup, reaching the Super 12 stage in 2021. Cricket in Namibia is centred on Windhoek, where the Wanderers Cricket Ground hosts international matches. The national team is built on a small but dedicated player base, and Namibia's rise has been one of the quiet success stories of Associate cricket.",
    domesticLeagues: [
      { name: "Namibia T20 Competition", note: "Domestic T20 competition" },
    ],
    tournamentsHosted: [],
    grounds: [
      { name: "Wanderers Cricket Ground", city: "Windhoek" },
      { name: "United Cricket Club Ground", city: "Windhoek" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Namibia?",
        a: "Namibia's men's national team, known as the Eagles, is run by Cricket Namibia. Namibia is an Associate Member of the ICC and has held ODI status since 2019. The women's team is Namibia Women.",
      },
      {
        q: "Which cricket leagues are played in Namibia?",
        a: "Namibia's domestic T20 competition is played in Windhoek, feeding players into the Eagles national team.",
      },
      {
        q: "What are the major cricket grounds in Namibia?",
        a: "Namibia's home grounds are the Wanderers Cricket Ground and the United Cricket Club Ground, both in Windhoek.",
      },
      {
        q: "Where can I find Namibia cricket fixtures?",
        a: "Cricket Namibia publishes fixtures on its official website, cricketnamibia.com. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Namibia?",
        a: "Namibia has not hosted an ICC tournament. The Eagles have played at the T20 World Cup, reaching the Super 12 stage in 2021.",
      },
    ],
    landmarkName: "Dune 45, Sossusvlei",
    landmarkImage: "/images/landmarks/namibia.jpg",
    landmarkCredit: "Photo: Giles Laurent, Wikimedia Commons (CC BY-SA 4.0)",
    relatedTags: ["namibia"],
  },
  {
    slug: "papua-new-guinea",
    name: "Papua New Guinea",
    flag: "🇵🇬",
    group: "other",
    board: "Cricket PNG",
    boardUrl: "https://www.cricketpng.org.pg",
    iccStatus: "Associate Member · ODI status 2019–2023",
    menNickname: "Barramundis",
    womenNickname: "Lewas",
    summary:
      "Papua New Guinea's Barramundis and Lewas play at Amini Park in Port Moresby — the Pacific's strongest cricket nation, with ODI status from 2019 to 2023.",
    overview:
      "Papua New Guinea is the strongest cricket nation in the Pacific. The men's team, the Barramundis, and the women's team, the Lewas, both play at Amini Park in Port Moresby. PNG held ODI status from 2019 to 2023 and played at the T20 World Cup in 2021 and 2024. Cricket is one of the most popular sports in the country, and the Hebou Shield is the domestic competition that feeds the national teams. PNG's players are known for athletic fielding and fearless cricket.",
    domesticLeagues: [
      { name: "Hebou Shield", note: "Domestic competition" },
    ],
    tournamentsHosted: [],
    grounds: [
      { name: "Amini Park", city: "Port Moresby" },
    ],
    faqs: [
      {
        q: "What is the national cricket team of Papua New Guinea?",
        a: "Papua New Guinea's men's national team, known as the Barramundis, is run by Cricket PNG. PNG held ODI status from 2019 to 2023 and played at the T20 World Cup in 2021 and 2024. The women's team is the Lewas.",
      },
      {
        q: "Which cricket leagues are played in Papua New Guinea?",
        a: "The Hebou Shield is Papua New Guinea's domestic competition, played in Port Moresby, feeding players into the Barramundis and Lewas national teams.",
      },
      {
        q: "What are the major cricket grounds in Papua New Guinea?",
        a: "Papua New Guinea's home ground is Amini Park in Port Moresby, where the Barramundis and Lewas play their international matches.",
      },
      {
        q: "Where can I find Papua New Guinea cricket fixtures?",
        a: "Cricket PNG publishes fixtures on its official website, cricketpng.org.pg. WC Stats Pro links to official sources for fixtures and results and never publishes invented schedules.",
      },
      {
        q: "Which international tournaments are associated with Papua New Guinea?",
        a: "Papua New Guinea has not hosted an ICC tournament. The Barramundis played at the T20 World Cup in 2021 and 2024.",
      },
    ],
    landmarkName: "Mount Wilhelm",
    landmarkImage: "/images/landmarks/papua-new-guinea.jpg",
    landmarkCredit: "Photo: Nomadtales, Wikimedia Commons (CC BY-SA 2.1 au)",
    relatedTags: ["papua-new-guinea"],
  },
];

export function countryBySlug(slug: string): CountryEntry | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}

export function majorCountries(): CountryEntry[] {
  return COUNTRIES.filter((c) => c.group === "major");
}

export function otherCountries(): CountryEntry[] {
  return COUNTRIES.filter((c) => c.group === "other");
}
