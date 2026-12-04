import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  CalendarDays,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Coins,
  Compass,
  Copy,
  CreditCard,
  Crown,
  Flame,
  Gift,
  Globe2,
  Info,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Menu,
  MessageCircle,
  MessagesSquare,
  Plus,
  Radio,
  RotateCw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Target,
  Ticket,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import {
  aiPicks,
  fixtures,
  navItems,
  news,
  rewards,
  researchAgents,
  webResults,
  type AIPick,
  type DayId,
  type Fixture,
  type ViewId,
} from "./data";
import { AiGlyph, RobotGlyph } from "./components/Icons";

type NavIcon = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

const iconMap: Record<string, NavIcon> = {
  LayoutDashboard,
  CalendarDays,
  AiGlyph,
  Ticket,
  Compass,
  MessagesSquare,
  Coins,
  Crown,
  Zap,
  MessageCircle,
};

function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="brandTop" x1="22" y1="16" x2="92" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#67E8F9" />
          <stop offset=".45" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient id="brandTopFold" x1="48" y1="12" x2="88" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A5F3FC" />
          <stop offset="1" stopColor="#60A5FA" />
        </linearGradient>
        <linearGradient id="brandBottom" x1="28" y1="52" x2="96" y2="108" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F46E5" />
          <stop offset=".5" stopColor="#7C3AED" />
          <stop offset="1" stopColor="#C084FC" />
        </linearGradient>
        <linearGradient id="brandBottomFold" x1="30" y1="82" x2="72" y2="108" gradientUnits="userSpaceOnUse">
          <stop stopColor="#818CF8" />
          <stop offset="1" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <path d="M56 14C73 14 87 22 91 34C82 38 72 37 64 31C58 27 52 25 46 27L56 14Z" fill="url(#brandTopFold)" opacity=".92" />
      <path d="M64 106C47 106 33 98 29 86C38 82 48 83 56 89C62 93 68 95 74 93L64 106Z" fill="url(#brandBottomFold)" opacity=".92" />
      <path d="M88 32C78 18 56 12 39 20C24 27 18 44 26 57C32 67 46 71 62 74C74 76 80 80 78 86C74 74 62 66 47 62C34 58 32 46 41 38C50 30 68 30 80 39C84 37 86 35 88 32Z" fill="url(#brandTop)" />
      <path d="M32 88C42 102 64 108 81 100C96 93 102 76 94 63C88 53 74 49 58 46C46 44 40 40 42 34C46 46 58 54 73 58C86 62 88 74 79 82C70 90 52 90 40 81C36 83 34 85 32 88Z" fill="url(#brandBottom)" />
    </svg>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="brand">
      <BrandMark size={compact ? 30 : 36} />
      {!compact && <span>scraypr<span className="brand-dot">.</span></span>}
    </div>
  );
}

interface SidebarProps {
  active: ViewId;
  slipCount: number;
  mobileOpen: boolean;
  onNavigate: (view: ViewId) => void;
  onClose: () => void;
  onToast: (message: string) => void;
}

function Sidebar({ active, slipCount, mobileOpen, onNavigate, onClose, onToast }: SidebarProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  return (
    <>
      <div className={`sidebar-scrim ${mobileOpen ? "visible" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="sidebar-brand-row">
          <button className="brand-button" onClick={() => onNavigate("overview")} aria-label="Scraypr home">
            <Brand />
          </button>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close navigation"><X size={18} /></button>
        </div>

        <div className="nav-section-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${isActive ? "active" : ""}`}
                onClick={() => { onNavigate(item.id); onClose(); }}
              >
                <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
                <span>{item.label}</span>
                {item.id === "slip" && slipCount > 0 && <span className="nav-count">{slipCount}</span>}
                {item.id === "picks" && <span className="nav-live-dot" />}
              </button>
            );
          })}
        </nav>

        <div className="nav-section-label second">YOUR SPACE</div>
        <nav className="main-nav" aria-label="Account navigation">
          {(["points", "premium"] as ViewId[]).map((id) => {
            const Icon = id === "points" ? Coins : Crown;
            return (
              <button key={id} className={`nav-item ${active === id ? "active" : ""}`} onClick={() => { onNavigate(id); onClose(); }}>
                <Icon size={18} strokeWidth={1.8} />
                <span>{id === "points" ? "Points & rewards" : "Premium"}</span>
                {id === "premium" && <span className="pro-pill">PRO</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-spacer" />
        <div className="premium-mini-card">
          <div className="premium-mini-glow" />
          <div className="premium-mini-icon"><Crown size={18} /></div>
          <h3>See the whole pitch.</h3>
          <p>Unlimited AI analysis, deeper insights and priority signals.</p>
          <button onClick={() => onNavigate("premium")}>Explore Premium <ArrowUpRight size={15} /></button>
        </div>

        <div className="sidebar-profile-wrap">
          {profileOpen && (
            <div className="profile-menu">
              <button onClick={() => { onNavigate("points"); setProfileOpen(false); }}><Coins size={15} /> My points</button>
              <button onClick={() => { onNavigate("premium"); setProfileOpen(false); }}><Crown size={15} /> Manage plan</button>
              <button onClick={() => { onToast("Settings are ready to connect to your account."); setProfileOpen(false); }}><Settings size={15} /> Settings</button>
              <button onClick={() => { onToast("You’re viewing a static preview."); setProfileOpen(false); }}><LogOut size={15} /> Sign out</button>
            </div>
          )}
          <button className="sidebar-profile" onClick={() => setProfileOpen(!profileOpen)}>
            <div className="avatar">AK<span className="avatar-status" /></div>
            <div className="profile-copy"><strong>Alex K.</strong><span>Free plan</span></div>
            <ChevronDown size={15} />
          </button>
        </div>
      </aside>
    </>
  );
}

interface TopbarProps {
  query: string;
  onQuery: (value: string) => void;
  onMenu: () => void;
  onNavigate: (view: ViewId) => void;
  onToast: (message: string) => void;
}

function Topbar({ query, onQuery, onMenu, onNavigate, onToast }: TopbarProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [allRead, setAllRead] = useState(false);
  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return fixtures.filter((f) => `${f.home} ${f.away} ${f.league}`.toLowerCase().includes(q)).slice(0, 4);
  }, [query]);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={20} /></button>
        <div className="date-block">
          <span className="date-kicker">MONDAY, 14 SEPTEMBER</span>
          <span className="date-sub">Your football command center</span>
        </div>
      </div>

      <div className="topbar-actions">
        <div className="global-search">
          <Search size={16} />
          <input value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Search teams, leagues…" aria-label="Search teams and leagues" />
          <span className="search-shortcut">⌘ K</span>
          {query && (
            <div className="search-results">
              <div className="search-results-label">FIXTURES</div>
              {results.length ? results.map((f) => (
                <button key={f.id} onClick={() => { onNavigate("fixtures"); onQuery(f.home); }}>
                  <img src={f.homeCrest} alt="" />
                  <span><strong>{f.home} vs {f.away}</strong><small>{f.league} · {f.time}</small></span>
                  <ArrowUpRight size={14} />
                </button>
              )) : <div className="search-empty">No fixtures found.</div>}
            </div>
          )}
        </div>

        <button className="points-chip" onClick={() => onNavigate("points")}>
          <span className="points-chip-icon"><Zap size={14} fill="currentColor" /></span>
          <strong>2,450</strong><span>pts</span>
        </button>

        <div className="notification-wrap">
          <button className={`icon-button notification-button ${notificationsOpen ? "selected" : ""}`} onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notifications">
            <Bell size={18} />
            {!allRead && <span className="notification-dot" />}
          </button>
          {notificationsOpen && (
            <div className="notification-panel">
              <div className="notification-head">
                <div><strong>Notifications</strong><span>{allRead ? "You’re all caught up" : "3 new updates"}</span></div>
                <button onClick={() => setAllRead(true)} aria-label="Mark all as read"><CheckCheck size={17} /></button>
              </div>
              <div className={`notification-item ${allRead ? "read" : ""}`}>
                <span className="notification-item-icon violet"><AiGlyph size={16} /></span>
                <div><strong>New AI pick ready</strong><p>Derby day value is on the board at 87% confidence.</p><small>4 min ago</small></div>
              </div>
              <div className={`notification-item ${allRead ? "read" : ""}`}>
                <span className="notification-item-icon green"><Coins size={16} /></span>
                <div><strong>You earned 120 points</strong><p>Your daily check-in streak is now 6 days.</p><small>2 hrs ago</small></div>
              </div>
              <div className={`notification-item ${allRead ? "read" : ""}`}>
                <span className="notification-item-icon blue"><CalendarDays size={16} /></span>
                <div><strong>Kick-off in 3 hours</strong><p>Arsenal vs Man City analysis has been updated.</p><small>3 hrs ago</small></div>
              </div>
              <button className="notification-footer" onClick={() => { setNotificationsOpen(false); onToast("All notifications opened."); }}>View all activity <ArrowRight size={14} /></button>
            </div>
          )}
        </div>
        <button className="topbar-avatar" onClick={() => onNavigate("points")} aria-label="Open profile">AK</button>
      </div>
    </header>
  );
}

function SectionHeading({ eyebrow, title, action, onAction }: { eyebrow?: string; title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="section-heading">
      <div>{eyebrow && <span className="section-eyebrow">{eyebrow}</span>}<h2>{title}</h2></div>
      {action && <button className="text-button" onClick={onAction}>{action} <ArrowUpRight size={15} /></button>}
    </div>
  );
}

function ProbabilityBar({ fixture }: { fixture: Fixture }) {
  return (
    <div className="probability-wrap">
      <div className="probability-bar" aria-label={`Home ${fixture.homeProb}%, draw ${fixture.drawProb}%, away ${fixture.awayProb}%`}>
        <span className="prob-home" style={{ width: `${fixture.homeProb}%`, background: fixture.homeColor }} />
        <span className="prob-draw" style={{ width: `${fixture.drawProb}%` }} />
        <span className="prob-away" style={{ width: `${fixture.awayProb}%`, background: fixture.awayColor }} />
      </div>
      <div className="probability-labels"><span>{fixture.homeProb}%</span><span>{fixture.drawProb}%</span><span>{fixture.awayProb}%</span></div>
    </div>
  );
}

interface FixtureCardProps {
  fixture: Fixture;
  selected: boolean;
  saved: boolean;
  onToggleSlip: (fixture: Fixture) => void;
  onToggleSave: (fixture: Fixture) => void;
  onAnalyze: (fixture: Fixture) => void;
}

function FixtureCard({ fixture, selected, saved, onToggleSlip, onToggleSave, onAnalyze }: FixtureCardProps) {
  return (
    <article className={`fixture-card ${selected ? "in-slip" : ""}`}>
      <div className="fixture-card-top">
        <div className="fixture-league"><span className={`league-dot league-${fixture.leagueShort.toLowerCase().replace(/\s/g, "-")}`} />{fixture.league}<span className="fixture-time"><Clock3 size={12} />{fixture.time}</span></div>
        <button className={`bookmark-button ${saved ? "saved" : ""}`} onClick={() => onToggleSave(fixture)} aria-label={saved ? "Remove saved fixture" : "Save fixture"}><Bookmark size={15} fill={saved ? "currentColor" : "none"} /></button>
      </div>
      <div className="fixture-teams">
        <div className="team-row">
          <div className="team-name"><img src={fixture.homeCrest} alt={`${fixture.home} crest`} /><span>{fixture.home}</span></div>
          <span className="team-form">{fixture.homeProb > 55 ? "W W D W W" : "W D W L W"}</span>
        </div>
        <div className="team-row">
          <div className="team-name"><img src={fixture.awayCrest} alt={`${fixture.away} crest`} /><span>{fixture.away}</span></div>
          <span className="team-form">{fixture.awayProb > 30 ? "W W L D W" : "D L W W D"}</span>
        </div>
      </div>
      <ProbabilityBar fixture={fixture} />
      <div className="fixture-ai-row">
        <button className="fixture-pick" onClick={() => onAnalyze(fixture)}>
          <span className="fixture-pick-icon"><AiGlyph size={13} /></span>
          <span><small>AI READ · {fixture.confidence}%</small><strong>{fixture.pick}</strong></span>
          <ChevronRight size={14} />
        </button>
        <button className={`add-slip-button ${selected ? "selected" : ""}`} onClick={() => onToggleSlip(fixture)} aria-label={selected ? "Remove from slip" : "Add to slip"}>
          {selected ? <Check size={17} /> : <Plus size={17} />}
        </button>
      </div>
    </article>
  );
}

function Hero({ onFixtures, onPicks }: { onFixtures: () => void; onPicks: () => void }) {
  return (
    <section className="hero-card">
      <div className="hero-image" />
      <div className="hero-grid" />
      <div className="hero-content">
        <div className="hero-eyebrow"><span className="live-pulse" /> MATCHDAY INTELLIGENCE</div>
        <h1>Big games.<br /><span>Sharper calls.</span></h1>
        <p>Live data, clear probabilities and AI-built slips.<br className="desktop-break" /> Everything you need to read the game.</p>
        <div className="hero-actions">
          <button className="primary-button" onClick={onFixtures}>Explore fixtures <ArrowRight size={16} /></button>
          <button className="glass-button" onClick={onPicks}><AiGlyph size={15} /> See AI picks</button>
        </div>
      </div>
      <div className="hero-match-card">
        <div className="hero-match-top"><span><Radio size={12} /> NEXT BIG MATCH</span><strong>20:00</strong></div>
        <div className="hero-match-teams">
          <div><img src="/images/clubs/arsenal.svg" alt="Arsenal" /><span>Arsenal</span></div>
          <span className="hero-vs">VS</span>
          <div><img src="/images/clubs/man-city.svg" alt="Manchester City" /><span>Man City</span></div>
        </div>
        <div className="hero-match-bottom"><span>Emirates Stadium</span><span className="hero-confidence"><AiGlyph size={12} /> 86% signal</span></div>
      </div>
    </section>
  );
}

function PointsCard({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="panel points-card">
      <div className="panel-topline"><span className="panel-icon amber"><Coins size={16} /></span><span className="muted-label">YOUR POINTS</span><button className="small-icon-button" onClick={onOpen} aria-label="Open points"><ArrowUpRight size={15} /></button></div>
      <div className="points-total">2,450 <span>pts</span></div>
      <div className="points-change"><TrendingUp size={13} /> +120 this week <span>·</span> 6 day streak <Flame size={12} /></div>
      <div className="reward-progress-copy"><span>Next reward</span><strong>550 / 1,200</strong></div>
      <div className="reward-progress"><span style={{ width: "46%" }} /></div>
      <p className="points-hint">650 points until your next Premium week.</p>
      <div className="points-week">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <div key={i}><span className={i < 6 ? "complete" : ""}>{i < 6 ? <Check size={11} /> : d}</span><small>{d}</small></div>)}
      </div>
    </section>
  );
}

function AISpotlight({ selected, onAdd }: { selected: boolean; onAdd: () => void }) {
  return (
    <section className="ai-spotlight">
      <div className="ai-spotlight-orb" />
      <div className="ai-spotlight-top"><span><AiGlyph size={14} /> AI SPOTLIGHT</span><span className="ai-live"><span /> LIVE</span></div>
      <div className="ai-spotlight-main">
        <div>
          <span className="tier-label value">VALUE SIGNAL</span>
          <h3>Derby day value</h3>
          <p>Arsenal vs Man City<br /><strong>Over 2.5 goals</strong></p>
        </div>
        <div className="confidence-ring" style={{ "--confidence": "87%" } as React.CSSProperties}><div><strong>87<span>%</span></strong><small>confidence</small></div></div>
      </div>
      <div className="ai-spotlight-stats"><div><span>Model odds</span><strong>2.14</strong></div><div><span>Fixtures read</span><strong>142</strong></div><div><span>Markets</span><strong>1.8k</strong></div></div>
      <button className={`ai-add-button ${selected ? "selected" : ""}`} onClick={onAdd}>{selected ? <Check size={15} /> : <Plus size={15} />}{selected ? "Added to your slip" : "Add signal to slip"}</button>
      <div className="ai-disclaimer"><Info size={11} /> Probabilities are estimates, not guarantees.</div>
    </section>
  );
}

function MiniSlip({ selectedFixtures, onOpen, onRemove }: { selectedFixtures: Fixture[]; onOpen: () => void; onRemove: (fixture: Fixture) => void }) {
  const odds = selectedFixtures.reduce((acc, f) => acc * f.odds, 1);
  return (
    <section className="panel mini-slip">
      <div className="panel-topline"><span className="panel-icon violet"><Ticket size={16} /></span><span className="muted-label">YOUR SLIP</span><span className="slip-count">{selectedFixtures.length}</span></div>
      {selectedFixtures.length ? (
        <>
          <div className="mini-slip-list">
            {selectedFixtures.slice(0, 3).map((f) => <div key={f.id}><img src={f.homeCrest} alt="" /><span><strong>{f.home} vs {f.away}</strong><small>{f.pick}</small></span><button onClick={() => onRemove(f)} aria-label={`Remove ${f.home} match`}><X size={13} /></button></div>)}
          </div>
          <div className="mini-slip-total"><span>Total odds</span><strong>{odds.toFixed(2)}</strong></div>
          <button className="secondary-button full-width" onClick={onOpen}>Review slip <ArrowRight size={15} /></button>
        </>
      ) : (
        <div className="mini-slip-empty"><Ticket size={24} /><p>Your slip is clear.</p><span>Add an AI read to start building.</span></div>
      )}
    </section>
  );
}

function TrendingList({ onExplore }: { onExplore: () => void }) {
  return (
    <section className="panel trending-panel">
      <div className="panel-topline"><span className="panel-icon green"><TrendingUp size={16} /></span><span className="muted-label">TRENDING NOW</span></div>
      {news.map((item, i) => (
        <button className="trending-item" key={item.id} onClick={onExplore}>
          <span className="trending-number">0{i + 1}</span>
          <span><strong>{item.title}</strong><small>{item.category} · {item.time}</small></span>
          <ChevronRight size={14} />
        </button>
      ))}
    </section>
  );
}

interface OverviewProps {
  day: DayId;
  league: string;
  onDay: (day: DayId) => void;
  onLeague: (league: string) => void;
  savedIds: number[];
  slipIds: number[];
  onToggleSlip: (fixture: Fixture) => void;
  onToggleSave: (fixture: Fixture) => void;
  onAnalyze: (fixture: Fixture) => void;
  onNavigate: (view: ViewId) => void;
}

function Overview({ day, league, onDay, onLeague, savedIds, slipIds, onToggleSlip, onToggleSave, onAnalyze, onNavigate }: OverviewProps) {
  const visible = fixtures.filter((f) => (day === "today" ? f.day !== "weekend" : f.day === day) && (league === "All" || f.league === league)).slice(0, 4);
  const selectedFixtures = fixtures.filter((f) => slipIds.includes(f.id));
  return (
    <div className="view-stack">
      <div className="page-heading">
        <div><span className="page-kicker">THE BEAUTIFUL GAME, DECODED</span><h1>Good evening, Alex <AiGlyph size={23} className="wave" /></h1><p>Here’s what the data is saying ahead of kick-off.</p></div>
        <button className="primary-button ask-ai-button" onClick={() => onNavigate("chat")}><AiGlyph size={16} /> Ask Scraypr AI</button>
      </div>

      <div className="dashboard-grid">
        <div className="primary-column">
          <Hero onFixtures={() => onNavigate("fixtures")} onPicks={() => onNavigate("picks")} />

          <section className="fixtures-section">
            <SectionHeading eyebrow="MATCH CENTRE" title="Today’s fixtures" action="All fixtures" onAction={() => onNavigate("fixtures")} />
            <div className="fixture-toolbar">
              <div className="segmented-control">
                {([["today", "Today"], ["tomorrow", "Tomorrow"], ["weekend", "Weekend"]] as [DayId, string][]).map(([id, label]) => <button key={id} className={day === id ? "active" : ""} onClick={() => onDay(id)}>{label}</button>)}
              </div>
              <div className="filter-chips">
                {["All", "Premier League", "La Liga", "Bundesliga"].map((item) => <button key={item} className={league === item ? "active" : ""} onClick={() => onLeague(item)}>{item}</button>)}
              </div>
            </div>
            <div className="fixture-grid">
              {visible.length ? visible.map((fixture) => <FixtureCard key={fixture.id} fixture={fixture} selected={slipIds.includes(fixture.id)} saved={savedIds.includes(fixture.id)} onToggleSlip={onToggleSlip} onToggleSave={onToggleSave} onAnalyze={onAnalyze} />) : <div className="empty-state compact"><CalendarDays size={26} /><h3>No fixtures in this view</h3><p>Try another day or competition.</p></div>}
            </div>
          </section>

          <section className="picks-preview">
            <SectionHeading eyebrow="ENGINE PICKS" title="Signals worth a look" action="All AI picks" onAction={() => onNavigate("picks")} />
            <div className="picks-preview-grid">
              {aiPicks.map((pick) => {
                const fixture = fixtures.find((f) => f.id === pick.legs[0].fixtureId)!;
                const selected = pick.legs.every((leg) => slipIds.includes(leg.fixtureId));
                return (
                  <article className="pick-preview-card" key={pick.id}>
                    <div className="pick-preview-top"><span className={`tier-label ${pick.tier.toLowerCase()}`}>{pick.tier}</span><span className="pick-confidence"><AiGlyph size={12} /> {pick.confidence}%</span></div>
                    <h3>{pick.title}</h3>
                    <p>{fixture.home} vs {fixture.away}</p>
                    <div className="pick-preview-bottom"><span><small>Combined odds</small><strong>{pick.odds.toFixed(2)}</strong></span><button className={selected ? "selected" : ""} onClick={() => { pick.legs.forEach((leg) => { const f = fixtures.find((x) => x.id === leg.fixtureId); if (f && !slipIds.includes(f.id)) onToggleSlip(f); }); }} aria-label="Add pick to slip">{selected ? <Check size={16} /> : <Plus size={16} />}</button></div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="right-column">
          <PointsCard onOpen={() => onNavigate("points")} />
          <AISpotlight selected={slipIds.includes(1)} onAdd={() => onToggleSlip(fixtures[0])} />
          <MiniSlip selectedFixtures={selectedFixtures} onOpen={() => onNavigate("slip")} onRemove={onToggleSlip} />
          <TrendingList onExplore={() => onNavigate("explore")} />
        </aside>
      </div>
      <div className="responsible-note"><ShieldCheck size={14} /><span>Built for insight, not guarantees. 18+ · Always bet responsibly.</span><span className="engine-status"><span /> Engine live</span></div>
    </div>
  );
}

interface FixturesViewProps {
  query: string;
  onQuery: (value: string) => void;
  day: DayId;
  onDay: (day: DayId) => void;
  savedIds: number[];
  slipIds: number[];
  onToggleSlip: (fixture: Fixture) => void;
  onToggleSave: (fixture: Fixture) => void;
  onAnalyze: (fixture: Fixture) => void;
}

function FixturesView({ query, onQuery, day, onDay, savedIds, slipIds, onToggleSlip, onToggleSave, onAnalyze }: FixturesViewProps) {
  const [league, setLeague] = useState("All");
  const [savedOnly, setSavedOnly] = useState(false);
  const filtered = fixtures.filter((f) => {
    const matchesQuery = `${f.home} ${f.away} ${f.league}`.toLowerCase().includes(query.toLowerCase());
    const matchesDay = f.day === day;
    return matchesQuery && matchesDay && (league === "All" || f.league === league) && (!savedOnly || savedIds.includes(f.id));
  });
  return (
    <div className="view-stack">
      <div className="page-heading">
        <div><span className="page-kicker">MATCH CENTRE</span><h1>Every fixture. <span className="gradient-text">Every angle.</span></h1><p>Live probabilities, form and AI reads across Europe’s biggest leagues.</p></div>
        <div className="heading-stat"><span className="heading-stat-icon"><CalendarDays size={19} /></span><div><strong>{fixtures.length}</strong><span>matches tracked</span></div></div>
      </div>
      <div className="fixture-hero-strip">
        <div><span className="live-pulse" /><strong>Matchday mode</strong><span>Data refreshes every 60 seconds</span></div>
        <div className="fixture-hero-leagues"><span><img src="/images/clubs/arsenal.svg" alt="" /> Premier League</span><span><img src="/images/clubs/real-madrid.svg" alt="" /> La Liga</span><span><img src="/images/clubs/bayern.png" alt="" /> Bundesliga</span></div>
      </div>
      <div className="filter-panel">
        <div className="filter-panel-top">
          <div className="segmented-control large">{([["today", "Today"], ["tomorrow", "Tomorrow"], ["weekend", "Weekend"]] as [DayId, string][]).map(([id, label]) => <button key={id} className={day === id ? "active" : ""} onClick={() => onDay(id)}>{label}</button>)}</div>
          <div className="filter-panel-actions"><button className={`filter-action ${savedOnly ? "active" : ""}`} onClick={() => setSavedOnly(!savedOnly)}><Bookmark size={15} /> Saved</button><button className="filter-action" onClick={() => { setLeague("All"); onQuery(""); setSavedOnly(false); }}><RotateCw size={15} /> Reset</button></div>
        </div>
        <div className="league-filter-row">{["All", "Premier League", "La Liga", "Bundesliga", "Serie A", "Ligue 1", "Eredivisie"].map((item) => <button key={item} className={league === item ? "active" : ""} onClick={() => setLeague(item)}>{item}</button>)}</div>
      </div>
      <div className="results-heading"><span><strong>{filtered.length}</strong> fixtures {query && <>matching “{query}”</>}</span><span><SlidersHorizontal size={14} /> Sorted by kick-off</span></div>
      {filtered.length ? <div className="fixture-grid fixtures-full-grid">{filtered.map((fixture) => <FixtureCard key={fixture.id} fixture={fixture} selected={slipIds.includes(fixture.id)} saved={savedIds.includes(fixture.id)} onToggleSlip={onToggleSlip} onToggleSave={onToggleSave} onAnalyze={onAnalyze} />)}</div> : <div className="empty-state"><Search size={32} /><h3>No fixtures found</h3><p>Try another team, league or day.</p><button className="secondary-button" onClick={() => { onQuery(""); setLeague("All"); setSavedOnly(false); }}>Clear filters</button></div>}
    </div>
  );
}

function TierBadge({ tier }: { tier: AIPick["tier"] }) {
  const Icon = tier === "SAFE" ? ShieldCheck : tier === "VALUE" ? Zap : Flame;
  return <span className={`tier-label ${tier.toLowerCase()}`}><Icon size={11} /> {tier}</span>;
}

interface PicksViewProps {
  slipIds: number[];
  onToggleSlip: (fixture: Fixture) => void;
  onToast: (message: string) => void;
  onNavigate: (view: ViewId) => void;
}

function PicksView({ slipIds, onToggleSlip, onToast, onNavigate }: PicksViewProps) {
  const [expanded, setExpanded] = useState<number | null>(1);
  const [issued, setIssued] = useState<number[]>([]);
  const [filter, setFilter] = useState("All");
  const filtered = aiPicks.filter((p) => filter === "All" || p.tier === filter);
  const addPick = (pick: AIPick) => {
    pick.legs.forEach((leg) => { const fixture = fixtures.find((f) => f.id === leg.fixtureId); if (fixture && !slipIds.includes(fixture.id)) onToggleSlip(fixture); });
    onToast(`${pick.title} added to your slip.`);
  };
  return (
    <div className="view-stack">
      <div className="page-heading">
        <div><span className="page-kicker">SCRAYPR ENGINE</span><h1>Less noise. <span className="gradient-text">More signal.</span></h1><p>Confidence-scoped picks built from live prices, form and matchup data.</p></div>
        <button className="primary-button" onClick={() => onNavigate("slip")}><Ticket size={16} /> Review my slip</button>
      </div>
      <div className="engine-banner">
        <div className="engine-banner-icon"><Activity size={24} /></div>
        <div><span className="engine-banner-label"><span className="live-pulse" /> ENGINE ONLINE</span><h2>142 fixtures analysed. 1,842 markets read.</h2><p>The board was refreshed 4 minutes ago. Confidence is modelled, never guaranteed.</p></div>
        <div className="engine-banner-stats"><div><strong>87%</strong><span>top confidence</span></div><div><strong>3</strong><span>active signals</span></div><div><strong>1.8k</strong><span>markets read</span></div></div>
      </div>
      <div className="picks-filter-bar"><div className="filter-chips">{["All", "SAFE", "VALUE", "BOLD"].map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item === "All" ? "All signals" : item.charAt(0) + item.slice(1).toLowerCase()}</button>)}</div><span><ShieldCheck size={14} /> Only signals above the confidence floor</span></div>
      <div className="ai-picks-list">
        {filtered.map((pick) => {
          const isOpen = expanded === pick.id;
          const isIssued = issued.includes(pick.id);
          const allSelected = pick.legs.every((leg) => slipIds.includes(leg.fixtureId));
          return (
            <article className={`ai-pick-card ${isOpen ? "expanded" : ""}`} key={pick.id}>
              <button className="ai-pick-header" onClick={() => setExpanded(isOpen ? null : pick.id)}>
                <div className="ai-pick-title"><TierBadge tier={pick.tier} /><div><h2>{pick.title}</h2><p>{pick.subtitle}</p></div></div>
                <div className="ai-pick-metrics"><div><span>Confidence</span><strong>{pick.confidence}%</strong></div><div><span>Odds</span><strong>{pick.odds.toFixed(2)}</strong></div><div><span>Legs</span><strong>{pick.legs.length}</strong></div><ChevronDown size={18} className={isOpen ? "rotated" : ""} /></div>
              </button>
              {isOpen && (
                <div className="ai-pick-body">
                  <div className="ai-pick-note"><AiGlyph size={17} /><p>{pick.note}</p></div>
                  <div className="ai-pick-legs">{pick.legs.map((leg) => { const fixture = fixtures.find((f) => f.id === leg.fixtureId)!; return <div className="ai-pick-leg" key={leg.fixtureId}><img src={fixture.homeCrest} alt="" /><div><span>{leg.market}</span><small>{fixture.league} · {fixture.time}</small></div><div className="leg-probability"><span style={{ width: `${leg.probability}%` }} /></div><strong>{leg.probability}%</strong><span className="leg-odds">{leg.odds.toFixed(2)}</span></div>; })}</div>
                  <div className="ai-pick-actions">
                    <button className={`primary-button ${allSelected ? "is-selected" : ""}`} onClick={() => addPick(pick)}>{allSelected ? <Check size={16} /> : <Plus size={16} />}{allSelected ? "In your slip" : "Add to my slip"}</button>
                    <button className="secondary-button" onClick={() => { setIssued([...issued, pick.id]); onToast("Demo booking code generated: SCR-8742-X"); }}>{isIssued ? <><Copy size={15} /> {isIssued ? "SCR-8742-X" : ""}</> : <><Ticket size={15} /> Generate code</>}</button>
                    <span className="code-expiry"><Clock3 size={13} /> {isIssued ? "Demo code · expires in 24h" : "SportyBet compatible"}</span>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
      <div className="engine-footnote"><Info size={15} /><p>Probabilities are modelled from live prices and historical data. Booking codes are demo values in this static preview. Nothing here is a guarantee. 18+ · Bet responsibly.</p></div>
    </div>
  );
}

interface SlipViewProps {
  slipIds: number[];
  onToggleSlip: (fixture: Fixture) => void;
  onToast: (message: string) => void;
  onNavigate: (view: ViewId) => void;
}

function SlipView({ slipIds, onToggleSlip, onToast, onNavigate }: SlipViewProps) {
  const [stake, setStake] = useState("1000");
  const [saved, setSaved] = useState(false);
  const selected = fixtures.filter((f) => slipIds.includes(f.id));
  const odds = selected.reduce((acc, f) => acc * f.odds, 1);
  const potential = (Number(stake) || 0) * odds;
  return (
    <div className="view-stack">
      <div className="page-heading">
        <div><span className="page-kicker">SLIP BUILDER</span><h1>Your slip. <span className="gradient-text">Your read.</span></h1><p>Review each leg, set your stake and keep the decision in your hands.</p></div>
        <button className="secondary-button" onClick={() => onNavigate("picks")}><AiGlyph size={15} /> Add AI picks</button>
      </div>
      {selected.length ? (
        <div className="slip-layout">
          <div className="slip-main">
            <div className="slip-summary-strip"><div><span className="panel-icon violet"><Ticket size={17} /></span><div><strong>{selected.length} {selected.length === 1 ? "leg" : "legs"} in your slip</strong><span>Accumulator · Best available odds</span></div></div><span className="slip-odds">× {odds.toFixed(2)}</span></div>
            <div className="slip-legs">{selected.map((fixture, index) => <article className="slip-leg-card" key={fixture.id}><div className="slip-leg-number">{String(index + 1).padStart(2, "0")}</div><div className="slip-leg-content"><div className="slip-leg-meta"><span>{fixture.league} · {fixture.day === "today" ? "Today" : fixture.day} · {fixture.time}</span><span className="slip-confidence"><AiGlyph size={11} /> {fixture.confidence}% confidence</span></div><div className="slip-leg-match"><img src={fixture.homeCrest} alt="" /><strong>{fixture.home} <span>vs</span> {fixture.away}</strong><img src={fixture.awayCrest} alt="" /></div><div className="slip-leg-pick"><Target size={14} /><span>{fixture.pick}</span><strong>{fixture.odds.toFixed(2)}</strong></div></div><button className="remove-leg" onClick={() => onToggleSlip(fixture)} aria-label={`Remove ${fixture.home} fixture`}><X size={16} /></button></article>)}</div>
            <div className="slip-save-row"><button className={`secondary-button ${saved ? "is-selected" : ""}`} onClick={() => { setSaved(!saved); onToast(saved ? "Slip removed from saved." : "Slip saved to your account."); }}>{saved ? <Check size={15} /> : <Bookmark size={15} />}{saved ? "Slip saved" : "Save slip"}</button><span><LockKeyhole size={13} /> Your selections stay private</span></div>
          </div>
          <aside className="slip-calculator">
            <div className="calculator-head"><span className="panel-icon green"><Wallet size={17} /></span><div><h3>Potential return</h3><span>Accumulator calculator</span></div></div>
            <label className="stake-label">Your stake <span>NGN</span><div className="stake-input"><span>₦</span><input value={stake} onChange={(e) => setStake(e.target.value.replace(/[^0-9]/g, ""))} inputMode="numeric" /></div></label>
            <div className="quick-stakes">{[500, 1000, 5000, 10000].map((value) => <button key={value} className={stake === String(value) ? "active" : ""} onClick={() => setStake(String(value))}>₦{value.toLocaleString()}</button>)}</div>
            <div className="calculator-lines"><div><span>Total odds</span><strong>{odds.toFixed(2)}</strong></div><div><span>Stake</span><strong>₦{Number(stake || 0).toLocaleString()}</strong></div><div><span>Potential return</span><strong className="return-value">₦{potential.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></div></div>
            <button className="primary-button full-width" onClick={() => onToast("Demo slip ready. Connect your bookmaker API to place it.")}>Review booking code <ArrowRight size={16} /></button>
            <p className="calculator-note"><ShieldCheck size={13} /> No stake is placed in this preview.</p>
          </aside>
        </div>
      ) : (
        <div className="empty-state slip-empty"><div className="empty-orbit"><Ticket size={38} /></div><span className="page-kicker">A CLEAN SLATE</span><h2>Your next read starts here.</h2><p>Add a fixture or let the Scraypr engine suggest a signal.</p><button className="primary-button" onClick={() => onNavigate("picks")}><AiGlyph size={16} /> Explore AI picks</button></div>
      )}
    </div>
  );
}

function ExploreView({ onAnalyze, onNavigate }: { onAnalyze: (fixture: Fixture) => void; onNavigate: (view: ViewId) => void }) {
  const [category, setCategory] = useState("Everything");
  const [webQuery, setWebQuery] = useState("");
  const categories = ["Everything", "Premier League", "La Liga", "Champions League", "Transfers"];
  const topics = ["Title race", "Champions League", "Transfers", "Injuries", "Tactics"];
  const leagues = [
    { name: "Premier League", country: "England", teams: 20, color: "#a855f7", crest: "/images/clubs/arsenal.svg" },
    { name: "La Liga", country: "Spain", teams: 20, color: "#fb7185", crest: "/images/clubs/real-madrid.svg" },
    { name: "Bundesliga", country: "Germany", teams: 18, color: "#f43f5e", crest: "/images/clubs/bayern.png" },
    { name: "Serie A", country: "Italy", teams: 20, color: "#38bdf8", crest: "/images/clubs/inter.png" },
    { name: "Ligue 1", country: "France", teams: 18, color: "#60a5fa", crest: "/images/clubs/psg.svg" },
    { name: "Champions League", country: "Europe", teams: 36, color: "#818cf8", crest: "/images/clubs/barcelona.svg" },
  ];
  const filteredResults = webResults.filter((result) => {
    const matchesCategory = category === "Everything" || result.category === category;
    const query = webQuery.trim().toLowerCase();
    const matchesQuery = !query || `${result.title} ${result.snippet} ${result.source} ${result.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
  const openWeb = (query = webQuery) => {
    const clean = query.trim() || "latest football news";
    window.open(`https://www.google.com/search?q=${encodeURIComponent(clean)}`, "_blank", "noopener,noreferrer");
  };
  return (
    <div className="view-stack explore-view">
      <div className="page-heading">
        <div><span className="page-kicker">OPEN-WEB EXPLORER</span><h1>The whole game. <span className="gradient-text">The whole web.</span></h1><p>Follow any story, source or competition—then keep going wherever the web takes you.</p></div>
        <div className="explore-live-badge"><span className="live-pulse" /><strong>248 sources connected</strong><span>Open web</span></div>
      </div>

      <section className="web-explorer-panel">
        <div className="web-explorer-glow" />
        <div className="web-explorer-head"><span className="web-explorer-icon"><RobotGlyph size={27} /></span><div><span>SCOUT-01 IS READY</span><h2>Where should we look next?</h2></div></div>
        <form className="web-search-form" onSubmit={(event) => { event.preventDefault(); openWeb(); }}>
          <Search size={19} />
          <input value={webQuery} onChange={(event) => setWebQuery(event.target.value)} placeholder="Search a team, transfer, tactic or story across the web…" aria-label="Search the open web" />
          <button type="submit">Search the web <ArrowUpRight size={15} /></button>
        </form>
        <div className="web-topic-row"><span>Try</span>{topics.map((topic) => <button key={topic} onClick={() => { setWebQuery(topic); setCategory("Everything"); }}>{topic} <ArrowUpRight size={11} /></button>)}</div>
      </section>

      <section className="research-agents-section">
        <SectionHeading eyebrow="HELPER ROBOTS" title="Your research crew" action="Agent activity" onAction={() => onNavigate("chat")} />
        <div className="research-agent-grid">
          {researchAgents.map((agent) => (
            <article className="research-agent-card" key={agent.id}>
              <div className="agent-robot"><RobotGlyph size={29} /></div>
              <div className="agent-copy"><div><strong>{agent.name}</strong><span className={`agent-status ${agent.status.toLowerCase()}`}><i />{agent.status}</span></div><span>{agent.role}</span><small>{agent.detail}</small><div className="agent-progress"><span style={{ width: `${agent.progress}%` }} /></div></div>
            </article>
          ))}
        </div>
      </section>

      <div className="explore-feature"><img src="/images/news-2.jpg" alt="Floodlit football stadium" /><div className="explore-feature-overlay" /><div className="explore-feature-content"><span className="hero-eyebrow"><span className="live-pulse" /> EDITOR’S PICK</span><h2>The new midfield arms race</h2><p>How Europe’s elite are rebuilding around control, progression and chaos.</p><button className="glass-button" onClick={() => onAnalyze(fixtures[0])}>Read the match briefing <ArrowUpRight size={15} /></button></div></div>

      <section>
        <SectionHeading eyebrow="ACROSS THE WEB" title="Fresh from trusted sources" action="Open web search" onAction={() => openWeb()} />
        <div className="filter-chips explore-categories">{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="web-results-list">
          {filteredResults.length ? filteredResults.map((result) => (
            <a className="web-result-card" key={result.id} href={result.url} target="_blank" rel="noopener noreferrer">
              <span className="web-source-mark" style={{ color: result.accent, background: `${result.accent}14`, borderColor: `${result.accent}2b` }}>{result.source.slice(0, 1)}</span>
              <div className="web-result-copy"><div className="web-result-meta"><strong>{result.source}</strong><span>{result.domain}</span><i /> <span>{result.time}</span></div><h3>{result.title}</h3><p>{result.snippet}</p><span className="web-result-category">{result.category}</span></div>
              <span className="web-result-open">Open source <ArrowUpRight size={15} /></span>
            </a>
          )) : <div className="empty-state compact"><Search size={25} /><h3>No connected sources match that search</h3><p>The web is still open. Launch a full web search to keep exploring.</p><button className="secondary-button" onClick={() => openWeb()}>Search the open web <ArrowUpRight size={14} /></button></div>}
        </div>
        <div className="open-web-note"><Globe2 size={14} /><span>Explore is a launchpad, not a walled garden. Every source opens in a new tab and your web search can go beyond connected sources.</span></div>
      </section>

      <section><SectionHeading eyebrow="COMPETITIONS" title="Follow your leagues" /><div className="league-grid">{leagues.map((league) => <button className="league-card" key={league.name} onClick={() => onNavigate("fixtures")}><span className="league-card-glow" style={{ background: league.color }} /><img src={league.crest} alt="" /><div><strong>{league.name}</strong><span>{league.country} · {league.teams} teams</span></div><ArrowUpRight size={16} /></button>)}</div></section>
    </div>
  );
}

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
}

interface ChatExperienceProps {
  seed?: string;
  onClose?: () => void;
  fullPage?: boolean;
  onToast: (message: string) => void;
}

function ChatExperience({ seed = "", onClose, fullPage = false, onToast }: ChatExperienceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, role: "assistant", content: "Hey Alex. I’m Scraypr AI. Ask me about a fixture, a market, or the story behind the numbers." },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const seeded = useRef(false);

  useEffect(() => {
    if (seed && !seeded.current) {
      seeded.current = true;
      sendMessage(seed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [messages, thinking]);

  function getReply(question: string) {
    const q = question.toLowerCase();
    if (q.includes("arsenal") || q.includes("city")) return "Arsenal vs Man City is the strongest goals signal on today’s board. The model reads 41% home / 24% draw / 35% away, with Over 2.5 goals at 86% confidence (demo odds 1.72). Arsenal’s recent chance quality is up 14%, while City remain dangerous in transition. I’d treat this as a value signal, not a certainty.";
    if (q.includes("madrid") || q.includes("atlético") || q.includes("atletico")) return "The Madrid derby leans home: 58% Real Madrid, 25% draw, 17% Atlético. The key matchup is Madrid’s progression through midfield against Atlético’s compact mid-block. Real Madrid to win is the cleanest read at 82% confidence, but the derby’s variance means stake discipline matters.";
    if (q.includes("slip")) return "Your current slip combines the strongest available reads without doubling up on the same fixture. Keep combined odds in context: higher odds usually mean lower joint probability. Open My Slip to review each leg, adjust your stake and inspect the potential return.";
    if (q.includes("safe") || q.includes("pick") || q.includes("signal")) return "Today’s highest-confidence signal is Barcelona to win at 89%, followed by PSG to win & over 2.5 goals at 88%. For a more balanced slip, the Derby day value pick combines Over 2.5 goals with Liverpool to win at 87% confidence. All figures are modelled estimates, not guarantees.";
    if (q.includes("premium") || q.includes("plan")) return "Premium unlocks unlimited AI analysis, deeper fixture briefings, additional slip insights and priority signals. You can also use points for weekly passes. Head to Premium to compare the monthly and annual plans.";
    return "I’m reading the same live board you are. The clearest signals right now are Arsenal vs Man City over 2.5 goals (86%), Barcelona to win (89%) and Real Madrid to win (82%). Tell me a team or fixture and I’ll break down the probabilities, form and matchup details.";
  }

  function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || thinking) return;
    const userMessage: ChatMessage = { id: Date.now(), role: "user", content: clean };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setThinking(true);
    window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: "assistant", content: getReply(clean) }]);
      setThinking(false);
    }, 850);
  }

  const suggestions = ["Break down Arsenal vs Man City", "What’s the safest pick today?", "How should I build my slip?"];

  return (
    <div className={`chat-experience ${fullPage ? "full-page" : "drawer"}`}>
      {!fullPage && <div className="chat-drawer-head"><div className="chat-agent"><span className="chat-agent-mark"><BrandMark size={28} /></span><div><strong>Scraypr AI</strong><span><span className="online-dot" /> Online · reading live data</span></div></div><button className="icon-button" onClick={onClose} aria-label="Close chat"><X size={19} /></button></div>}
      <div className="chat-messages">
        <div className="chat-date"><span>TODAY</span></div>
        {messages.map((message) => <div className={`chat-message ${message.role}`} key={message.id}>{message.role === "assistant" && <span className="message-avatar"><BrandMark size={22} /></span>}<div className="message-bubble">{message.content}{message.role === "assistant" && <button className="message-copy" onClick={() => { navigator.clipboard?.writeText(message.content); onToast("Analysis copied to clipboard."); }} aria-label="Copy analysis"><Copy size={12} /></button>}</div></div>)}
        {thinking && <div className="chat-message assistant"><span className="message-avatar"><BrandMark size={22} /></span><div className="message-bubble typing"><span /><span /><span /></div></div>}
        <div ref={bottomRef} />
      </div>
      <div className="chat-composer-area">
        {messages.length < 3 && <div className="chat-suggestions">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => sendMessage(suggestion)}>{suggestion} <ArrowUpRight size={12} /></button>)}</div>}
        <form className="chat-composer" onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}><input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about any fixture or market…" aria-label="Message Scraypr AI" /><button type="submit" disabled={!input.trim() || thinking} aria-label="Send message"><Send size={17} /></button></form>
        <p className="chat-footnote"><ShieldCheck size={11} /> AI can make mistakes. Always verify before acting.</p>
      </div>
    </div>
  );
}

function ChatPage({ onToast }: { onToast: (message: string) => void }) {
  return (
    <div className="view-stack chat-page">
      <div className="page-heading"><div><span className="page-kicker">SCRAYPR AI</span><h1>Ask the game. <span className="gradient-text">Not the crowd.</span></h1><p>Fixture breakdowns, market context and matchup intelligence in plain language.</p></div><div className="chat-page-status"><span className="online-dot" /> Engine connected <span>·</span> 18 AI reads left today</div></div>
      <div className="chat-page-layout"><div className="chat-main-panel"><ChatExperience fullPage onToast={onToast} /></div><aside className="chat-context-panel"><div className="chat-context-head"><AiGlyph size={17} /><strong>Today’s context</strong></div><p>Scraypr AI is tracking 142 fixtures and 1,842 markets.</p><div className="context-list">{fixtures.slice(0, 4).map((fixture) => <div key={fixture.id}><img src={fixture.homeCrest} alt="" /><span><strong>{fixture.home} vs {fixture.away}</strong><small>{fixture.league} · {fixture.time}</small></span><span className="context-confidence">{fixture.confidence}%</span></div>)}</div><div className="context-tip"><Info size={14} /><span>Ask about form, probabilities, value or how two markets relate.</span></div></aside></div>
    </div>
  );
}

function PointsView({ onToast, onNavigate }: { onToast: (message: string) => void; onNavigate: (view: ViewId) => void }) {
  const [balance, setBalance] = useState(2450);
  const [redeemed, setRedeemed] = useState<number[]>([]);
  const redeem = (id: number, cost: number, title: string) => {
    if (balance < cost) { onToast("You need more points for this reward."); return; }
    setBalance(balance - cost); setRedeemed([...redeemed, id]); onToast(`${title} unlocked with your points.`);
  };
  return (
    <div className="view-stack">
      <div className="page-heading"><div><span className="page-kicker">POINTS & REWARDS</span><h1>Good reads. <span className="gradient-text">Real rewards.</span></h1><p>Earn points for showing up, learning and staying close to the game.</p></div><button className="primary-button" onClick={() => { setBalance(balance + 50); onToast("Daily check-in complete. +50 points."); }}><Gift size={16} /> Daily check-in <span className="button-badge">+50</span></button></div>
      <div className="points-hero-grid"><section className="points-balance-card"><div className="points-balance-glow" /><span className="panel-icon amber"><Coins size={20} /></span><span className="muted-label">AVAILABLE BALANCE</span><div className="points-balance-value">{balance.toLocaleString()} <span>pts</span></div><div className="points-balance-change"><TrendingUp size={14} /> +370 earned this month</div><div className="points-balance-footer"><span><Flame size={14} /> 6 day streak</span><span><Trophy size={14} /> Rank: Analyst</span></div></section><section className="points-earn-card"><div className="panel-topline"><span className="panel-icon violet"><Zap size={17} /></span><span className="muted-label">WAYS TO EARN</span></div>{[{ title: "Daily check-in", detail: "Keep your streak alive", value: "+50", icon: CalendarDays }, { title: "Read an AI briefing", detail: "Learn something new", value: "+20", icon: AiGlyph }, { title: "Save a fixture", detail: "Build your watchlist", value: "+10", icon: Bookmark }, { title: "Share a slip", detail: "Bring a friend in", value: "+100", icon: Users }].map((item) => <div className="earn-row" key={item.title}><span className="earn-icon"><item.icon size={16} /></span><div><strong>{item.title}</strong><small>{item.detail}</small></div><strong className="earn-value">{item.value}</strong></div>)}</section></div>
      <section><SectionHeading eyebrow="REDEEM" title="Turn points into an edge" action="How points work" onAction={() => onToast("Points are loyalty rewards. They have no cash value and cannot be withdrawn.")} /><div className="rewards-grid">{rewards.map((reward) => { const Icon = iconMap[reward.icon] || Gift; const isRedeemed = redeemed.includes(reward.id); return <article className="reward-card" key={reward.id}><div className="reward-card-icon"><Icon size={23} /></div><span className="reward-cost"><Coins size={13} /> {reward.cost.toLocaleString()} pts</span><h3>{reward.title}</h3><p>{reward.description}</p><button className={isRedeemed ? "is-selected" : ""} onClick={() => redeem(reward.id, reward.cost, reward.title)} disabled={isRedeemed}>{isRedeemed ? <><Check size={15} /> Unlocked</> : <>Redeem reward <ArrowRight size={15} /></>}</button></article>; })}</div></section>
      <section className="points-history"><SectionHeading eyebrow="ACTIVITY" title="Recent points" /><div className="history-table"><div className="history-row history-head"><span>Activity</span><span>Date</span><span>Points</span></div>{[{ title: "Daily check-in", date: "Today, 09:14", points: "+50" }, { title: "AI briefing read", date: "Yesterday, 20:32", points: "+20" }, { title: "Fixture saved", date: "Yesterday, 18:05", points: "+10" }, { title: "Slip shared", date: "13 Sep, 14:22", points: "+100" }].map((row) => <div className="history-row" key={row.title}><span><span className="history-dot" />{row.title}</span><span>{row.date}</span><strong>{row.points}</strong></div>)}</div></section>
      <button className="premium-points-banner" onClick={() => onNavigate("premium")}><span className="premium-banner-icon"><Crown size={25} /></span><div><span>WANT THE FULL PICTURE?</span><h3>Go Premium. Get unlimited AI intelligence.</h3><p>Deeper briefings, more reads and priority signals.</p></div><span className="secondary-button">Compare plans <ArrowRight size={15} /></span></button>
    </div>
  );
}

function PremiumView({ onToast, onNavigate }: { onToast: (message: string) => void; onNavigate: (view: ViewId) => void }) {
  const [annual, setAnnual] = useState(true);
  const [selected, setSelected] = useState("Pro");
  const plans = [
    { name: "Starter", monthly: 0, yearly: 0, description: "For following the game with clarity.", features: ["Daily fixture overview", "3 AI reads per day", "Standard probabilities", "Points & rewards"], cta: "Current plan" },
    { name: "Pro", monthly: 2500, yearly: 24000, description: "For readers who want every angle.", features: ["Unlimited AI analysis", "Full fixture briefings", "AI slip builder & codes", "Advanced form models", "Priority signals", "Ad-free experience"], cta: "Upgrade to Pro" },
    { name: "Elite", monthly: 4500, yearly: 43200, description: "For the deepest matchday intelligence.", features: ["Everything in Pro", "Early signal access", "Custom watchlists", "Historical model exports", "Priority support", "Elite profile badge"], cta: "Go Elite" },
  ];
  return (
    <div className="view-stack premium-view">
      <div className="premium-heading"><span className="premium-heading-icon"><Crown size={26} /></span><span className="page-kicker">SCRAYPR PREMIUM</span><h1>See what everyone else <span className="gradient-text">misses.</span></h1><p>More intelligence. Less noise. One unfair-looking advantage.</p><div className="billing-toggle"><button className={!annual ? "active" : ""} onClick={() => setAnnual(false)}>Monthly</button><button className={annual ? "active" : ""} onClick={() => setAnnual(true)}>Yearly <span>Save 20%</span></button></div></div>
      <div className="pricing-grid">{plans.map((plan) => { const isPro = plan.name === "Pro"; const isSelected = selected === plan.name; return <article className={`pricing-card ${isPro ? "featured" : ""} ${isSelected ? "selected" : ""}`} key={plan.name}>{isPro && <div className="popular-badge"><AiGlyph size={12} /> MOST POPULAR</div>}<div className="plan-name-row"><span className="plan-icon">{plan.name === "Starter" ? <ShieldCheck size={20} /> : plan.name === "Pro" ? <Zap size={20} /> : <Crown size={20} />}</span><h2>{plan.name}</h2>{isSelected && <CheckCircle2 size={19} className="plan-check" />}</div><p>{plan.description}</p><div className="plan-price"><span>₦</span><strong>{(annual ? plan.yearly : plan.monthly).toLocaleString()}</strong><small>{plan.monthly === 0 ? "forever" : annual ? "/ year" : "/ month"}</small></div>{annual && plan.monthly > 0 && <span className="plan-saving">₦{Math.round(plan.monthly * 12 * 0.8).toLocaleString()} billed yearly</span>}<button className={isPro ? "primary-button full-width" : "secondary-button full-width"} onClick={() => { setSelected(plan.name); if (plan.name !== "Starter") onToast(`${plan.name} selected. Connect your payment provider to activate.`); }}>{plan.cta} {plan.name !== "Starter" && <ArrowRight size={15} />}</button><div className="plan-divider" /><span className="plan-features-label">WHAT’S INCLUDED</span><ul>{plan.features.map((feature) => <li key={feature}><Check size={14} /> {feature}</li>)}</ul></article>; })}</div>
      <div className="payment-rails"><span><CreditCard size={17} /> Card & transfer</span><span><Smartphone size={17} /> USSD</span><span><Wallet size={17} /> Crypto</span><span><ShieldCheck size={17} /> Verified payments</span></div>
      <div className="premium-faq"><div><h3>Can I pay with points?</h3><p>Yes. Points can unlock weekly and daily passes. They’re loyalty rewards and have no cash value.</p></div><div><h3>Can I cancel anytime?</h3><p>Your plan stays active until the end of the billing period. No hidden charges or awkward calls.</p></div><div><h3>Does Premium guarantee wins?</h3><p>No. Premium gives you deeper analysis and more signals—not certainty. Always bet responsibly.</p></div></div>
      <button className="premium-back-link" onClick={() => onNavigate("overview")}>Back to overview <ArrowRight size={14} /></button>
    </div>
  );
}

function MobileNav({ active, slipCount, onNavigate }: { active: ViewId; slipCount: number; onNavigate: (view: ViewId) => void }) {
  const items = navItems.filter((item) => ["explore", "overview", "fixtures", "picks", "slip"].includes(item.id));
  return <nav className="mobile-bottom-nav" aria-label="Mobile navigation">{items.map((item) => { const Icon = iconMap[item.icon]; const isActive = active === item.id; return <button key={item.id} className={isActive ? "active" : ""} onClick={() => onNavigate(item.id)}><span><Icon size={19} />{item.id === "slip" && slipCount > 0 && <i>{slipCount}</i>}</span><small>{item.label === "AI Picks" ? "Picks" : item.label === "My Slip" ? "Slip" : item.label === "AI Chat" ? "Chat" : item.label}</small></button>; })}</nav>;
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>("explore");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [day, setDay] = useState<DayId>("today");
  const [league, setLeague] = useState("All");
  const [savedIds, setSavedIds] = useState<number[]>([2]);
  const [slipIds, setSlipIds] = useState<number[]>([1, 5]);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatSeed, setChatSeed] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.querySelector<HTMLInputElement>(".global-search input")?.focus();
      }
      if (event.key === "Escape") { setChatOpen(false); setMobileOpen(false); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigate = (view: ViewId) => {
    setActiveView(view);
    if (view !== "fixtures") setQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSlip = (fixture: Fixture) => {
    const exists = slipIds.includes(fixture.id);
    setSlipIds((prev) => exists ? prev.filter((id) => id !== fixture.id) : [...prev, fixture.id]);
    setToast(exists ? `${fixture.home} vs ${fixture.away} removed from your slip.` : `${fixture.home} vs ${fixture.away} added to your slip.`);
  };

  const toggleSave = (fixture: Fixture) => {
    const exists = savedIds.includes(fixture.id);
    setSavedIds((prev) => exists ? prev.filter((id) => id !== fixture.id) : [...prev, fixture.id]);
    setToast(exists ? "Fixture removed from saved." : "Fixture saved to your watchlist.");
  };

  const analyze = (fixture: Fixture) => {
    setChatSeed(`Break down ${fixture.home} vs ${fixture.away}`);
    setChatOpen(true);
  };

  const openChat = () => { setChatSeed(""); setChatOpen(true); };

  return (
    <div className="app-shell">
      <Sidebar active={activeView} slipCount={slipIds.length} mobileOpen={mobileOpen} onNavigate={navigate} onClose={() => setMobileOpen(false)} onToast={setToast} />
      <div className="app-main">
        <Topbar query={query} onQuery={setQuery} onMenu={() => setMobileOpen(true)} onNavigate={navigate} onToast={setToast} />
        <main className="page-content">
          {activeView === "overview" && <Overview day={day} league={league} onDay={setDay} onLeague={setLeague} savedIds={savedIds} slipIds={slipIds} onToggleSlip={toggleSlip} onToggleSave={toggleSave} onAnalyze={analyze} onNavigate={navigate} />}
          {activeView === "fixtures" && <FixturesView query={query} onQuery={setQuery} day={day} onDay={setDay} savedIds={savedIds} slipIds={slipIds} onToggleSlip={toggleSlip} onToggleSave={toggleSave} onAnalyze={analyze} />}
          {activeView === "picks" && <PicksView slipIds={slipIds} onToggleSlip={toggleSlip} onToast={setToast} onNavigate={navigate} />}
          {activeView === "slip" && <SlipView slipIds={slipIds} onToggleSlip={toggleSlip} onToast={setToast} onNavigate={navigate} />}
          {activeView === "explore" && <ExploreView onAnalyze={analyze} onNavigate={navigate} />}
          {activeView === "chat" && <ChatPage onToast={setToast} />}
          {activeView === "points" && <PointsView onToast={setToast} onNavigate={navigate} />}
          {activeView === "premium" && <PremiumView onToast={setToast} onNavigate={navigate} />}
        </main>
      </div>
      <MobileNav active={activeView} slipCount={slipIds.length} onNavigate={navigate} />
      {chatOpen && <div className="chat-drawer-wrap"><div className="chat-drawer-scrim" onClick={() => setChatOpen(false)} /><ChatExperience seed={chatSeed} onClose={() => setChatOpen(false)} onToast={setToast} /></div>}
      {toast && <div className="toast" role="status"><span><Check size={14} /></span>{toast}<button onClick={() => setToast("")} aria-label="Dismiss notification"><X size={14} /></button></div>}
      <button className="floating-ai" onClick={openChat} aria-label="Ask Scraypr AI"><AiGlyph size={20} /><span>Ask AI</span></button>
    </div>
  );
}
