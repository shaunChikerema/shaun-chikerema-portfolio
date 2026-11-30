'use client';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

// Facts come from the Paragon entry in Work.tsx plus the challenges from the previous version of this page. The live URL is the one in Work.tsx; the old page pointed at paragon-insurance-official.vercel.app.
const PROJECT = {
  title: 'Paragon Insurance Brokers',
  type: 'Client site',
  url: 'https://paragoninsurancebrokers.co.bw',
  summary:
    'Marketing site for a licensed NBFIRA broker, with a WhatsApp quote flow and an insurer comparison section.',
  stack: {
    Frontend: ['Next.js', 'Tailwind CSS'],
    Integration: ['WhatsApp deep link'],
    Hosting: ['Vercel'],
  } as Record<string, string[]>,
};

const SCREENS = [
  { n: 1, caption: 'Homepage hero' },
  { n: 2, caption: 'Get your quote in 1 hour' },
  { n: 3, caption: 'Compare leading insurers' },
  { n: 4, caption: 'Hollard Life and Bona Life' },
  { n: 5, caption: 'How it works: steps 1 and 2' },
  { n: 6, caption: 'Step 3 and call to action' },
  { n: 7, caption: 'About Paragon' },
  { n: 8, caption: 'We work for you' },
  { n: 9, caption: 'Contact us' },
  { n: 10, caption: 'Office location map' },
].map(s => ({ ...s, src: `/screenshots/paragon/mobile/paragon-${s.n}.png` }));

const FEATURES = [
  { title: 'WhatsApp quote flow', body: 'Visitors fill in a quote form and the details open as a pre-filled WhatsApp message to the broker.' },
  { title: 'Insurer comparison', body: 'A comparison section for Metropolitan Life, Botswana Life, Hollard and Bona Life, with each insurer’s logo.' },
  { title: 'Built for phones', body: 'Mobile-first layout with a collapsible menu, touch-friendly controls and a hero image carousel.' },
  { title: 'About and contact', body: 'An about section, contact details and an office location map.' },
];

const CHALLENGES = [
  { title: 'WhatsApp quote integration', body: 'The client wanted enquiries to land on their phone without a backend or email. The form fields are encoded into a formatted message and opened through a wa.me link, so there is no server to run.' },
  { title: 'Scroll animations without a library', body: 'To keep the bundle small, scroll animations use the browser’s Intersection Observer with CSS keyframes. Each element animates once, then the observer disconnects.' },
  { title: 'Hero carousel performance', body: 'Four large hero images had to load fast on mobile. Next.js image optimisation loads the first slide with priority and the rest lazily.' },
  { title: 'Working to a client brief', body: 'Built for a real paying client, with feedback rounds and design decisions made around their brand and audience.' },
];

const SECTIONS = [
  { heading: 'What it does', items: FEATURES },
  { heading: 'Technical challenges', items: CHALLENGES },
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

export default function ParagonProjectPage() {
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
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={PROJECT.url} target="_blank" rel="noopener noreferrer" className="cs-btn cs-btn--light">
              Visit live site <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </motion.div>
      </section>

      <section>
        <div className={`${WRAP} py-16 lg:py-20`}>
          <h2 className="cs-h cs-h2" style={{ marginBottom: 28 }}>The site on mobile</h2>
          <div className="cs-rail" tabIndex={0} role="region" aria-label="Paragon Insurance Brokers mobile screenshots">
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

      {SECTIONS.map((sec, i) => (
        <section key={sec.heading} style={i === 0 ? undefined : { borderTop: '2px solid #000' }}>
          <div className={`${WRAP} ${i === 0 ? 'pb-16 lg:pb-20' : 'py-16 lg:py-20'}`}>
            <h2 className="cs-h cs-h2" style={{ marginBottom: 28 }}>{sec.heading}</h2>
            <div>
              {sec.items.map(it => (
                <div key={it.title} className="cs-row">
                  <h3 className="cs-h cs-h3">{it.title}</h3>
                  <p className="cs-copy">{it.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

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
          <h2 className="cs-h cs-h2">Need a site like this?</h2>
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