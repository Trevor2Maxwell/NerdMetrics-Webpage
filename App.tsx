import { useState, type ReactNode } from 'react';
import { Link, Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { ArrowRight, Menu, X } from 'lucide-react';

const brandName = 'Nerd Metrics Games';
const brandLogo = `${import.meta.env.BASE_URL}nerd-metrics-games-logo.png`;

function Brand() {
  return (
    <Link href="/" className="brand" aria-label={`${brandName} home`}>
      <img className="brand-mark" src={brandLogo} alt="" width={40} height={40} />
      <span>{brandName}</span>
    </Link>
  );
}

function Header({ path }: { path: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: '/', label: 'Home' },
    { href: '/library', label: 'Library' },
    { href: '/documentation', label: 'Documentation' },
    { href: '/about', label: 'About' },
  ];

  return (
    <header className="site-header">
      <div className="topbar">
        <Brand />
        <button
          className="mobile-menu"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={`nav-links ${menuOpen ? 'menu-open' : ''}`} aria-label="Main navigation">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${path === item.href ? 'active' : ''}`}
              aria-current={path === item.href ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} {brandName}</span>
      <a href={`${import.meta.env.BASE_URL}guides/zoom-team-building-games/`}>Team-building guide</a>
    </footer>
  );
}

function FeaturedGame() {
  return (
    <section className="featured-game" aria-labelledby="featured-game-title">
      <div className="featured-game-card">
        <img
          className="featured-game-cover"
          src={`${import.meta.env.BASE_URL}games/light-cycle-battle/zoom-cover.png`}
          alt="Light cycles leaving colorful trails across a dark grid"
          width={1824}
          height={176}
          loading="lazy"
        />
        <div className="featured-game-copy">
          <span className="featured-game-label">Featured game</span>
          <h2 id="featured-game-title">{lightCycleBattle.name}</h2>
          <p>{lightCycleBattle.description}</p>
          <Link href={lightCycleBattle.path} className="featured-game-link">See how to play</Link>
        </div>
      </div>
    </section>
  );
}

function QuickStart() {
  return (
    <section className="meeple-explainer" aria-labelledby="meeple-explainer-title">
      <div>
        <h2 id="meeple-explainer-title">From meeting to game night</h2>
        <ol className="meeple-steps" role="list">
          <li><strong>Open a game</strong><span>Launch it from Apps in your Zoom meeting.</span></li>
          <li><strong>Share the link</strong><span>Drop the lobby link in the meeting chat.</span></li>
          <li><strong>Play together</strong><span>Everyone else joins from their browser.</span></li>
        </ol>
      </div>
      <div className="meeple-illustration">
        <img
          src={`${import.meta.env.BASE_URL}nerd-metrics-meeple-computer.png`}
          alt="A teal meeple at a vintage computer"
          width={640}
          height={480}
          decoding="async"
        />
      </div>
    </section>
  );
}

function CouchCoop() {
  return (
    <section className="couch-section" aria-labelledby="couch-title">
      <div className="couch-explainer">
        <h2 id="couch-title">Couch Co-op feel for teams that are not close by.</h2>
        <figure>
          <img
            src={`${import.meta.env.BASE_URL}nerd-metrics-couch-coop.png`}
            alt="Three meeples share a couch on the left and join separate video-call tiles on the right"
            width={1440}
            height={328}
            loading="lazy"
          />
          <figcaption className="couch-caption">
            <span>Bring that split-screen gaming energy</span>
            <ArrowRight className="couch-caption-arrow" aria-hidden="true" />
            <span>to your virtual team meetings.</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Home() {
  return (
    <main id="main-content">
      <section className="hero">
        <p className="eyebrow">Team building, made easier</p>
        <h1>Start a team game right from Zoom.</h1>
        <QuickStart />
        <div className="hero-copy-wrap">
          <h2 className="hero-slogan">Make memories with your work mates.</h2>
          <p className="hero-description">
            The host owns the game and can invite whoever they want to play.
          </p>
          <Link href="/library" className="button-primary">
            Browse the game library <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CouchCoop />

      <section className="investment-band" aria-labelledby="investment-title">
        <div className="investment-layout">
          <div className="investment-copy">
            <p className="eyebrow">Why play together?</p>
            <h2 id="investment-title">Investing in relationships can pay huge returns.</h2>
            <p>
              Play a round to welcome a new teammate, kick off a team call, or have a consistent way
              to connect when your team all works remotely.
            </p>
          </div>
          <FeaturedGame />
        </div>
      </section>
    </main>
  );
}

function About() {
  return (
    <main id="main-content" className="page-wrap about-page">
      <h1 className="page-title about-title">About {brandName}</h1>
      <p className="about-tagline">We promise numbers in the name and deliver laughter in the games.</p>
      <div className="about-copy">
        <p className="page-lede">
          Nerd Metrics Games started with a remote team trying to plan a game night over Zoom.
          Finding something everyone could play was harder than expected. Most of the options were
          trivia, and the rest were scattered across different sites and tools. That sparked a
          simple idea. What if there were more games you could open right inside the meeting?
        </p>
        <p className="page-lede">
          That’s what we’re building today. Nerd Metrics Games is a growing library of games that
          make it easier to get your team together and play. The host launches a game from the{' '}
          <strong>Apps</strong> menu in a Zoom meeting and drops the lobby link in chat so everyone
          else can join from their browser. The hardest part should be getting everyone to agree
          that it’s the last round.
        </p>
        <Link href="/library" className="button-primary">
          Browse the game library <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <img
        className="about-logo"
        src={brandLogo}
        alt="Blue bar chart and teal arcade joystick"
        width={256}
        height={256}
      />
    </main>
  );
}

type Game = {
  name: string;
  category: string;
  description: string;
  path?: string;
  icon?: string;
  workInProgress?: boolean;
};

const lightCycleBattle = {
  name: 'Light Cycle Battle',
  category: 'Arcade',
  description: 'Race light cycles and dodge trails with up to 12 players. Activate speed boosts or throw your disc to outplay your opponents.',
  path: '/games/light-cycle-battle/',
  icon: '/games/light-cycle-battle/icon.png',
};
const zoomMarketplaceUrl = 'https://marketplace.zoom.us/';

const games: Game[] = [
  lightCycleBattle,
  {
    name: 'Mystery Character',
    category: 'Conversation',
    description: 'Ask yes-or-no questions to identify the mystery character in a Zoom meeting with up to 8 players.',
    workInProgress: true,
  },
  {
    name: 'Drawing Telephone',
    category: 'Creative',
    icon: '/games/drawing-telephone/icon.png',
    description: 'Take turns drawing prompts and guessing what others drew. See how the original idea changes as it passes around the group.',
    workInProgress: true,
  },
  {
    name: 'Survey Showdown',
    category: 'Teamwork',
    description: 'Compete in teams to guess the most popular answers to survey questions.',
    workInProgress: true,
  },
  {
    name: 'Murder Mystery',
    category: 'Teamwork',
    description: 'Compare clues, question suspects, and work together to solve the case.',
    workInProgress: true,
  },
];

const categories = ['All games', ...new Set(games.map((game) => game.category))];

function Library() {
  const [filter, setFilter] = useState('All games');
  const visibleGames = filter === 'All games'
    ? games
    : games.filter((game) => game.category === filter);

  return (
    <main id="main-content" className="page-wrap">
      <p className="eyebrow">Game library</p>
      <h1 className="page-title">Find your next team game.</h1>
      <p className="page-lede">Explore our expanding library of games available on the Zoom Marketplace.</p>

      <div className="filter-row" role="group" aria-label="Filter games">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-button ${filter === category ? 'selected' : ''}`}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="game-grid" aria-live="polite">
        {visibleGames.map((game) => {
          const title = (
            <>
              {game.icon && <img className="game-icon" src={game.icon} alt="" width={36} height={36} />}
              {game.name}
            </>
          );

          return (
            <article className={`game-card${game.path ? ' game-card--linked' : ''}`} key={game.name}>
              <span className="game-tag">{game.category}</span>
              <h2 className={!game.path && game.icon ? 'game-title' : undefined}>
                {game.path ? (
                  <Link className="game-title-link" href={game.path}>{title}</Link>
                ) : title}
              </h2>
              <p>{game.description}</p>
              {game.workInProgress && <span className="game-status">Work in progress</span>}
              {game.path && <GamePolicyLinks path={game.path} />}
            </article>
          );
        })}
      </div>
    </main>
  );
}

function GamePolicyLinks({ path }: { path: string }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return (
    <nav className="game-policy-links" aria-label="Game policies">
      <a href={`${base}${path}terms/`}>Terms of Service</a>
      <a href={`${base}${path}privacy/`}>Privacy Policy</a>
    </nav>
  );
}

function LightCycleBattle() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const lobbyScreenshot = `${base}${lightCycleBattle.path}create-lobby.png`;

  return (
    <main id="main-content" className="page-wrap">
      <Link href="/library" className="game-back-link">Back to the game library</Link>
      <h1 className="page-title">{lightCycleBattle.name}</h1>
      <p className="page-lede">{lightCycleBattle.description}</p>
      <a className="button-primary game-preview-link" href="https://light-cycle-battle.nerdmetrics.tech/">SEE PREVIEW</a>

      <section className="doc-content" id="support" aria-labelledby="lobby-help-title">
        <h2 id="lobby-help-title">Host and join a game</h2>
        <p>
          Up to <strong>12 players</strong> can play in one lobby, including the host.
          Only the host needs to own the game. Everyone else joins for free.
        </p>
        <ol>
          <li>In your Zoom meeting, open Light Cycle Battle from <strong>Apps</strong>, choose a player limit, and select <strong>Create Lobby</strong>.</li>
          <li>Select <strong>Copy Lobby Link</strong> and paste the link into the Zoom meeting chat.</li>
          <li>Guests open the link in their browser, enter a display name, and select <strong>Join Lobby</strong>.</li>
          <li>When everyone has joined, the host selects <strong>Start Game</strong>.</li>
        </ol>
        <a href={lobbyScreenshot} aria-label="Open the full-size Create Lobby screenshot">
          <img
            className="lobby-screenshot"
            src={lobbyScreenshot}
            alt="Light Cycle Battle setup screen with controls for player name, player limit, game mode, and time limit above the Create Lobby button."
            width={700}
            height={593}
            loading="lazy"
          />
        </a>
      </section>

      <GamePolicyLinks path={lightCycleBattle.path} />
    </main>
  );
}

function Documentation() {
  return (
    <main id="main-content" className="page-wrap">
      <p className="eyebrow">Documentation</p>
      <h1 className="page-title">How to play.</h1>
      <article className="doc-content">
        <section>
          <p className="platform-label">For the Zoom desktop app</p>
          <h2>Getting started</h2>
          <ol>
            <li>Search for the game by name in the <a href={zoomMarketplaceUrl}>Zoom App Marketplace</a>.</li>
            <li>Open the listing and follow the prompts to add the game to Zoom.</li>
            <li>During your Zoom meeting, open <strong>Apps</strong>, go to <strong>My Apps</strong>, and select the game.</li>
          </ol>
        </section>
        <section>
          <h2>Playing on Zoom</h2>
          <ol>
            <li>Ask who wants to play.</li>
            <li>Share the game's join link in the Zoom meeting chat so players can open it and join.</li>
            <li>Start the game when everyone has joined.</li>
          </ol>
        </section>
        <section id="security-overview">
          <h2>Nerd Metrics security policy</h2>
          <p>
            This policy covers the Nerd Metrics website and the games we publish. This website
            uses HTTPS to encrypt the connection between your browser and the site.
          </p>
          <p>
            For details on how a particular game handles personal information or how to manage your
            data, find its terms and privacy policy in the{' '}
            <Link href="/library">game library</Link>.
          </p>
          <h3>Contact Nerd Metrics</h3>
          <p>
            For questions, feedback, support, or security reports, email{' '}
            <a href="mailto:trevor@nerdmetrics.tech">trevor@nerdmetrics.tech</a>.
          </p>
          <p>
            If you’re reporting a security issue, include the affected page or game, what happened,
            and when you noticed it. Leave out passwords, sign-in codes, and payment details.
          </p>
        </section>
      </article>
    </main>
  );
}

function LegalPage({ type }: { type: 'terms' | 'privacy' }) {
  const isTerms = type === 'terms';
  return (
    <main id="main-content" className="page-wrap">
      <p className="eyebrow">Nerdmetric Games</p>
      <h1 className="page-title">{isTerms ? 'Terms' : 'Privacy'}</h1>
      <p className="legal-note">
        Editable draft only. Replace this starter content with your actual business
        details and practices, and have it reviewed before publishing.
      </p>
      {isTerms ? (
        <article className="legal-content">
          <h2>Using the site and games</h2>
          <p>
            Add your terms for accessing this site and using or sharing your games.
            Include the legal business name, effective date, and a monitored contact.
          </p>
          <h2>Availability</h2>
          <p>Describe service availability and any third-party tools used to play.</p>
        </article>
      ) : (
        <article className="legal-content">
          <h2>Information and use</h2>
          <p>
            Describe what information you collect, why you use it, and how long you
            keep it. Only list services and practices you actually use.
          </p>
          <h2>Choices and contact</h2>
          <p>Add applicable privacy choices and a monitored contact address.</p>
        </article>
      )}
    </main>
  );
}

function NotFound() {
  return (
    <main id="main-content" className="page-wrap">
      <p className="eyebrow">Page not found</p>
      <h1 className="page-title">Let’s get you back.</h1>
      <Link href="/" className="button-primary">Home <ArrowRight aria-hidden="true" /></Link>
    </main>
  );
}

function Shell({ children, path }: { children: ReactNode; path: string }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header path={path} />
      {children}
      <Footer />
    </div>
  );
}

function Router() {
  const [path] = useLocation();
  return (
    <Shell path={path}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/library" component={Library} />
        <Route path={lightCycleBattle.path} component={LightCycleBattle} />
        <Route path="/documentation" component={Documentation} />
        <Route path="/about" component={About} />
        <Route path="/terms"><LegalPage type="terms" /></Route>
        <Route path="/privacy"><LegalPage type="privacy" /></Route>
        <Route component={NotFound} />
      </Switch>
    </Shell>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Router />
    </WouterRouter>
  );
}

export default App;
