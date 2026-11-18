'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type React from 'react';
import { Github, Linkedin, Mail, ArrowRight, ArrowUpRight } from 'lucide-react';
import { MAILTO_HREF } from '@/lib/site-config';
import { scrollToId } from '@/lib/scroll';

const SOCIALS = [
  { href: 'https://github.com/shaunChikerema',      icon: Github,   label: 'GitHub' },
  { href: 'https://linkedin.com/in/shaunchikerema', icon: Linkedin, label: 'LinkedIn' },
  { href: MAILTO_HREF,                              icon: Mail,     label: 'Email' },
];

// Real, live work. Keep in sync with Work.tsx.
const LIVE = [
  { name: 'Keyat',        href: 'https://keyat.vercel.app' },
  { name: 'PolicyBridge', href: 'https://policybridge.vercel.app' },
  { name: 'Paragon',      href: 'https://paragoninsurancebrokers.co.bw' },
  { name: 'Ragify',       href: 'https://askragify.vercel.app' },
];
const hrefOf = (name: string) => LIVE.find((p) => p.name === name)?.href;

// cropTop trims px from the top of a screenshot with a browser URL bar baked in.
const SHOTS = {
  policybridge: { src: '/screenshots/policybridge/mobile/policybridge-m-1.png', cropTop: 0 },
  keyat:        { src: '/screenshots/keyat/mobile/keyat-m-1.png',               cropTop: 36 },
};

const CONTAINER = 'w-full max-w-6xl mx-auto px-6 lg:px-10';
const EASE = [0.16, 1, 0.3, 1] as const;

// Palette comes from the Botswana flag: light blue field, black band, white edges.
// To move the font into next/font later, delete the @import and set --h-font on #home.
const HERO_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap');

  #home {
    --sky: #75AADB; --live: #3ECF8E;
    --h-font: 'Archivo', var(--ff-body), system-ui, sans-serif;
    background: var(--sky); color: #000; font-family: var(--h-font);
  }
  #home ::selection { background: #000; color: #fff; }
  #home a:focus-visible { outline: 3px solid #000; outline-offset: 3px; border-radius: 6px; }

  #home .h-name {
    margin: 0; font-weight: 800; color: #000;
    font-variation-settings: 'wdth' 62; letter-spacing: -0.01em; line-height: 0.84;
    font-size: clamp(3.6rem, 19vw, 9rem);
  }
  @media (min-width: 1024px) { #home .h-name { font-size: clamp(4.5rem, min(11.5vw, 15vh), 11rem); } }

  #home .h-dot { position: relative; width: 9px; height: 9px; border-radius: 50%; background: #0b6b43; flex-shrink: 0; }
  #home .h-dot::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #0b6b43; animation: h-pulse 2.4s ease-out infinite; }
  @keyframes h-pulse { 0% { transform: scale(1); opacity: .5; } 70%, 100% { transform: scale(2.8); opacity: 0; } }

  #home .h-icon {
    display: flex; align-items: center; justify-content: center; width: 44px; height: 44px;
    border-radius: 999px; border: 2px solid #000; color: #000; transition: background .15s, color .15s;
  }
  #home .h-icon:hover { background: #000; color: #fff; }

  #home .h-bio { margin: 0; max-width: 34ch; font-size: clamp(1.15rem, 1.8vw, 1.4rem); line-height: 1.45; font-weight: 500; text-wrap: pretty; }
  #home .h-role { margin: 0 0 14px; font-size: 1rem; font-weight: 700; }

  #home .h-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 52px; padding: 0 26px; border-radius: 4px; font-size: 1rem; font-weight: 700;
    text-decoration: none; border: 2px solid #000; transition: background .15s, color .15s;
  }
  #home .h-btn--solid { background: #000; color: #fff; }
  #home .h-btn--solid:hover { background: #fff; color: #000; }
  #home .h-btn--solid svg { transition: transform .15s; }
  #home .h-btn--solid:hover svg { transform: translateX(3px); }
  #home .h-btn--ghost { background: transparent; color: #000; }
  #home .h-btn--ghost:hover { background: rgba(0,0,0,0.12); }

  /* The flag's black band doubles as the live-sites strip. */
  #home .h-band { border-top: 7px solid #fff; border-bottom: 7px solid #fff; background: #000; color: #fff; }
  #home .h-band a {
    display: inline-flex; align-items: center; gap: 4px; min-height: 48px;
    color: #fff; font-size: 1.1rem; font-weight: 700; text-decoration: underline;
    text-decoration-color: transparent; text-underline-offset: 5px; text-decoration-thickness: 2px;
    transition: text-decoration-color .15s, color .15s;
  }
  #home .h-band a:hover { color: var(--sky); text-decoration-color: var(--sky); }
  #home .h-band a:focus-visible { outline-color: #fff; }
  #home .h-band svg { transition: transform .15s; }
  #home .h-band a:hover svg { transform: translate(2px,-2px); }

  #home .h-shot { display: block; position: absolute; width: 54%; transition: translate .2s ease; }
  #home .h-shot:hover, #home .h-shot:focus-visible { translate: 0 -8px; }

  @media (prefers-reduced-motion: reduce) {
    #home .h-dot::after { animation: none; display: none; }
    #home .h-btn svg, #home .h-band svg, #home .h-shot { transition: none; }
    #home .h-shot:hover { translate: none; }
  }
`;

function smoothTo(id: string) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    scrollToId(id);
  };
}

function Phone({ src, onFail, cropTop = 0 }: { src: string; onFail: () => void; cropTop?: number }) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) onFail();
  }, [onFail]);

  return (
    <div style={{ width: '100%', aspectRatio: '9 / 16', borderRadius: 28, background: '#000', padding: '11px 6px 6px' }}>
      <div style={{ width: '100%', height: '100%', borderRadius: 22, overflow: 'hidden', background: '#111' }}>
        <img
          ref={ref} src={src} alt="" loading="lazy" decoding="async" onError={onFail}
          style={{ display: 'block', width: '100%', height: `calc(100% + ${cropTop}px)`, marginTop: -cropTop, objectFit: 'cover', objectPosition: 'top center' }}
        />
      </div>
    </div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const [shotsOk, setShotsOk] = useState(true);
  const onShotFail = useCallback(() => setShotsOk(false), []);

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

      {/* Top bar. pt clears the fixed Header (68px) */}
      <div className={`${CONTAINER} flex items-center justify-between pt-20`}>
        <div className="flex items-center gap-2.5" style={{ fontSize: '0.95rem', fontWeight: 600 }}>
          <span aria-hidden className="h-dot" />
          <span>Available for work<span className="hidden sm:inline">, replies within 24 hours</span></span>
        </div>
        <div className="flex items-center gap-2">
          {SOCIALS.map(({ href, icon: Icon, label }) => {
            const external = href.startsWith('http');
            return (
              <a
                key={href} href={href} aria-label={label} className="h-icon"
                target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}
                itemProp={external ? 'sameAs' : undefined}
              >
                <Icon size={17} />
              </a>
            );
          })}
        </div>
      </div>

      {/* Main */}
      <div className={`flex-1 ${CONTAINER} pt-6 pb-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-10`}>
        <div className="flex flex-col justify-end">
          <h1 style={{ margin: '0 0 20px' }} itemProp="name">
            {['Shaun', 'Chikerema'].map((word, i) => (
              <span key={word} style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em' }}>
                <motion.span className="h-name" style={{ display: 'block' }} {...rise(0.1 + i * 0.1)}>{word}</motion.span>
              </span>
            ))}
          </h1>

          <motion.div {...fade}>
            <p className="h-role"><span itemProp="jobTitle">Software engineer</span> in Gaborone, Botswana</p>
            <p className="h-bio">
              I design, build and ship web and mobile products for Botswana&rsquo;s founders and businesses, from first commit to live URL.
            </p>

            {/* id is watched by WhatsAppFloat: keep in sync. */}
            <div id="hero-cta" className="flex flex-col sm:flex-row gap-3 mt-5">
              <a href="#contact" onClick={smoothTo('contact')} className="h-btn h-btn--solid">
                Start a project <ArrowRight size={16} aria-hidden />
              </a>
              <a href="#work" onClick={smoothTo('work')} className="h-btn h-btn--ghost">View my work</a>
            </div>
          </motion.div>
        </div>

        {/* Right: live screenshots, cropped by the band below (desktop only) */}
        {shotsOk && (
          <motion.div {...fade} className="hidden lg:block relative self-stretch" style={{ minHeight: 420 }}>
            <a href={hrefOf('Keyat')} target="_blank" rel="noopener noreferrer" aria-label="Keyat, live site (opens in a new tab)" className="h-shot" style={{ left: 0, bottom: -70 }}>
              <Phone src={SHOTS.keyat.src} cropTop={SHOTS.keyat.cropTop} onFail={onShotFail} />
            </a>
            <a href={hrefOf('PolicyBridge')} target="_blank" rel="noopener noreferrer" aria-label="PolicyBridge, live site (opens in a new tab)" className="h-shot" style={{ right: 0, bottom: -130 }}>
              <Phone src={SHOTS.policybridge.src} cropTop={SHOTS.policybridge.cropTop} onFail={onShotFail} />
            </a>
          </motion.div>
        )}
      </div>

      {/* Flag band: live sites */}
      <div className="h-band relative z-10">
        <div className={`${CONTAINER} flex flex-wrap items-center gap-x-8 gap-y-0 py-2`}>
          <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 10, fontSize: '1rem', fontWeight: 600, color: 'rgba(255,255,255,0.75)' }}>
            <span aria-hidden style={{ width: 9, height: 9, borderRadius: 999, background: 'var(--live)' }} />
            Live now
          </p>
          <ul className="list-none m-0 p-0 flex flex-wrap gap-x-8">
            {LIVE.map(({ name, href }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {name}<ArrowUpRight size={16} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}