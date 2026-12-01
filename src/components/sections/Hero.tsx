'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type React from 'react';
import { Github, Linkedin, Mail, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { scrollToId } from '@/lib/scroll';

const SOCIALS = [
  { href: 'https://github.com/shaunChikerema',      icon: Github,   label: 'GitHub' },
  { href: 'https://linkedin.com/in/shaunchikerema', icon: Linkedin, label: 'LinkedIn' },
  // Goes to the contact section: a mailto: click does nothing on a computer with no mail app.
  { href: '#contact',                               icon: Mail,     label: 'Email me' },
];

// Real, live work. Keep in sync with Work.tsx.
const LIVE = [
  { name: 'Keyat',        kind: 'Marketplace',    href: 'https://keyat.vercel.app' },
  { name: 'PolicyBridge', kind: 'Insurance SaaS', href: 'https://policybridge.vercel.app' },
  { name: 'Paragon',      kind: 'Broker website', href: 'https://paragoninsurancebrokers.co.bw' },
  { name: 'Ragify',       kind: 'AI search',      href: 'https://askragify.vercel.app' },
];
const projectOf = (name: string) => LIVE.find((p) => p.name === name)!;

// Everything on Work.tsx: five live sites plus the Android app. LIVE above is only the four shown in the band.
const SHIPPED = 6;

// Shown under the proof line so recruiters can scan the stack. Edit to match what you want to be hired for.
const STACK = ['Next.js', 'TypeScript', 'PostgreSQL', 'Python and RAG', 'React Native'];

// Put the resume PDF at public/shaun-chikerema-resume.pdf.
const RESUME_HREF = '/shaun-chikerema-resume.pdf';

// cropTop trims the top of a screenshot with a browser URL bar baked in, as a % of the screenshot's width.
// Keyat's PNG is now cropped at the source, so it is 0 here and the Work section and lightbox match.
// Only raise it if a new screenshot still has a bar; the cleaner fix is to crop the PNG itself.
const SHOTS = [
  { id: 'keyat',        project: 'Keyat',        src: '/screenshots/keyat/mobile/keyat-m-1.png',               cropTop: 0,  slot: 'a' },
  { id: 'policybridge', project: 'PolicyBridge', src: '/screenshots/policybridge/mobile/policybridge-m-1.png', cropTop: 0,  slot: 'b' },
] as const;

const CONTAINER = 'w-full max-w-6xl mx-auto px-6 lg:px-10';
const EASE = [0.16, 1, 0.3, 1] as const;

// Palette comes from the Botswana flag: light blue field, black band, white edges.
// Optional: move Archivo into next/font in layout.tsx and delete the @import below.
const HERO_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap');

  #home {
    --sky: #75AADB; --live: #3ECF8E;
    --h-font: 'Archivo', var(--ff-body), system-ui, sans-serif;
    background: var(--sky); color: #000; font-family: var(--h-font);
  }
  #home ::selection { background: #000; color: #fff; }

  /* Background. Flat sky blue with light grain on top, under the content. */
  #home::after {
    content: ''; position: absolute; inset: 0; z-index: 0; pointer-events: none;
    opacity: 0.10; mix-blend-mode: multiply;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  }
  #home > * { position: relative; z-index: 1; }
  #home > .h-band { z-index: 2; }
  #home a:focus-visible { outline: 3px solid #000; outline-offset: 3px; border-radius: 6px; }

  /* Name-first headline. Desktop size is capped by viewport height too,
     so the live-sites band stays on screen on a laptop. */
  #home .h-name {
    margin: 0; font-weight: 800; color: #000;
    font-variation-settings: 'wdth' 62; letter-spacing: -0.01em; line-height: 0.84;
    font-size: clamp(3.4rem, 18vw, 8.5rem);
  }
  @media (min-width: 1024px) { #home .h-name { font-size: clamp(4rem, min(9.5vw, 12vh), 9rem); } }

  /* The flag in miniature: white, black, white. Repeats the band at the foot of the hero. */
  #home .h-flag {
    height: 16px; width: 100%; max-width: 30rem; margin: 0 0 16px; transform-origin: left center;
    background: linear-gradient(#fff 0 4px, #000 4px 12px, #fff 12px 16px);
  }

  /* Status dot is a darker green than --live so it holds contrast on sky blue. */
  #home .h-dot { position: relative; width: 9px; height: 9px; border-radius: 50%; background: #0b6b43; flex-shrink: 0; }
  #home .h-dot::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #0b6b43; animation: h-pulse 2.4s ease-out infinite; }
  @keyframes h-pulse { 0% { transform: scale(1); opacity: .5; } 70%, 100% { transform: scale(2.8); opacity: 0; } }

  #home .h-icon {
    display: flex; align-items: center; justify-content: center; width: 44px; height: 44px;
    border-radius: 999px; border: 2px solid #000; color: #000; transition: background .15s, color .15s;
  }
  #home .h-icon:hover { background: #000; color: #fff; }
  #home .h-icon:active { transform: scale(0.94); }

  #home .h-role { margin: 0 0 10px; font-size: 1.1rem; font-weight: 700; }
  #home .h-bio { margin: 0; max-width: 42ch; font-size: clamp(1.1rem, 1.6vw, 1.3rem); line-height: 1.45; font-weight: 500; text-wrap: pretty; }
  #home .h-proof { margin: 14px 0 0; font-size: 0.95rem; font-weight: 600; }
  #home .h-stack { margin: 10px 0 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px; }
  #home .h-stack li {
    padding: 3px 10px; border: 2px solid #000; border-radius: 4px;
    font-size: 0.82rem; font-weight: 700; line-height: 1.4;
  }

  #home .h-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 52px; padding: 0 26px; border-radius: 4px; font-size: 1rem; font-weight: 700;
    text-decoration: none; border: 2px solid #000; transition: background .15s, color .15s, transform .1s;
  }
  #home .h-btn:active { transform: translateY(1px); }
  #home .h-btn--solid { background: #000; color: #fff; }
  #home .h-btn--solid:hover { background: #fff; color: #000; }
  #home .h-btn--solid svg { transition: transform .15s; }
  #home .h-btn--solid:hover svg { transform: translateX(3px); }
  #home .h-btn--ghost { background: transparent; color: #000; }
  #home .h-btn--ghost:hover { background: rgba(0,0,0,0.12); }

  /* The flag's black band doubles as the live-sites strip. */
  #home .h-band { border-top: 7px solid #fff; border-bottom: 7px solid #fff; background: #000; color: #fff; }
  #home .h-band a {
    display: inline-flex; align-items: center; gap: 6px; min-height: 48px;
    color: #fff; font-size: 1.1rem; font-weight: 700; text-decoration: none; transition: color .15s;
  }
  #home .h-band a .h-name-u {
    text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 5px;
    text-decoration-thickness: 2px; transition: text-decoration-color .15s;
  }
  #home .h-band a:hover { color: var(--sky); }
  #home .h-band a:hover .h-name-u { text-decoration-color: var(--sky); }
  #home .h-band a:focus-visible { outline-color: #fff; }
  #home .h-band svg { transition: transform .15s; align-self: center; }
  #home .h-band a:hover svg { transform: translate(2px,-2px); }
  #home .h-arrow { flex-shrink: 0; }
  @media (max-width: 639px) {
    #home .h-band ul { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; width: 100%; }
    #home .h-band a { display: grid; grid-template-columns: 1fr auto; column-gap: 6px; align-items: center; padding: 6px 0; min-height: 56px; }
    #home .h-band a .h-name-u { grid-column: 1; }
    #home .h-band a .h-kind { grid-column: 1; grid-row: 2; margin-top: -2px; }
    #home .h-band a .h-arrow { grid-column: 2; grid-row: 1 / span 2; }
    #home .h-band .h-live { width: 100%; }
  }
  #home .h-kind { font-size: 0.85rem; font-weight: 500; color: rgba(255,255,255,0.65); }

  /* Phone stage: right column on desktop, under the copy on mobile.
     --w lives on the stage so its min-height can follow the phone size: the tallest visible phone
     (the less-cropped one, 76% / 90% visible) plus room for its tag, so it never rides over the copy.
     Phones sit on the stage floor and are pushed down with --dy so the band crops them. */
  #home .h-stage {
    --w: clamp(124px, 38vw, 200px);
    position: relative;
    min-height: calc(var(--w) * 16 / 9 * 0.76 + 28px);
  }
  @media (min-width: 1024px) {
    #home .h-stage { --w: clamp(160px, 16.5vw, 270px); min-height: calc(var(--w) * 16 / 9 * 0.9 + 28px); align-self: stretch; }
  }
  #home .h-shot {
    position: absolute; bottom: 0; display: block;
    width: var(--w); transform: translateY(var(--dy));
    transition: translate .2s ease;
  }
  #home .h-shot--a { left: 4%;  --dy: 24%; }
  #home .h-shot--b { right: 4%; --dy: 40%; }
  @media (min-width: 1024px) {
    #home .h-shot--a { left: 0;  --dy: 10%; }
    #home .h-shot--b { right: 0; --dy: 30%; }
  }
  #home .h-shot:hover, #home .h-shot:focus-visible { translate: 0 -10px; }
  #home .h-shot:only-child { left: 50%; right: auto; margin-left: calc(var(--w) / -2); }

  #home .h-tag {
    position: absolute; top: -13px; left: 10px; z-index: 1;
    padding: 3px 10px; border-radius: 4px; background: #000; color: #fff; border: 2px solid #fff;
    font-size: 0.78rem; font-weight: 700; line-height: 1.4; white-space: nowrap;
  }

  #home .h-tag-kind { display: none; font-weight: 500; color: rgba(255,255,255,0.75); }
  @media (min-width: 640px) { #home .h-tag-kind { display: inline; } }
  #home .h-shot--b .h-tag { left: auto; right: 10px; }

  @media (prefers-reduced-motion: reduce) {
    #home .h-btn svg, #home .h-band svg, #home .h-shot, #home .h-btn, #home .h-icon { transition: none; }
    #home .h-dot::after { animation: none; display: none; }
    #home .h-shot:hover, #home .h-shot:focus-visible { translate: none; }
  }
`;

function smoothTo(id: string) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    scrollToId(id);
  };
}

function Phone({ id, src, onFail, cropTop = 0, priority = false }: {
  id: string; src: string; onFail: (id: string) => void; cropTop?: number; priority?: boolean;
}) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) onFail(id);
  }, [id, onFail]);

  return (
    <div style={{ width: '100%', aspectRatio: '9 / 16', borderRadius: 30, background: '#000', padding: 8, boxShadow: '0 0 0 2px #fff' }}>
      <div style={{ width: '100%', height: '100%', borderRadius: 22, overflow: 'hidden', background: '#111' }}>
        {/* Width-first sizing: the full screenshot width always shows, only the bottom is cropped.
            margin-top % resolves against the container width, so the trim scales with the phone. */}
        <img
          ref={ref} src={src} alt="" decoding="async" onError={() => onFail(id)}
          loading={priority ? 'eager' : 'lazy'}
          {...(priority ? { fetchPriority: 'high' as const } : {})}
          style={{
            display: 'block', width: '100%', height: 'auto', minHeight: '100%',
            objectFit: 'cover', objectPosition: 'top center',
            marginTop: `-${cropTop}%`,
          }}
        />
      </div>
    </div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  // Per-image failure: one missing screenshot no longer hides the other.
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const markFailed = useCallback((id: string) => setFailed((f) => (f[id] ? f : { ...f, [id]: true })), []);
  const shots = SHOTS.filter((s) => !failed[s.id]);

  const rise = (delay: number) => ({
    initial: { y: reduced ? 0 : '100%' }, animate: { y: 0 },
    transition: { duration: reduced ? 0 : 0.8, delay: reduced ? 0 : delay, ease: EASE },
  });
  const fade = {
    initial: { opacity: reduced ? 1 : 0 }, animate: { opacity: 1 },
    transition: { duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.55 },
  };

  return (
    <section id="home" className="relative min-h-[100svh] flex flex-col overflow-hidden" itemScope itemType="https://schema.org/Person">
      <style>{HERO_CSS}</style>

      {/* Top bar. Padding clears the fixed Header: set --header-h there, 68px is the fallback. */}
      <div className={`${CONTAINER} flex items-center justify-between`} style={{ paddingTop: 'calc(var(--header-h, 68px) + 6px)' }}>
        <div className="flex items-center gap-2.5" style={{ fontSize: '0.95rem', fontWeight: 600 }}>
          <span aria-hidden className="h-dot" />
          <span>
            <span className="sm:hidden">Open to work</span>
            <span className="hidden sm:inline">Open to full-time and freelance</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          {SOCIALS.map(({ href, icon: Icon, label }) => {
            const external = href.startsWith('http');
            return (
              <a
                key={href} href={href} aria-label={label} className="h-icon"
                target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}
                onClick={external ? undefined : smoothTo(href.replace('#', ''))}
                itemProp={external ? 'sameAs' : undefined}
              >
                <Icon size={17} />
              </a>
            );
          })}
        </div>
      </div>

      {/* Main. No bottom padding: the phone stage runs straight into the band. */}
      <div className={`flex-1 ${CONTAINER} pt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-8 lg:gap-10`}>
        <div className="flex flex-col justify-end pb-2 lg:pb-6">
          <h1 style={{ margin: '0 0 16px' }} itemProp="name">
            {['Shaun', 'Chikerema'].map((word, i) => (
              <span key={word} style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em' }}>
                <motion.span className="h-name" style={{ display: 'block' }} {...rise(0.1 + i * 0.1)}>{word}</motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            aria-hidden className="h-flag"
            initial={{ scaleX: reduced ? 1 : 0 }} animate={{ scaleX: 1 }}
            transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.45, ease: EASE }}
          />

          <motion.div {...fade}>
            <p className="h-role">
              <span itemProp="jobTitle">Full-stack software engineer</span> based in Gaborone, open to remote roles
            </p>
            <p className="h-bio">
              I build web apps, mobile apps and AI products end to end, from database design to deployment.
            </p>

            {/* id is watched by WhatsAppFloat: keep in sync. */}
            <div id="hero-cta" className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-5">
              <a href="#contact" onClick={smoothTo('contact')} className="h-btn h-btn--solid">
                Get in touch <ArrowRight size={16} aria-hidden />
              </a>
              <a href="#work" onClick={smoothTo('work')} className="h-btn h-btn--ghost">View my work</a>
              <a href={RESUME_HREF} download className="h-btn h-btn--ghost">
                <Download size={16} aria-hidden /> Download resume
              </a>
            </div>
            <p className="h-proof">{SHIPPED} projects shipped. Replies within one business day.</p>
            <ul className="h-stack" aria-label="Main technologies">
              {STACK.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </motion.div>
        </div>

        {/* Live screenshots, cropped by the band below. Labeled so a stranger knows what they are. */}
        {shots.length > 0 && (
          <motion.div {...fade} className="h-stage">
            {shots.map((s, i) => {
              const p = projectOf(s.project);
              return (
                <a
                  key={s.id} href={p.href} target="_blank" rel="noopener noreferrer"
                  aria-label={`${p.name}, ${p.kind}, live site (opens in a new tab)`}
                  className={`h-shot h-shot--${s.slot}`}
                >
                  <span className="h-tag">{p.name}<span className="h-tag-kind"> {p.kind}</span></span>
                  <Phone id={s.id} src={s.src} cropTop={s.cropTop} onFail={markFailed} priority={i === 0} />
                </a>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Flag band: live sites */}
      <div className="h-band relative z-10">
        <div className={`${CONTAINER} flex flex-wrap items-center gap-x-8 gap-y-0 py-2`}>
          <p className="h-live" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 10, fontSize: '1rem', fontWeight: 600, color: 'rgba(255,255,255,0.75)' }}>
            <span aria-hidden style={{ width: 9, height: 9, borderRadius: 999, background: 'var(--live)' }} />
            Live now
          </p>
          <ul className="list-none m-0 p-0 flex flex-wrap gap-x-8">
            {LIVE.map(({ name, kind, href }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <span className="h-name-u">{name}</span>
                  <span className="h-kind">{kind}</span>
                  <ArrowUpRight size={16} aria-hidden className="h-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}