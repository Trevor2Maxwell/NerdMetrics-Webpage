import { useEffect, useState, type ReactNode } from 'react';
import { Link, Route, Switch, useLocation, useSearch, Router as WouterRouter } from 'wouter';
import { ArrowRight, Menu, X } from 'lucide-react';
import SupportForm from './SupportForm';

const brandName = 'Nerd Metrics Games';
const brandLogo = `${import.meta.env.BASE_URL}nerd-metrics-games-logo.png`;
const supportUrl = `${import.meta.env.BASE_URL}documentation#support`;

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
      <nav aria-label="Footer">
        <a href={supportUrl}>Contact Support</a>
        <a href={`${import.meta.env.BASE_URL}guides/zoom-team-building-games/`}>Team-building guide</a>
      </nav>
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
        src={`${import.meta.env.BASE_URL}nerd-metrics-games-about-mark.png`}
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
const zoomInstalledAppsUrl = 'https://marketplace.zoom.us/user/installed';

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
        {visibleGames.map((game) => (
          <article className={`game-card${game.path ? ' game-card--linked' : ''}`} key={game.name}>
            <span className="game-tag">{game.category}</span>
            <h2>
              {game.path ? (
                <Link className="game-title-link" href={game.path}>
                  {game.icon && <img className="game-icon" src={game.icon} alt="" width={36} height={36} />}
                  {game.name}
                </Link>
              ) : game.name}
            </h2>
            <p>{game.description}</p>
            {game.workInProgress && <span className="game-status">Work in progress</span>}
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
      <p className="doc-content">Need a hand setting up? <a href={supportUrl}>Contact Support</a>.</p>
    </main>
  );
}

type GuideRecordingProps = {
  id: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  note?: string;
};

function GuideRecording({ id, title, src, alt, width, height, note }: GuideRecordingProps) {
  const [playing, setPlaying] = useState(false);
  const action = playing ? 'Stop GIF' : 'Play GIF';

  return (
    <figure className="doc-walkthrough" aria-labelledby={`${id}-caption`}>
      <figcaption id={`${id}-caption`}>{title}</figcaption>
      {note && <p>{note}</p>}
      <button
        type="button"
        className="button-primary"
        aria-label={`${action}: ${title}`}
        aria-expanded={playing}
        aria-controls={id}
        onClick={() => setPlaying(isPlaying => !isPlaying)}
      >
        {action}
      </button>
      <div id={id} hidden={!playing}>
        {playing && (
          <img src={src} alt={alt} className="lobby-screenshot" width={width} height={height} />
        )}
      </div>
    </figure>
  );
}

function LightCycleBattleGuide() {
  const gamePath = `${import.meta.env.BASE_URL}games/light-cycle-battle/`;

  return (
    <>
      <h1 className="page-title">Light Cycle Battle</h1>
      <h2 className="doc-guide-subtitle">User Guide</h2>
      <p className="page-lede">Follow the steps below to add the game to your Zoom account, host a game, and help others join.</p>
      <nav className="doc-jump-links" aria-label="On this page">
        <a href="#install">Install and authorize</a>
        <a href="#launch">Launch and play</a>
        <a href="#troubleshooting">Troubleshooting</a>
        <a href="#faq">FAQ</a>
        <a href="#uninstall">Uninstall and deauthorize</a>
        <a href="#support">Contact Support</a>
      </nav>
      <article className="doc-content game-documentation">
        <section id="install" aria-labelledby="install-title">
          <h2 id="install-title">1. Install and authorize</h2>
          <p>
             Your organization may require admin approval.
          </p>
          <p>
            We built Light Cycle Battle to make team bonding easy, fun, and accessible.
            {' '}<strong>Only the host makes a one-time purchase for lifetime access. Invited players join for free.</strong>
            {' '}Our goal is to keep hosting below the cost of going out for breakfast.
          </p>
          <p className="doc-note marketplace-notice">
            Light Cycle Battle is under Marketplace review. Until it’s publicly available, the
            listing may only appear for Zoom accounts with access to the app.
          </p>
          <ol>
            <li>Open the <a href={zoomMarketplaceUrl}>Zoom App Marketplace</a> and sign in with your Zoom account.</li>
            <li>Search for <strong>Light Cycle Battle</strong> and open the listing.</li>
            <li>Select <strong>Add</strong> or <strong>Install</strong>. If Zoom asks for admin approval, select <strong>Request</strong> and wait for approval before continuing.</li>
            <li>Review the permissions on Zoom’s authorization screen, then select <strong>Allow</strong> if you agree. Follow the prompts to return to Zoom Workplace.</li>
            <li>In Zoom Workplace, go to <strong>Marketplace → My Library</strong> and check that <strong>Light Cycle Battle</strong> appears.</li>
            <li>Within a meeting, you can now find it under <strong>Apps → My Apps</strong>.</li>
          </ol>
          <GuideRecording
            id="marketplace-walkthrough"
            title="Find and open the Marketplace listing"
            src={`${gamePath}find-marketplace-listing.gif`}
            alt="In the Zoom App Marketplace, search for Light Cycle Battle and select the result by Nerd Metrics to open the listing."
            width={1440}
            height={767}
            note="This recording shows how to find and open the listing using a Zoom account with pre-release access."
          />
          <GuideRecording
            id="installation-check-walkthrough"
            title="Check that Light Cycle Battle is installed"
            src={`${gamePath}check-installation.gif`}
            alt="In Zoom Workplace, open Marketplace, choose My Library, and check that Light Cycle Battle is listed."
            width={900}
            height={938}
          />
          <p>Are you getting stuck? See <a href="#troubleshooting">Troubleshooting</a>.</p>
        </section>
        <section id="launch" aria-labelledby="launch-title">
          <h2 id="launch-title">2. Launch and play</h2>
          <div id="hosting-access" className="doc-note hosting-note">
            <p>
              <strong>A one-time purchase unlocks hosting.</strong> If you haven’t purchased access,
              launch the game and select <strong>Get Hosting Access</strong> to open Stripe Checkout in your browser.
            </p>
            <p>
              If your browser doesn’t open, select <strong>Open Checkout</strong>. After checkout,
              return to your Zoom meeting and select <strong>Check Hosting Access</strong>.
            </p>
          </div>
          <h3>Hosting a game from a Zoom meeting</h3>
          <ol>
            <li>Start or join a meeting in Zoom Workplace on desktop.</li>
            <li>In the meeting toolbar, open <strong>Apps</strong>. If the toolbar is crowded, look under <strong>More</strong> (the three dots).</li>
            <li>Open <strong>My Apps</strong> and select <strong>Light Cycle Battle</strong>.</li>
            <li>The game opens in the meeting side panel. If it asks you to sign in, complete the Zoom prompt.</li>
            <li>With hosting access, enter a display name, set a player limit from 2 to 12 including yourself, then choose <strong>Time</strong> or <strong>Lives</strong> and set the time limit or number of lives.</li>
            <li>Select <strong>Create Lobby</strong>.</li>
            <li>Select <strong>Copy Lobby Link</strong> and paste the link into meeting chat.</li>
            <li>Wait for at least one other player to join and ask them to select <strong>Ready</strong>. When your group is ready, select <strong>Start Game</strong>. A separate play window will open. Keep the meeting side panel open while hosting.</li>
          </ol>
          <GuideRecording
            id="launch-walkthrough"
            title="Open the game in Zoom and create a lobby"
            src={`${gamePath}launch-and-create-lobby.gif`}
            alt="Start a Zoom meeting, select More then Apps, open Light Cycle Battle, enter your settings, and select Create Lobby. The lobby displays Copy Lobby Link and Start Game."
            width={900}
            height={938}
            note="This recording shows how to open the game and create a lobby. The host starts the round after at least one guest joins."
          />
          <img
            className="lobby-screenshot"
            src={`${gamePath}create-lobby.png`}
            alt="The Light Cycle Battle side panel with player settings and the Create Lobby button."
            width={700}
            height={593}
            loading="lazy"
          />
          <h3>Join as a guest</h3>
          <ol>
            <li>Open the host’s lobby link from meeting chat in a desktop browser.</li>
            <li>Enter a display name, select <strong>Join Lobby</strong>, then select <strong>Ready</strong>.</li>
            <li>Once the game starts, click the game window if needed so it receives input from your keyboard.</li>
          </ol>
          <h3>Controls and game modes</h3>
          <ul>
            <li>Steer with <kbd>W</kbd>, <kbd>A</kbd>, <kbd>S</kbd>, and <kbd>D</kbd>. Avoid other players’ light trails and your own.</li>
            <li>Press <kbd>Space</kbd> for a short speed boost. Hold <kbd>E</kbd> and release it to throw your disc.</li>
            <li>In <strong>Time</strong>, aim for the fewest crashes before the timer runs out. In <strong>Lives</strong>, aim to be the last player with a life remaining.</li>
            <li>Use the sound toggle and volume slider in the lobby to adjust audio.</li>
          </ul>
        </section>
        <section id="troubleshooting" aria-labelledby="troubleshooting-title">
          <h2 id="troubleshooting-title">Troubleshooting</h2>
          <h3>If you can’t create a game session</h3>
          <ol>
            <li><strong>Check your internet connection.</strong> Run a speed test on the computer you’re hosting from. Aim for a stable connection of at least 15 Mbps for hosting while on Zoom. If your connection is dropping, move closer to your router or try a wired connection.</li>
            <li><strong>Launch from inside your meeting.</strong> Start or join a meeting in the Zoom Workplace desktop app. Open <strong>Apps → My Apps → Light Cycle Battle</strong>. If you don’t see <strong>Apps</strong>, check <strong>More</strong> in the meeting toolbar.</li>
            <li><strong>Check hosting access.</strong> Use the same Zoom account you used to purchase access. If you just paid, return to the game and select <strong>Check Hosting Access</strong>. If access still doesn’t appear, <a href="#support">contact support</a> with your receipt number.</li>
          </ol>
          <h3>If guests can’t join or the play window won’t open</h3>
          <ul>
            <li>Try creating a new lobby and selecting <strong>Copy Lobby Link</strong> again.</li>
            <li>Check that the lobby has room. If the round has already started, join the next lobby.</li>
            <li>If the host’s play window didn’t open, select <strong>Open Play Window</strong> in the lobby.</li>
          </ul>
          <p><a href="#support">Contact Support</a> with the step you were on and any error message.</p>
        </section>
        <section id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Frequently asked questions</h2>
          <h3>Why won’t Zoom open the app?</h3>
          <p>Fully quit and reopen Zoom Workplace, then try again. To apply any pending updates, open your profile picture menu and select <strong>Check for Updates</strong>. If that option is missing on a work computer, ask your IT team.</p>
          <h3>How do I know when to start the game?</h3>
          <p><strong>Start Game</strong> becomes available once at least one other player joins your lobby. Ask that player to select <strong>Ready</strong> on their screen.</p>
          <h3>Why do I see Request or why is the game missing from My Apps?</h3>
          <p><strong>Request</strong> means your Zoom admin needs to approve the app. If you already added the game, check <strong>Marketplace → My Library</strong> and make sure you’re signed in to the same Zoom account you used to authorize it.</p>
          <h3>Can I buy hosting access before installing?</h3>
          <p>Install and authorize the game first so we can link your purchase to the correct Zoom account. Open the game in a Zoom meeting, then select <a href="#hosting-access">Get Hosting Access</a> to see your price at checkout.</p>
        </section>
        <section id="uninstall" aria-labelledby="uninstall-title">
          <h2 id="uninstall-title">3. Uninstall and deauthorize</h2>
          <p>If you joined as a guest, close the browser tab to leave. If you installed the game, open your installed apps in Zoom.</p>
          <a className="button-primary doc-action" href={zoomInstalledAppsUrl}>Manage installed apps in Zoom</a>
          <ol>
            <li>Open the link above and sign in with the Zoom account that installed the game.</li>
            <li>Open <strong>My Library</strong> if Zoom hasn’t already opened your installed apps.</li>
            <li>Find <strong>Light Cycle Battle</strong>. In the <strong>Actions</strong> column, open the <strong>More</strong> menu and select <strong>Remove</strong>. Some layouts show <strong>Remove</strong> directly.</li>
            <li>Choose a reason if you’d like, then select <strong>Remove</strong> again to confirm.</li>
          </ol>
          <p>
            Confirming <strong>Remove</strong> deauthorizes Light Cycle Battle. Zoom removes the app
            from your library and revokes its authorization for that Zoom account. To host again,
            add the app and authorize it again. If your Zoom admin added
            the app for you and you can’t remove it, ask your admin to remove it.
          </p>
          <p>
            For information about records Nerd Metrics may retain, see the{' '}
            <a href={`${gamePath}privacy/`}>Light Cycle Battle Privacy Policy</a>.
            To request deletion of information held by Nerd Metrics, <a href="#support">contact support</a>
            {' '}and select <strong>Privacy or data request</strong>.
          </p>
          <p>
            <a href="https://support.zoom.com/hc/en/article?id=zm_kb&amp;sysparm_article=KB0062865">Zoom’s guide to adding and removing apps</a>
          </p>
        </section>
      </article>
    </>
  );
}

function Documentation() {
  const drawingGuideSelected = new URLSearchParams(useSearch()).get('game') === 'drawing-telephone';

  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    if (sectionId) document.getElementById(sectionId)?.scrollIntoView();
  }, []);

  return (
    <main id="main-content" className="page-wrap documentation-page">
      <p className="eyebrow">Documentation</p>
      <div className="doc-folder">
        <nav className="doc-game-tabs" aria-label="Game documentation">
          <Link href="/documentation" aria-current={drawingGuideSelected ? undefined : 'page'}>
            Light Cycle Battle
          </Link>
          <Link
            href="/documentation?game=drawing-telephone"
            aria-current={drawingGuideSelected ? 'page' : undefined}
          >
            Drawing Telephone
          </Link>
        </nav>
        <div className="doc-folder-content">
          {drawingGuideSelected ? (
            <>
              <h1 className="page-title">Drawing Telephone user guide</h1>
              <p className="page-lede">Under construction.</p>
            </>
          ) : (
            <LightCycleBattleGuide />
          )}
        </div>
      </div>
      <div className="doc-content game-documentation doc-folder-content doc-security">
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
            <a href="#support">Contact Support</a> with questions, feedback, requests for help, or security reports.
          </p>
          <p>
            If you’re reporting a security issue, include the affected page or game, what happened,
            and when you noticed it. Leave out passwords, sign-in codes, and payment details.
          </p>
        </section>
      </div>
      <SupportForm />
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
  const documentationPage = /^\/documentation\/?$/.test(path);

  return (
    <div className={documentationPage ? 'site-shell site-shell--documentation' : 'site-shell'}>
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
