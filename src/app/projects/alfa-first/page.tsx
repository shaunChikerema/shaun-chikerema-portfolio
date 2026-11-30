'use client';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

// Facts here come from the Alfa First entry in Work.tsx. Add challenges or
// results below only once they're true: nothing on this page is invented.
const PROJECT = {
  title: 'Alfa First Projects',
  type: 'Client site',
  url: 'https://alfa-first.vercel.app',
  summary:
    'Site for an independent NBFIRA-licensed insurance agency in Gaborone, with a WhatsApp quote modal and a breakdown of every service.',
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
};

const SCREENS = [
  { src: '/screenshots/alfa-first/mobile/alfa-first-1.png', caption: 'Hero: Your Insurance. Our Priority.' },
  { src: '/screenshots/alfa-first/mobile/alfa-first-2.png', caption: 'About: an independent agency working for you' },
  { src: '/screenshots/alfa-first/mobile/alfa-first-3.png', caption: 'Footer: full services and quick links' },
  { src: '/screenshots/alfa-first/mobile/alfa-first-4.png', caption: 'Services: life, funeral, motor and more' },
  { src: '/screenshots/alfa-first/mobile/alfa-first-5.png', caption: 'Contact: we’re here to help' },
];

const HIGHLIGHTS = [
  { title: 'WhatsApp quote modal', body: 'Visitors request a quote through WhatsApp without leaving the page.' },
  { title: 'Every service explained', body: 'Life, funeral, motor and more, each broken down on the Services section.' },
  { title: 'Licensed and local', body: 'Presents an independent NBFIRA-licensed agency based in Gaborone.' },
];

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap');

  #cs {
    --sky: #75AADB;
    background: #fff; color: #000; min-height: 100vh;
    font-family: 'Archivo', var(--ff-body), system-ui, sans-serif;
  }
  #cs ::selection { background: #000; color: #fff; }
  #cs a:focus-visible { outline: 3px solid #000; outline-offset: 3px; border-radius: 4px; }

  #cs .cs-h { margin: 0; font-weight: 800; color: #000; font-variation-settings: 'wdth' 62; letter-spacing: -0.01em; line-height: 0.9; }
  #cs .cs-h1 { font-size: clamp(3.2rem, 11vw, 8rem); }
  #cs .cs-h2 { font-size: clamp(2rem, 5vw, 3.2rem); }
  #cs .cs-h3 { font-size: 1.6rem; line-height: 0.95; }
  #cs .cs-copy { margin: 0; font-size: 1.05rem; line-height: 1.6; font-weight: 500; max-width: 52ch; text-wrap: pretty; }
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

  #cs .cs-cta { background: #000; color: #fff; border-top: 7px solid #fff; }
  #cs .cs-cta .cs-h { color: #fff; }

  @media (prefers-reduced-motion: reduce) {
    #cs .cs-back svg { transition: none; }
    #cs .cs-back:hover svg { transform: none; }
  }
`;

const WRAP = 'max-w-6xl mx-auto px-6 lg:px-10';

export default function AlfaFirstProjectPage() {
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
          <ul className="list-none m-0 p-0 flex flex-wrap gap-2 mb-8">
            {PROJECT.stack.map(t => <li key={t} className="cs-chip">{t}</li>)}
          </ul>
          <a href={PROJECT.url} target="_blank" rel="noopener noreferrer" className="cs-btn cs-btn--light">
            Visit live site <ArrowUpRight size={16} aria-hidden />
          </a>
        </motion.div>
      </section>

      <section>
        <div className={`${WRAP} py-16 lg:py-20`}>
          <h2 className="cs-h cs-h2" style={{ marginBottom: 28 }}>The site on mobile</h2>
          <div className="cs-rail" tabIndex={0} role="region" aria-label="Alfa First mobile screenshots">
            {SCREENS.map(s => (
              <figure key={s.src} className="cs-shot">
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
        <div className={`${WRAP} pb-16 lg:pb-24`}>
          <h2 className="cs-h cs-h2" style={{ marginBottom: 28 }}>What it does</h2>
          <div>
            {HIGHLIGHTS.map(h => (
              <div key={h.title} className="cs-row">
                <h3 className="cs-h cs-h3">{h.title}</h3>
                <p className="cs-copy">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-cta">
        <div className={`${WRAP} py-16 lg:py-20 flex flex-col gap-6`}>
          <h2 className="cs-h cs-h2">Need a site like this?</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/#contact" className="cs-btn cs-btn--light">
              Start a project <ArrowRight size={16} aria-hidden />
            </Link>
            <a href={PROJECT.url} target="_blank" rel="noopener noreferrer" className="cs-btn" style={{ borderColor: '#fff' }}>
              Visit live site <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}