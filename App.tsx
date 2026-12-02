import { useState, type ReactNode } from 'react';
import { Link, Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { ArrowRight, Gamepad2, Menu, X } from 'lucide-react';

type Notice = { id: number; message: string };
let noticeTimer: ReturnType<typeof setTimeout> | undefined;

function useNotice() {
  const [notice, setNotice] = useState<Notice | null>(null);
  const showNotice = (message: string) => {
    if (noticeTimer) clearTimeout(noticeTimer);
    const id = Date.now();
    setNotice({ id, message });
    noticeTimer = setTimeout(() => {
      setNotice((current) => current?.id === id ? null : current);
    }, 4000);
  };
  return { notice, showNotice, dismiss: () => setNotice(null) };
}

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Nerdmetric Games home">
      <span className="brand-mark"><Gamepad2 aria-hidden="true" /></span>
      <span>Nerdmetric Games</span>
    </Link>
  );
}

function Header({ path }: { path: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: '/', label: 'Home' },
    { href: '/library', label: 'Library' },
    { href: '/documentation', label: 'Documentation' },
  ];

  return (
    <header className="topbar">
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
    </header>
  );
}

function Footer({ showNotice }: { showNotice: (message: string) => void }) {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Nerdmetric Games</span>
      <nav className="footer-links" aria-label="Footer">
        <button
          type="button"
          onClick={() => showNotice('The marketplace is coming soon.')}
        >
          Marketplace soon
        </button>
        <Link href="/terms">Terms</Link>
        <Link href="/privacy">Privacy</Link>
      </nav>
    </footer>
  );
}

function Toast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <div className="toast-message" role="status" aria-live="polite">
      <span>{message}</span>
      <button type="button" onClick={onDismiss} aria-label="Dismiss message"><X size={16} /></button>
    </div>
  );
}

function PromptPreview() {
  return (
    <div className="prompt-preview" aria-label="Example team game prompt">
      <div className="prompt-card">
        <span className="prompt-label">A team prompt</span>
        <p>What’s something you’ve learned from a teammate?</p>
        <div className="prompt-people" aria-hidden="true">
          <span>N</span><span>J</span><span>A</span>
        </div>
        <span className="prompt-caption">A small question. A better conversation.</span>
      </div>
    </div>
  );
}

function Home() {
  return (
    <main id="main-content">
      <section className="hero">
        <div className="hero-copy-wrap">
          <p className="eyebrow">Team building, made easier</p>
          <h1>Playing games with your work mates right from any meeting room has never been easier</h1>
          <p className="hero-slogan">Investing in relationships can pay huge returns.</p>
          <p className="hero-description">
            Nerdmetric Games makes short, welcoming games for teams playing on Zoom.
          </p>
          <Link href="/library" className="button-primary">
            Browse the games <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <PromptPreview />
      </section>

      <section className="why-section">
        <p className="eyebrow">Why play together?</p>
        <h2>Better conversations build stronger teams.</h2>
        <p>
          A shared story or a small win helps coworkers listen, connect, and learn
          something new about one another.
        </p>
      </section>
    </main>
  );
}

type Game = {
  name: string;
  category: string;
  duration?: string;
  group?: string;
  description: string;
  path?: string;
};

const lightCycleBattle = {
  name: 'Light Cycle Battle',
  category: 'Arcade',
  description: 'Race light cycles and outlast your opponents in a multiplayer arcade game for Zoom.',
  path: '/games/light-cycle-battle/',
};

const games: Game[] = [
  lightCycleBattle,
  {
    name: 'One Good Question',
    category: 'Conversation',
    duration: '5 min',
    group: '2–12 people',
    description: 'Answer a simple prompt and learn something new about each other.',
  },
  {
    name: 'Sketch Relay',
    category: 'Creative',
    duration: '12 min',
    group: '3–8 people',
    description: 'Build on quick doodles and see where the team takes an idea.',
  },
  {
    name: 'Common Ground',
    category: 'Teamwork',
    duration: '7 min',
    group: '4–12 people',
    description: 'Find the unexpected things your group has in common.',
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
      <p className="page-lede">Explore Zoom games and sample activities for your team.</p>
      <p className="sample-note">Conversation, creative, and teamwork cards are sample activities.</p>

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
        {visibleGames.map((game) => (
          <article className="game-card" key={game.name}>
            <span className="game-tag">{game.category}</span>
            <h2>
              {game.path ? (
                <Link className="game-title-link" href={game.path}>
                  <span className="game-icon"><Gamepad2 aria-hidden="true" /></span>
                  {game.name}
                </Link>
              ) : game.name}
            </h2>
            <p>{game.description}</p>
            {game.duration && game.group && (
              <span className="game-meta">{game.duration} <span aria-hidden="true">·</span> {game.group}</span>
            )}
            {game.path && <GamePolicyLinks path={game.path} />}
          </article>
        ))}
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
  return (
    <main id="main-content" className="page-wrap">
      <Link href="/library" className="game-back-link">Back to the game library</Link>
      <h1 className="page-title">{lightCycleBattle.name}</h1>
      <p className="page-lede">{lightCycleBattle.description}</p>
      <GamePolicyLinks path={lightCycleBattle.path} />
    </main>
  );
}

function Documentation() {
  return (
    <main id="main-content" className="page-wrap">
      <p className="eyebrow">Documentation</p>
      <h1 className="page-title">How to play.</h1>
      <p className="page-lede">A few simple steps to make space for a better team conversation.</p>

      <article className="doc-content">
        <section>
          <h2>Getting started</h2>
          <ol>
            <li>Choose a game that fits your time and team.</li>
            <li>Explain the prompt and let people know they can pass.</li>
            <li>Join in yourself, then give the conversation room to grow.</li>
          </ol>
        </section>
        <section>
          <p className="platform-label">Currently supported: Zoom</p>
          <h2>Playing on Zoom</h2>
          <p>
            Host the game on a Zoom call. Read the prompt aloud or share it on
            screen, then invite people to answer in the group conversation.
          </p>
          <p>Keep participation optional, and use breakout rooms for larger teams.</p>
        </section>
        <section id="security-overview">
          <h2>Light Cycle Battle security overview</h2>
          <ul>
            <li>
              <strong>Zoom sign-in.</strong> When you authorize the game, Zoom shares your account ID,
              name, and email so Nerd Metrics can identify your account and manage your access.
            </li>
            <li>
              <strong>Connections and gameplay.</strong> The website and game are served over HTTPS.
              Fly.io hosts the multiplayer game. People in your game room can see your display name and scores.
            </li>
            <li>
              <strong>Privacy and app removal.</strong> You can remove the game from Zoom Marketplace.
              To learn what data Nerd Metrics uses or how to request deletion, read the{' '}
              <a href={import.meta.env.BASE_URL + lightCycleBattle.path.slice(1) + 'privacy/'}>
                Light Cycle Battle privacy policy
              </a>.
            </li>
          </ul>
          <p>
            To report a security issue, describe what happened and where you saw it. Leave out passwords,
            authorization codes, and private meeting links. Email{' '}
            <a href="mailto:trevor@nerdmetrics.tech">trevor@nerdmetrics.tech</a>.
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

function Shell({
  children,
  path,
  showNotice,
}: {
  children: ReactNode;
  path: string;
  showNotice: (message: string) => void;
}) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header path={path} />
      {children}
      <Footer showNotice={showNotice} />
    </div>
  );
}

function Router() {
  const [path] = useLocation();
  const { notice, showNotice, dismiss } = useNotice();
  return (
    <>
      <Shell path={path} showNotice={showNotice}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/library" component={Library} />
          <Route path={lightCycleBattle.path} component={LightCycleBattle} />
          <Route path="/documentation" component={Documentation} />
          <Route path="/terms"><LegalPage type="terms" /></Route>
          <Route path="/privacy"><LegalPage type="privacy" /></Route>
          <Route component={NotFound} />
        </Switch>
      </Shell>
      {notice && <Toast message={notice.message} onDismiss={dismiss} />}
    </>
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
