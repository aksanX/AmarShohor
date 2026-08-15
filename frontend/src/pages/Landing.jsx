import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import './Landing.css';

/* ------------------------------------------------------------------
   PLACEHOLDER CONTENT
   Every number below is hardcoded from the design mockup. When the
   backend has real data, replace these constants with an API call
   (see api.js) - nothing else in this file needs to change.
   ------------------------------------------------------------------ */

const METRICS = [
  { value: '12,482', label: 'Issues Reported' },
  { value: '9,820', label: 'Resolved Actions' },
  { value: '1,450', label: 'In Active Review' },
  { value: '48 min', label: 'Avg. DNCC Response Time' },
];

const STEPS = [
  {
    n: '01',
    icon: 'eye',
    title: 'Spot the Issue',
    text: 'Identify potholes, waterlogging, or public garbage piles during your commute.',
  },
  {
    n: '02',
    icon: 'camera',
    title: 'Snap a Photo',
    text: 'Take a clear picture with your phone. Our system will extract automatic metadata.',
  },
  {
    n: '03',
    icon: 'pin',
    title: 'Pin on Map',
    text: 'Geolocate the problem instantly on AmarShohor. Tag the respective municipality.',
  },
  {
    n: '04',
    icon: 'trend',
    title: 'Track & Solve',
    text: 'Follow the live status of the resolution as city corporations dispatch work crews.',
  },
];

const CATEGORIES = [
  {
    name: 'Waterlogging',
    icon: 'drop',
    severity: 'High',
    reports: '3,412',
    art: 'art-water',
  },
  {
    name: 'Road Damage',
    icon: 'warn',
    severity: 'High',
    reports: '4,821',
    art: 'art-road',
  },
  {
    name: 'Waste Dumping',
    icon: 'trash',
    severity: 'Moderate',
    reports: '2,104',
    art: 'art-waste',
  },
  {
    name: 'Broken Streetlights',
    icon: 'bulb',
    severity: 'Moderate',
    reports: '1,154',
    art: 'art-light',
  },
];

const STORIES = [
  {
    quote:
      'Our local park had become a garbage dump for months. Within 4 days of pinning it on AmarShohor, DNCC dispatched trucks and completely cleaned the area.',
    name: 'Tareq Rahman',
    role: 'Resident',
    place: 'Mirpur-10',
    initials: 'TR',
  },
  {
    quote:
      'Every monsoon, the streetlights outside Sector 4 would collapse. Through persistent tracking and collective neighbor reports, we got the municipality to rebuild the drainage system.',
    name: 'Farhana Yasmin',
    role: 'School Teacher',
    place: 'Uttara',
    initials: 'FY',
  },
];

const PARTNERS = [
  { name: 'DNCC', sub: 'Dhaka North City Corp' },
  { name: 'DSCC', sub: 'Dhaka South City Corp' },
  { name: 'Chittagong CC', sub: 'CCC Governance' },
  { name: 'Sylhet CC', sub: 'SCC Administration' },
  { name: 'BRAC', sub: 'NGO Partner' },
];

const FOOTER_LINKS = [
  {
    heading: 'Platform',
    links: ['Live Map', 'How it Works', 'Category Heatmaps', 'Active Wards'],
  },
  {
    heading: 'Governance',
    links: [
      'DNCC Coordination',
      'DSCC Coordination',
      'Municipal Portals',
      'Resolution Audits',
    ],
  },
  {
    heading: 'Company',
    links: ['Our Mission', 'Success Stories', 'Civic Partners', 'Contact Support'],
  },
];

function Badge({ children }) {
  return (
    <span className="badge">
      <span className="badge-dot" />
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------
   SECTIONS
   ------------------------------------------------------------------ */

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/">
          <Logo />
        </Link>

        <nav className="site-nav">
          {/* "#" links are pages that don't exist yet. */}
          <a href="#">Live Map</a>
          <a href="#how-it-works">How it Works</a>
          <Link to="/feed">Active Reports</Link>
          <a href="#impact">Impact</a>
          <a href="#">Municipal Portal</a>
        </nav>

        <div className="header-actions">
          {/* Visual only - no i18n library wired up yet. */}
          <div className="lang-toggle" role="group" aria-label="Language">
            <button type="button" className="is-active">
              EN
            </button>
            <button type="button">বাং</button>
          </div>
          <Link to="/login" className="header-login">
            Log in
          </Link>
          <Link to="/signup" className="btn btn-primary btn-sm">
            File a Report
          </Link>
        </div>
      </div>
    </header>
  );
}

function HeroMap() {
  return (
    <div className="hero-map">
      <svg
        className="hero-map-art"
        viewBox="0 0 520 340"
        role="img"
        aria-label="Illustrative city map with reported issues"
      >
        <rect width="520" height="340" fill="#f6f4e8" />

        {/* City blocks */}
        <g fill="#e6e9d9">
          <rect x="24" y="26" width="86" height="60" rx="3" />
          <rect x="130" y="26" width="120" height="60" rx="3" />
          <rect x="272" y="26" width="90" height="60" rx="3" />
          <rect x="384" y="26" width="112" height="60" rx="3" />
          <rect x="24" y="108" width="86" height="86" rx="3" />
          <rect x="130" y="108" width="120" height="86" rx="3" />
          <rect x="272" y="108" width="90" height="86" rx="3" />
          <rect x="384" y="108" width="112" height="86" rx="3" />
          <rect x="24" y="216" width="86" height="98" rx="3" />
          <rect x="130" y="216" width="120" height="98" rx="3" />
          <rect x="272" y="216" width="90" height="98" rx="3" />
          <rect x="384" y="216" width="112" height="98" rx="3" />
        </g>

        {/* Parks */}
        <g fill="#c9dfae">
          <rect x="140" y="120" width="46" height="34" rx="3" />
          <rect x="292" y="232" width="52" height="40" rx="3" />
          <rect x="40" y="40" width="40" height="28" rx="3" />
        </g>

        {/* Water */}
        <path
          d="M384 250c40 6 70-10 112-4v68H384Z"
          fill="#bcd9e8"
          opacity="0.85"
        />

        {/* Roads */}
        <g stroke="#ffffff" strokeWidth="7">
          <path d="M0 96h520M0 202h520M118 0v340M258 0v340M370 0v340" />
        </g>
        <g stroke="#e8e4d2" strokeWidth="1.5">
          <path d="M0 60h520M0 150h520M0 268h520M70 0v340M200 0v340M316 0v340M440 0v340" />
        </g>
      </svg>

      <span className="map-pill map-pill-1">
        <Icon name="warn" className="pill-icon pill-icon-warn" />
        Road Damage - Mirpur
      </span>

      <span className="map-pill map-pill-2">
        <Icon name="drop" className="pill-icon pill-icon-water" />
        Waterlogging - Dhanmondi
      </span>

      <span className="map-pill map-pill-3">
        <Icon name="check" className="pill-icon pill-icon-ok" />
        <span>
          <strong>Resolved: Broken Lamp Post</strong>
          <small>Uttara Sector 4 • Verified by DNCC</small>
        </span>
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <Badge>Civic Improvement Platform</Badge>

          <h1>
            Report. Track.
            <br />
            Transform Your <span className="accent">City.</span>
          </h1>

          <p className="lede">
            Empelling Bangladeshi citizens to actively pin, track, and solve
            municipal issues. Directly connected with municipal corporations for
            rapid civic resolution.
          </p>

          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-primary">
              Report an Issue Now
              <Icon name="arrow" />
            </Link>
            <a href="#" className="btn btn-outline">
              Explore Live Map
            </a>
          </div>

          <div className="social-proof">
            <div className="avatars">
              <span className="avatar av-1">SA</span>
              <span className="avatar av-2">MR</span>
              <span className="avatar av-3">NK</span>
            </div>
            <p>
              Joined by <strong>14,200+ citizens</strong> across Dhaka,
              Chittagong &amp; Sylhet
            </p>
          </div>
        </div>

        <HeroMap />
      </div>
    </section>
  );
}

function Metrics() {
  return (
    <section className="metrics">
      <div className="container metrics-inner">
        <p className="metrics-label">Live City Metrics:</p>
        <div className="metrics-grid">
          {METRICS.map((m) => (
            <div key={m.label} className="metric">
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <div className="section-head">
          <Badge>Step-by-Step Resolution</Badge>
          <h2>How It Works</h2>
          <p>
            Four simple steps to bridging the gap between citizen concerns and
            local authority action.
          </p>
        </div>

        <div className="step-grid">
          {STEPS.map((s) => (
            <article key={s.n} className="step-card">
              <div className="step-top">
                <span className="step-icon">
                  <Icon name={s.icon} />
                </span>
                <span className="step-number">{s.n}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Problems() {
  return (
    <section className="section section-surface" id="categories">
      <div className="container">
        <div className="section-head section-head-left">
          <div>
            <Badge>Report Typologies</Badge>
            <h2>Common Urban Problems</h2>
            <p>
              Help identify the primary roadblocks in our daily urban ecosystem.
              Pick a category to view active resolution heatmaps in your local
              ward.
            </p>
          </div>
          <a href="#" className="btn btn-outline btn-sm">
            View All 12 Categories
          </a>
        </div>

        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <article key={c.name} className="category-card">
              {/* Placeholder artwork - swap for real photography when available. */}
              <div className={`category-art ${c.art}`} aria-hidden="true" />

              <div className="category-body">
                <div className="category-title">
                  <span className="category-name">
                    <Icon name={c.icon} />
                    {c.name}
                  </span>
                  <span
                    className={`pill pill-${c.severity.toLowerCase()}`}
                  >
                    {c.severity}
                  </span>
                </div>

                <div className="category-meta">
                  <span>
                    Active Reports: <strong>{c.reports}</strong>
                  </span>
                  <a href="#" className="map-link">
                    View Area Map
                    <Icon name="arrow" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section className="section" id="impact">
      <div className="container">
        <div className="section-head">
          <Badge>Local Success Stories</Badge>
          <h2>Transforming Bangladeshi Neighborhoods</h2>
          <p>
            Real stories of community empowering local authorities to clean,
            repair, and maintain urban living.
          </p>
        </div>

        <div className="story-grid">
          {STORIES.map((s) => (
            <figure key={s.name} className="story-card">
              <span className="story-avatar">{s.initials}</span>
              <div>
                <blockquote>“{s.quote}”</blockquote>
                <figcaption>
                  <strong>{s.name}</strong>
                  <span>
                    {s.role} • {s.place}
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="partners">
      <div className="container">
        <p className="partners-label">
          In direct coordination with municipal authorities
        </p>
        <div className="partner-grid">
          {PARTNERS.map((p) => (
            <div key={p.name} className="partner">
              <Icon name="check" className="partner-check" />
              <span>
                <strong>{p.name}</strong>
                <small>{p.sub}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const WARD_PROGRESS = [
  { icon: 'drop', label: 'Mirpur-10', value: 78 },
  { icon: 'warn', label: 'Dhanmondi', value: 54 },
  { icon: 'trash', label: 'Uttara', value: 88 },
  { icon: 'bulb', label: 'Gulshan', value: 40 },
];

function BrowserMock() {
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">amarshohor.gov.bd/dashboard</span>
      </div>

      <div className="browser-body">
        <div className="browser-head">
          <span className="browser-title">Ward Resolution Dashboard</span>
          <span className="badge">
            <span className="badge-dot" />
            Live
          </span>
        </div>

        <div className="browser-stats">
          <div className="browser-stat">
            <strong>12,482</strong>
            <span>Reported</span>
          </div>
          <div className="browser-stat">
            <strong>9,820</strong>
            <span>Resolved</span>
          </div>
          <div className="browser-stat">
            <strong>86%</strong>
            <span>Rate</span>
          </div>
        </div>

        <div className="browser-rows">
          {WARD_PROGRESS.map((w) => (
            <div key={w.label} className="browser-row">
              <Icon name={w.icon} />
              <span className="browser-ward">{w.label}</span>
              <span className="browser-track">
                <i style={{ width: `${w.value}%` }} />
              </span>
              <small>{w.value}%</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CallToAction() {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div className="cta-copy">
          <h2>
            Take Action. Keep Your
            <br />
            Ward Accountable.
          </h2>
          <p>
            File a report from any browser, track how your ward is performing,
            and explore municipal resolution data — AmarShohor runs entirely on
            the web, with nothing to install and completely free.
          </p>
          <div className="cta-buttons">
            <Link to="/signup" className="btn btn-white">
              Create a Free Account
            </Link>
            <Link to="/login" className="btn btn-ghost">
              Log In
            </Link>
          </div>
        </div>

        <BrowserMock />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo variant="light" />
          <p>
            An independent civic tech platform supporting municipal corporations
            across Bangladesh. Connecting citizens to rapid local resolutions.
          </p>
        </div>

        {FOOTER_LINKS.map((col) => (
          <div key={col.heading} className="footer-col">
            <h4>{col.heading}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container footer-bottom">
        <p>
          © 2026 AmarShohor (আমার শহর). All Rights Reserved. Built for urban
          accountability.
        </p>
        <div className="footer-bottom-right">
          <a href="#" className="footer-lang">
            বাংলা সংস্করণ / English Version
          </a>
          <span className="footer-social">
            <Icon name="globe" />
            <Icon name="globe" />
            <Icon name="globe" />
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="landing">
      <Header />
      <main>
        <Hero />
        <Metrics />
        <HowItWorks />
        <Problems />
        <Stories />
        <Partners />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
