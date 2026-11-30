'use client';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

// Facts come from the Keyat entry in Work.tsx plus the challenges from the previous
// version of this page. The old PWA, push-notification, GitHub Actions and REST API
// claims are removed because they aren't in Keyat's stack in Work.tsx. Add them back
// (here and in Work.tsx) only if they're real.
const PROJECT = {
  title: 'Keyat',
  type: 'Real estate platform',
  url: 'https://keyat.vercel.app',
  summary:
    'A property marketplace where buyers, sellers and agents each get their own dashboard, with filtered search and live listing updates.',
  stack: {
    Frontend: ['Next.js 15', 'TypeScript', 'Tailwind CSS'],
    'Backend and data': ['Supabase', 'PostgreSQL'],
    Auth: ['Supabase Auth'],
    Hosting: ['Vercel'],
  } as Record<string, string[]>,
};

const SCREENS = [
  { n: 1, caption: 'Homepage hero: find your dream home' },
  { n: 2, caption: 'Homepage hero: apartment slide' },
  { n: 3, caption: 'Sign in with Google or email' },
  { n: 4, caption: 'Add Property: step 1 of 3' },
  { n: 5, caption: 'Tenant dashboard: featured properties' },
  { n: 6, caption: 'Home feed: featured and latest listings' },
  { n: 7, caption: 'Landlord dashboard: 11 listings' },
  { n: 8, caption: 'Agent dashboard: 3 listings' },
  { n: 9, caption: 'Agent dashboard: listings and market' },
  { n: 10, caption: 'Search results: 18 properties found' },
].map(s => ({ ...s, src: `/screenshots/keyat/mobile/keyat-m-${s.n}.png` }));

const FEATURES = [
  { title: 'Role-based dashboards', body: 'Tenants, landlords and agents each sign in to a dashboard built for what they do: browsing, managing listings, or tracking the market.' },
  { title: 'Filtered search', body: 'Property search with location, price and type filters, backed by PostgreSQL full-text search and indexing.' },
  { title: 'Live listing updates', body: 'New and changed listings show up in the home feed and dashboards without a manual refresh.' },
  { title: 'Guided listing creation', body: 'Landlords and agents add a property through a three-step form.' },
];

const CHALLENGES = [
  { title: 'Data isolation between roles', body: 'Supabase Row Level Security policies keep landlords, agents and tenants from seeing each other’s data. Each user only reads what belongs to them.' },
  { title: 'Search performance', body: 'PostgreSQL full-text search with proper indexes, and queries tuned to stay fast when several filters are combined.' },
  { title: 'Mobile first', body: 'The interface is designed for phones first with Tailwind CSS, with optimised images and lazy loading for slower mobile networks.' },
];

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap');

  #cs {
    --sky: #75AADB;
    background: #fff; color: #000; min-height: 100vh;
    font-family: 'Archivo', var(--ff-body), system-ui, sans-serif;
  }
  #cs ::selection { background: #000; color: #fff; }
  #cs a:focus-visible, #cs .cs-rail:focus-visible { outline: 3px solid #000; outline-offset: 3px; border-radius: 4px; }

  #cs .cs-h { margin: 0; font-weight: 800; color: #000; font-variation-settings: 'wdth' 62; letter-spacing: -0.01em; line-height: 0.9; }
  #cs .cs-h1 { font-size: clamp(3.6rem, 14vw, 9rem); }
  #cs .cs-h2 { font-size: clamp(2rem, 5vw, 3.2rem); }
  #cs .cs-h3 { font-size: 1.6rem; line-height: 0.95; }
  #cs .cs-copy { margin: 0; font-size: 1.05rem; line-height: 1.6; font-weight: 500; max-width: 56ch; text-wrap: pretty; }
  #cs .cs-type { margin: 0; font-size: 1rem; font-weight: 700; }

  #cs .cs-bar { background: #fff; border-bottom: 2px solid #000; position: sticky; top: 0; z-index: 30; }
  #cs .cs-back, #cs .cs-live {
    display: inline-flex; align-items: center; gap: 8px; min-height: 48px;
    font-size: 0.95rem; font-weight: 700; color: #000; text-decoration: none;
  }
  #cs .cs-back:hover { text-decoration: underline; text-underline-offset: 5px; text-decoration-thickness: 2px; }
  #cs .cs-back svg { transition: transform .15s; }
  #cs .cs-back:hover svg { transform: translateX(-3px); }

  #cs .cs-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 52px; padding: 0 26px; border-radius: 4px; font-size: 1rem; font-weight: 700;
    text-decoration: none; border: 2px solid #000; background: #000; color: #fff; transition: background .15s, color .15s;
  }
  #cs .cs-btn:hover { background: #fff; color: #000; }
  #cs .cs-btn--light { background: #fff; color: #000; }
  #cs .cs-btn--light:hover { background: #000; color: #fff; }

  #cs .cs-hero { background: var(--sky); border-bottom: 2px solid #000; }
  #cs .cs-chip { padding: 4px 11px; border-radius: 4px; font-size: 0.78rem; font-weight: 700; line-height: 1.4; background: #fff; border: 1.5px solid #000; }

  #cs .cs-rail { display: flex; gap: 20px; overflow-x: auto; padding: 4px 4px 20px; scroll-snap-type: x proximity; }
  #cs .cs-shot { flex: 0 0 min(230px, 62vw); margin: 0; scroll-snap-align: start; }
  #cs .cs-phone { aspect-ratio: 9 / 16; border-radius: 28px; background: #000; padding: 11px 6px 6px; }
  #cs .cs-phone > div { width: 100%; height: 100%; border-radius: 22px; overflow: hidden; background: #111; }
  #cs .cs-phone img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top center; }
  #cs .cs-shot figcaption { margin-top: 10px; font-size: 0.85rem; font-weight: 600; line-height: 1.4; }

  #cs .cs-row { display: grid; grid-template-columns: 1fr; gap: 8px; padding: 24px 0; border-top: 2px solid #000; }
  #cs .cs-row:last-child { border-bottom: 2px solid #000; }
  @media (min-width: 1024px) { #cs .cs-row { grid-template-columns: 4fr 8fr; gap: 40px; } }

  #cs .cs-stack { border: 2px solid #000; border-radius: 4px; padding: 20px; }
  #cs .cs-stack h3 { margin: 0 0 10px; font-size: 0.95rem; font-weight: 700; }

  #cs .cs-cta { background: #000; color: #fff; border-top: 7px solid #fff; }
  #cs .cs-cta .cs-h { color: #fff; }

  @media (prefers-reduced-motion: reduce) {
    #cs .cs-back svg { transition: none; }
    #cs .cs-back:hover svg { transform: none; }
  }
`;

const WRAP = 'max-w-6xl mx-auto px-6 lg:px-10';

export default function KeyatProjectPage() {
  const reduced = useReducedMotion();
  const rise = {
    initial: { opacity: 0, y: reduced ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <div id="cs">
      <style>{CSS}</style>

      <header className="cs-bar">
        <div className={`${WRAP} flex items-center justify-between`}>
          <Link href="/#work" className="cs-back">
            <ArrowLeft size={16} aria-hidden /> Back to work
          </Link>
          <a href={PROJECT.url} target="_blank" rel="noopener noreferrer" className="cs-live">
            Visit live site <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </header>

      <section className="cs-hero">
        <motion.div {...rise} className={`${WRAP} py-16 lg:py-24`}>
          <p className="cs-type" style={{ marginBottom: 16 }}>{PROJECT.type}</p>
          <h1 className="cs-h cs-h1" style={{ marginBottom: 24 }}>{PROJECT.title}</h1>
          <p className="cs-copy" style={{ marginBottom: 28 }}>{PROJECT.summary}</p>
          <a href={PROJECT.url} target="_blank" rel="noopener noreferrer" className="cs-btn cs-btn--light">
            Visit live site <ArrowUpRight size={16} aria-hidden />
          </a>
        </motion.div>
      </section>

      <section>
        <div className={`${WRAP} py-16 lg:py-20`}>
          <h2 className="cs-h cs-h2" style={{ marginBottom: 28 }}>The app on mobile</h2>
          <div className="cs-rail" tabIndex={0} role="region" aria-label="Keyat mobile screenshots">
            {SCREENS.map(s => (
              <figure key={s.n} className="cs-shot">
                <div className="cs-phone">
                  <div><img src={s.src} alt={s.caption} loading="lazy" decoding="async" /></div>
                </div>
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className={`${WRAP} pb-16 lg:pb-20`}>
          <h2 className="cs-h cs-h2" style={{ marginBottom: 28 }}>What it does</h2>
          <div>
            {FEATURES.map(f => (
              <div key={f.title} className="cs-row">
                <h3 className="cs-h cs-h3">{f.title}</h3>
                <p className="cs-copy">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ borderTop: '2px solid #000' }}>
        <div className={`${WRAP} py-16 lg:py-20`}>
          <h2 className="cs-h cs-h2" style={{ marginBottom: 28 }}>Technical challenges</h2>
          <div>
            {CHALLENGES.map(c => (
              <div key={c.title} className="cs-row">
                <h3 className="cs-h cs-h3">{c.title}</h3>
                <p className="cs-copy">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--sky)', borderTop: '2px solid #000', borderBottom: '2px solid #000' }}>
        <div className={`${WRAP} py-16 lg:py-20`}>
          <h2 className="cs-h cs-h2" style={{ marginBottom: 28 }}>Stack</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(PROJECT.stack).map(([group, items]) => (
              <div key={group} className="cs-stack" style={{ background: '#fff' }}>
                <h3>{group}</h3>
                <ul className="list-none m-0 p-0 flex flex-wrap gap-2">
                  {items.map(t => <li key={t} className="cs-chip">{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-cta">
        <div className={`${WRAP} py-16 lg:py-20 flex flex-col gap-6`}>
          <h2 className="cs-h cs-h2">Try it, or build your own.</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={PROJECT.url} target="_blank" rel="noopener noreferrer" className="cs-btn cs-btn--light">
              Visit live site <ArrowUpRight size={16} aria-hidden />
            </a>
            <Link href="/#contact" className="cs-btn" style={{ borderColor: '#fff' }}>
              Start a project <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}