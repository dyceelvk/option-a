export type ViewId =
  | "overview"
  | "fixtures"
  | "picks"
  | "slip"
  | "explore"
  | "chat"
  | "points"
  | "premium";

export type DayId = "today" | "tomorrow" | "weekend";

export interface Fixture {
  id: number;
  league: string;
  leagueShort: string;
  day: DayId;
  time: string;
  home: string;
  away: string;
  homeCrest: string;
  awayCrest: string;
  homeColor: string;
  awayColor: string;
  homeProb: number;
  drawProb: number;
  awayProb: number;
  confidence: number;
  pick: string;
  odds: number;
  venue: string;
  live?: boolean;
  minute?: string;
}

export const fixtures: Fixture[] = [
  {
    id: 1,
    league: "Premier League",
    leagueShort: "EPL",
    day: "today",
    time: "20:00",
    home: "Arsenal",
    away: "Man City",
    homeCrest: "/images/clubs/arsenal.svg",
    awayCrest: "/images/clubs/man-city.svg",
    homeColor: "#ef4444",
    awayColor: "#67c7ef",
    homeProb: 41,
    drawProb: 24,
    awayProb: 35,
    confidence: 86,
    pick: "Over 2.5 goals",
    odds: 1.72,
    venue: "Emirates Stadium",
  },
  {
    id: 2,
    league: "La Liga",
    leagueShort: "LALIGA",
    day: "today",
    time: "21:00",
    home: "Real Madrid",
    away: "Atlético",
    homeCrest: "/images/clubs/real-madrid.svg",
    awayCrest: "/images/clubs/atletico.png",
    homeColor: "#f4d35e",
    awayColor: "#ef4444",
    homeProb: 58,
    drawProb: 25,
    awayProb: 17,
    confidence: 82,
    pick: "Real Madrid to win",
    odds: 1.58,
    venue: "Santiago Bernabéu",
  },
  {
    id: 3,
    league: "Bundesliga",
    leagueShort: "BUNDESLIGA",
    day: "today",
    time: "18:30",
    home: "Bayern",
    away: "Dortmund",
    homeCrest: "/images/clubs/bayern.png",
    awayCrest: "/images/clubs/dortmund.png",
    homeColor: "#f43f5e",
    awayColor: "#facc15",
    homeProb: 49,
    drawProb: 22,
    awayProb: 29,
    confidence: 78,
    pick: "Both teams to score",
    odds: 1.65,
    venue: "Allianz Arena",
  },
  {
    id: 4,
    league: "La Liga",
    leagueShort: "LALIGA",
    day: "tomorrow",
    time: "21:00",
    home: "Barcelona",
    away: "Sevilla",
    homeCrest: "/images/clubs/barcelona.svg",
    awayCrest: "/images/clubs/sevilla.png",
    homeColor: "#a855f7",
    awayColor: "#f8fafc",
    homeProb: 67,
    drawProb: 20,
    awayProb: 13,
    confidence: 89,
    pick: "Barcelona to win",
    odds: 1.34,
    venue: "Estadi Olímpic",
  },
  {
    id: 5,
    league: "Premier League",
    leagueShort: "EPL",
    day: "today",
    time: "17:30",
    home: "Liverpool",
    away: "Man United",
    homeCrest: "/images/clubs/liverpool.png",
    awayCrest: "/images/clubs/man-united.png",
    homeColor: "#ef4444",
    awayColor: "#dc2626",
    homeProb: 61,
    drawProb: 22,
    awayProb: 17,
    confidence: 84,
    pick: "Liverpool to win",
    odds: 1.48,
    venue: "Anfield",
  },
  {
    id: 6,
    league: "Serie A",
    leagueShort: "SERIE A",
    day: "tomorrow",
    time: "20:45",
    home: "Inter",
    away: "AC Milan",
    homeCrest: "/images/clubs/inter.png",
    awayCrest: "/images/clubs/milan.png",
    homeColor: "#3b82f6",
    awayColor: "#ef4444",
    homeProb: 44,
    drawProb: 27,
    awayProb: 29,
    confidence: 75,
    pick: "Under 3.5 goals",
    odds: 1.44,
    venue: "San Siro",
  },
  {
    id: 7,
    league: "Ligue 1",
    leagueShort: "LIGUE 1",
    day: "weekend",
    time: "20:45",
    home: "PSG",
    away: "Marseille",
    homeCrest: "/images/clubs/psg.svg",
    awayCrest: "/images/clubs/marseille.png",
    homeColor: "#3b82f6",
    awayColor: "#38bdf8",
    homeProb: 63,
    drawProb: 21,
    awayProb: 16,
    confidence: 88,
    pick: "PSG to win & over 2.5",
    odds: 2.05,
    venue: "Parc des Princes",
  },
  {
    id: 8,
    league: "Eredivisie",
    leagueShort: "EREDIVISIE",
    day: "weekend",
    time: "16:30",
    home: "Ajax",
    away: "PSV",
    homeCrest: "/images/clubs/ajax.png",
    awayCrest: "/images/clubs/dortmund.png",
    homeColor: "#ef4444",
    awayColor: "#dc2626",
    homeProb: 39,
    drawProb: 25,
    awayProb: 36,
    confidence: 73,
    pick: "Over 2.5 goals",
    odds: 1.61,
    venue: "Johan Cruyff Arena",
  },
];

export interface AIPick {
  id: number;
  tier: "SAFE" | "VALUE" | "BOLD";
  title: string;
  subtitle: string;
  confidence: number;
  odds: number;
  legs: { fixtureId: number; market: string; odds: number; probability: number }[];
  note: string;
}

export const aiPicks: AIPick[] = [
  {
    id: 1,
    tier: "VALUE",
    title: "Derby day value",
    subtitle: "Two strong signals. One calculated slip.",
    confidence: 87,
    odds: 2.14,
    legs: [
      { fixtureId: 1, market: "Arsenal vs Man City · Over 2.5 goals", odds: 1.72, probability: 81 },
      { fixtureId: 5, market: "Liverpool to win", odds: 1.48, probability: 84 },
    ],
    note: "Both fixtures show elevated expected goals and the model agrees with the market move.",
  },
  {
    id: 2,
    tier: "SAFE",
    title: "Madrid control",
    subtitle: "A measured favourite in a high-scoring league.",
    confidence: 82,
    odds: 1.58,
    legs: [
      { fixtureId: 2, market: "Real Madrid to win", odds: 1.58, probability: 82 },
    ],
    note: "Home advantage and recent chance quality push the probability above the price.",
  },
  {
    id: 3,
    tier: "BOLD",
    title: "Catalan statement",
    subtitle: "The engine sees a dominant home performance.",
    confidence: 89,
    odds: 1.34,
    legs: [
      { fixtureId: 4, market: "Barcelona to win", odds: 1.34, probability: 89 },
      { fixtureId: 6, market: "Inter vs Milan · Under 3.5 goals", odds: 1.44, probability: 75 },
    ],
    note: "Best used as part of a diversified slip. Confidence is high, but variance remains.",
  },
];

export interface NewsItem {
  id: number;
  source: string;
  time: string;
  category: string;
  title: string;
  summary: string;
  image: string;
}

export const news: NewsItem[] = [
  {
    id: 1,
    source: "Scraypr Desk",
    time: "12 min ago",
    category: "Premier League",
    title: "The title race is wider than the table suggests",
    summary: "Three fixtures this week could reshape the expected-goals picture at the top.",
    image: "/images/news-1.jpg",
  },
  {
    id: 2,
    source: "European Football",
    time: "38 min ago",
    category: "Champions League",
    title: "A new midfield battle is defining elite football",
    summary: "Why the next generation of playmakers is changing match tempo and chance quality.",
    image: "/images/news-2.jpg",
  },
  {
    id: 3,
    source: "The Athletic View",
    time: "1 hr ago",
    category: "La Liga",
    title: "Madrid derby: the details that could decide it",
    summary: "Transitions, set pieces and the spaces both managers will target.",
    image: "/images/news-3.jpg",
  },
];

export const navItems: { id: ViewId; label: string; icon: string }[] = [
  { id: "explore", label: "Explore", icon: "Compass" },
  { id: "overview", label: "Overview", icon: "LayoutDashboard" },
  { id: "fixtures", label: "Fixtures", icon: "CalendarDays" },
  { id: "picks", label: "AI Picks", icon: "AiGlyph" },
  { id: "slip", label: "My Slip", icon: "Ticket" },
  { id: "chat", label: "AI Chat", icon: "MessagesSquare" },
];

export interface WebResult {
  id: number;
  source: string;
  domain: string;
  title: string;
  snippet: string;
  category: string;
  time: string;
  url: string;
  accent: string;
}

export const webResults: WebResult[] = [
  {
    id: 1,
    source: "BBC Sport",
    domain: "bbc.com/sport",
    title: "Premier League: title race, tactical shifts and the weekend storylines",
    snippet: "Live reporting, analysis and the biggest talking points from across England’s top flight.",
    category: "Premier League",
    time: "Updated 8 min ago",
    url: "https://www.bbc.com/sport/football/premier-league",
    accent: "#f43f5e",
  },
  {
    id: 2,
    source: "Sky Sports",
    domain: "skysports.com",
    title: "Football news, scores and expert analysis across Europe",
    snippet: "Follow the latest fixtures, injury news, transfer movement and pundit reaction in one place.",
    category: "Everything",
    time: "Live",
    url: "https://www.skysports.com/football",
    accent: "#38bdf8",
  },
  {
    id: 3,
    source: "ESPN",
    domain: "espn.com/soccer",
    title: "Global soccer coverage: Champions League, La Liga and beyond",
    snippet: "Reporting and analysis from the world’s major leagues, with a focus on the Champions League.",
    category: "Champions League",
    time: "Updated 21 min ago",
    url: "https://www.espn.com/soccer/",
    accent: "#ef4444",
  },
  {
    id: 4,
    source: "The Guardian",
    domain: "theguardian.com/football",
    title: "The latest football writing, transfer news and match reports",
    snippet: "Independent reporting and long-form football coverage from correspondents around Europe.",
    category: "Transfers",
    time: "Updated 34 min ago",
    url: "https://www.theguardian.com/football",
    accent: "#60a5fa",
  },
  {
    id: 5,
    source: "Reuters",
    domain: "reuters.com/sports/soccer",
    title: "Soccer news and verified reporting from around the world",
    snippet: "Breaking football news, transfer confirmations and post-match reaction from Reuters correspondents.",
    category: "Everything",
    time: "Live",
    url: "https://www.reuters.com/sports/soccer/",
    accent: "#fb923c",
  },
  {
    id: 6,
    source: "FotMob",
    domain: "fotmob.com",
    title: "Live scores, lineups, statistics and detailed match tracking",
    snippet: "A data-rich companion for following fixtures, player ratings and in-game events worldwide.",
    category: "La Liga",
    time: "Live data",
    url: "https://www.fotmob.com/",
    accent: "#a78bfa",
  },
];

export const researchAgents = [
  { id: 1, name: "Scout-01", role: "Open-web scout", detail: "Scanning 248 sources", status: "Active", progress: 92 },
  { id: 2, name: "FormBot", role: "Form analyst", detail: "Reading recent matches", status: "Active", progress: 78 },
  { id: 3, name: "MarketBot", role: "Market watcher", detail: "Tracking price moves", status: "Active", progress: 86 },
  { id: 4, name: "BriefBot", role: "Briefing writer", detail: "Compiling match notes", status: "Standby", progress: 64 },
];

export const rewards = [
  { id: 1, title: "Premium week", cost: 1200, description: "Seven days of unlimited AI analysis.", icon: "Crown" },
  { id: 2, title: "Slip insight boost", cost: 600, description: "Deep-dive reports on your next 5 slips.", icon: "Zap" },
  { id: 3, title: "Daily AI pass", cost: 250, description: "Unlock 20 additional AI questions.", icon: "MessageCircle" },
];
