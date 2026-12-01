'use client';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ExternalLink, Calendar, Download, X, ChevronLeft, ChevronRight,
  Images, ArrowUpRight, ArrowRight, Play,
} from 'lucide-react';
import { useState, useEffect, useCallback, useRef } from 'react';
import type React from 'react';
import { createPortal } from 'react-dom';

/* ─── Types ─── */
type Screenshot = { src: string; caption: string; view?: 'desktop' | 'mobile' };
type View = 'desktop' | 'mobile';
type Project = {
  slug: string;
  title: string;
  type: string;
  summary: string;
  url: string;
  architectureUrl?: string;
  videoUrl?: string;   // short walkthrough clip
  accent: string;      // tints the phone stage glow
  bgFrom: string;      // gradient behind the phone: this is what gives each project its identity
  bgTo: string;
  previewImage?: string;
  previewPosition?: string;
  isApp?: boolean;
  featured?: boolean;
  flow?: string[];     // optional pipeline steps (a real sequence)
  role?: string;       // what you did on this project, e.g. 'Solo build: design, frontend, backend, deployment'
  detail?: string;     // one line of technical depth, shown under the summary (and under the flow, if there is one)
  result?: string;     // optional outcome line
  stack: string[];
  screenshots: Screenshot[];
};

// Builds a mobile screenshot list from a path prefix + captions ('/x/y-m' -> '/x/y-m-1.png', ...).
const m = (prefix: string, captions: string[]): Screenshot[] =>
  captions.map((caption, i) => ({ src: `${prefix}-${i + 1}.png`, caption, view: 'mobile' as const }));

/* ─── Data ───
   Featured projects are shown as full cards. The rest appear in the compact row. */
const PROJECTS: Project[] = [
  {
    slug: 'keyat',
    title: 'Keyat',
    type: 'Real estate platform',
    summary: 'A property marketplace where tenants, landlords and agents each get their own dashboard, with filtered search and live listing updates.',
    url: 'https://keyat.vercel.app',
    videoUrl: '/videos/keyat-demo.mp4',
    accent: '#3ECF8E', bgFrom: '#e8f5ee', bgTo: '#c9ecd9',
    previewImage: '/screenshots/keyat/mobile/keyat-m-1.png', previewPosition: '50% 40%',
    detail: 'Separate dashboards for tenants, landlords and agents, backed by PostgreSQL on Supabase.',
    featured: true,
    stack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Supabase', 'Tailwind CSS'],
    screenshots: m('/screenshots/keyat/mobile/keyat-m', [
      "Homepage hero — find your dream home",
      "Homepage hero — apartment slide",
      "Sign in — Google or email",
      "Add Property — Step 1 of 3",
      "Tenant dashboard — featured properties",
      "Home feed — featured & latest listings",
      "Landlord dashboard — 11 listings",
      "Agent dashboard — 3 listings",
      "Agent dashboard — listings & market",
      "Search results — 18 properties found",
    ]),
  },
  {
    slug: 'policybridge',
    title: 'PolicyBridge',
    type: 'Insurance SaaS',
    summary: 'Brokers generate policy documents and payment receipts, track renewals and keep a compliance audit trail, all from one place.',
    url: 'https://policybridge.vercel.app',
    role: 'Built at Alfa First Projects, now used by additional brokerages',
    videoUrl: '/videos/policybridge-demo.mp4',
    accent: '#f59e0b', bgFrom: '#1a1200', bgTo: '#33250a',
    previewImage: '/screenshots/policybridge/mobile/policybridge-m-1.png', previewPosition: '50% 20%',
    featured: true,
    stack: ['Next.js 15', 'PostgreSQL', 'Node.js', 'Puppeteer', 'Redis'],
    screenshots: m('/screenshots/policybridge/mobile/policybridge-m', [
      "Landing — the modern way to run your brokerage",
      "Hero — policy renewed notification",
      "What we do — client management",
      "Policy tracking & payment receipts",
      "Payment receipts — how it works",
      "How it works — steps 01, 02, 03",
      "Generate receipts — built for brokers",
      "Ready to modernise your brokerage",
      "Sign in to your account",
      "Create your brokerage account",
    ]),
  },
  {
    slug: 'ragify',
    title: 'Ragify',
    type: 'AI engineering',
    summary: 'Ask questions about any website you ingest and get answers that cite their source pages. The whole retrieval pipeline is built from scratch.',
    url: 'https://askragify.vercel.app',
    architectureUrl: 'https://ragify.vercel.app/architecture.html',
    videoUrl: '/videos/ragify-demo.mp4',
    accent: '#6366f1', bgFrom: '#0f0f1a', bgTo: '#222250',
    featured: true,
    flow: ['Scrape', 'Chunk', 'Embed', 'Search', 'Answer'],
    detail: 'Gemini 768-dim embeddings, pgvector cosine search in the database, answers from GPT-OSS 120B on Groq.',
    stack: ['Python', 'FastAPI', 'Gemini', 'Groq', 'pgvector', 'Supabase', 'React'],
    screenshots: m('/screenshots/rag/mobile/rag', [
      "Query tab — ask anything from your knowledge base",
      "RAG answer with inline citations from sources",
      "Ingest tab — scrape any URL into the vector DB",
      "Settings — tune retrieval and manage the database",
    ]),
  },
  {
    slug: 'paragon',
    title: 'Paragon Insurance Brokers',
    type: 'Employer project',
    role: 'Software Developer at Paragon, 2025 to present',
    summary: 'Marketing site and policy-management web app for a licensed NBFIRA broker, with a WhatsApp quote flow and an insurer comparison section.',
    url: 'https://paragoninsurancebrokers.co.bw',
    videoUrl: '/videos/paragon-demo.mp4',
    accent: '#3ECF8E', bgFrom: '#e8f5ee', bgTo: '#c8e6d4',
    previewImage: '/screenshots/paragon/mobile/paragon-1.png',
    stack: ['Next.js', 'Tailwind CSS', 'Vercel'],
    screenshots: m('/screenshots/paragon/mobile/paragon', [
      "Homepage hero",
      "Get your quote in 1 hour",
      "Compare leading insurers",
      "Hollard Life & Bona Life",
      "How it works — steps 1 & 2",
      "Step 3 & CTA section",
      "About Paragon",
      "We work for you",
      "Contact us",
      "Office location — map",
    ]),
  },
  {
    slug: 'alfa-first',
    title: 'Alfa First Projects',
    type: 'Employer project',
    role: 'Software Developer at Alfa First, 2024 to 2025',
    summary: 'Marketing site for an independent NBFIRA-licensed insurance agency in Gaborone, with a WhatsApp quote modal and a breakdown of every service.',
    url: 'https://alfa-first.vercel.app',
    accent: '#cc1f1f', bgFrom: '#1a1f5e', bgTo: '#2f378f',
    previewImage: '/screenshots/alfa-first/mobile/alfa-first-1.png', previewPosition: '50% 20%',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    screenshots: m('/screenshots/alfa-first/mobile/alfa-first', [
      "Hero — Your Insurance. Our Priority.",
      "About — Independent Agency Working for You",
      "Footer — full services & quick links",
      "Services — life, funeral, motor & more",
      "Contact — We're Here to Help",
    ]),
  },
  {
    slug: 'blackdice',
    title: 'BlackDice',
    type: 'Android app',
    summary: 'Offline-first music player that scans your device storage, with a vinyl-style player, EQ visualizer and a persistent queue.',
    url: 'https://expo.dev/artifacts/eas/eca90fc4-8707-470e-b804-4ae59e23edb1.apk', // APK download
    videoUrl: '/videos/blackdice-demo.mp4',
    accent: '#e63946', bgFrom: '#1a0a0b', bgTo: '#3a1219',
    previewImage: '/screenshots/blackdice/mobile/blackdice-m-1.png', previewPosition: '50% 30%',
    isApp: true,
    stack: ['React Native', 'Expo SDK 54', 'TypeScript', 'expo-av', 'expo-media-library'],
    screenshots: m('/screenshots/blackdice/mobile/blackdice-m', [
      "Now Playing — album art & controls",
      "Library — MiniPlayer active",
      "Library — songs list",
      "Edit Tags — write metadata to file",
      "Albums grid view",
      "Folders — 64 total tracks",
      "Smart Playlists — favorites, recent, more",
      "Settings — app info & library stats",
      "Scanning Library — 100% complete",
      "Smart Playlists — Recently Added, 50 tracks",
    ]),
  },
];

// Work history. Keep in sync with the resume.
const ROLES = [
  {
    title: 'Software Developer', org: 'Paragon Insurance Brokers', dates: '2025 to present',
    points: [
      'Built the public marketing site, with a WhatsApp quote flow and an insurer comparison section',
      'Built a web app that replaced manual policy and day-to-day brokerage workflows',
      'Worked directly with staff to gather requirements and iterate on real operations',
    ],
  },
  {
    title: 'Software Developer', org: 'Alfa First Projects', dates: '2024 to 2025',
    points: [
      'Designed and built PolicyBridge, a multi-tenant insurance SaaS, now adopted by additional brokerages',
      'Automated policy documents, renewal tracking, audit-trail logging and a client portal',
      'Built and launched the agency\u2019s marketing site',
    ],
  },
  {
    title: 'Founder', org: 'Bitroot (independent product studio)', dates: '2024 to present',
    points: [
      'Shipped six production projects from scratch, including an AI/RAG pipeline and an Android app',
      'Multi-tenant database design with complete tenant data isolation',
      'Secure authentication, role-based access and audit logging, deployed on Vercel, Render and EAS Build',
    ],
  },
];

const FEATURED = PROJECTS.filter(p => p.featured);
const MORE     = PROJECTS.filter(p => !p.featured);

/* ─── Dialog focus management ───
   Moves focus into the overlay on open (to the element marked
   data-autofocus, else the first focusable), keeps Tab/Shift+Tab inside it,
   and returns focus to whatever opened it when it closes. */
const FOCUSABLE = 'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

function useDialogFocus() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusables = () =>
      root ? Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)) : [];

    const initial = (root?.querySelector('[data-autofocus]') as HTMLElement | null) ?? focusables()[0];
    initial?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!active || !root?.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.();
    };
  }, []);

  return ref;
}

/* ─── Modal styles ───
   The modals render in a portal on document.body, outside #work, so these
   rules are not scoped to the section. Black field, white edges. */
const MODAL_CSS = `
  .wkm { position: fixed; inset: 0; width: 100vw; height: 100dvh; z-index: 2147483647; background: rgba(0,0,0,0.96); color: #fff;
         display: flex; flex-direction: column; overflow: hidden; font-family: 'Archivo', var(--ff-body), system-ui, sans-serif; }
  .wkm button:focus-visible, .wkm a:focus-visible { outline: 3px solid #75AADB; outline-offset: 2px; }
  .wkm-bar { flex-shrink: 0; height: 56px; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 20px; border-bottom: 2px solid #fff; }
  .wkm-left, .wkm-right { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .wkm-title { margin: 0; font-weight: 800; font-size: 1.2rem; line-height: 1; font-variation-settings: 'wdth' 62; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .wkm-count { margin: 0; font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.7); white-space: nowrap; }
  .wkm-seg { display: flex; gap: 2px; border: 2px solid #fff; border-radius: 4px; padding: 2px; }
  .wkm-seg button { padding: 3px 10px; border: 0; border-radius: 2px; cursor: pointer; font-family: inherit; font-size: 12px; font-weight: 700; text-transform: capitalize; background: transparent; color: #fff; }
  .wkm-seg button[aria-pressed="true"] { background: #fff; color: #000; }
  .wkm-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 36px; padding: 0 14px; border: 2px solid #fff; border-radius: 4px; background: transparent; color: #fff; font-family: inherit; font-size: 12px; font-weight: 700; text-decoration: none; white-space: nowrap; cursor: pointer; transition: background .15s, color .15s; }
  .wkm-btn:hover { background: #fff; color: #000; }
  .wkm-btn--sq { width: 36px; padding: 0; }
  .wkm-stage { flex: 1; min-height: 0; position: relative; display: flex; align-items: center; justify-content: center; padding: 12px 56px; overflow: hidden; touch-action: pan-y; }
  .wkm-arrow { position: absolute; top: 50%; transform: translateY(-50%); z-index: 2; width: 40px; height: 40px; border: 2px solid #fff; border-radius: 4px; background: #000; color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; }
  .wkm-arrow:hover { background: #fff; color: #000; }
  .wkm-arrow--l { left: 8px; } .wkm-arrow--r { right: 8px; }
  .wkm-img { display: block; width: 100%; height: 100%; object-fit: contain; border-radius: 4px; }
  .wkm-foot { flex-shrink: 0; height: 70px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 0 20px; }
  .wkm-cap { margin: 0; font-size: 13px; font-weight: 600; color: rgba(255,255,255,0.8); text-align: center; }
  .wkm-dot { display: flex; align-items: center; padding: 8px 3px; background: none; border: 0; cursor: pointer; }
  .wkm-video { display: block; max-width: 100%; max-height: 100%; border: 2px solid #fff; border-radius: 4px; background: #000; }
  @media (max-width: 640px) {
    .wkm-stage { padding: 8px; }
    .wkm-arrow { background: rgba(0,0,0,0.6); }
    .wkm-arrow--l { left: 12px; } .wkm-arrow--r { right: 12px; }
  }
`;

/* ─── Lightbox (screenshots) ─── */
function Lightbox({ project, startIndex, onClose }: { project: Project; startIndex: number; onClose: () => void }) {
  const dialogRef = useDialogFocus();
  const touchX = useRef<number | null>(null);

  const allShots = project.screenshots;
  const hasViews = allShots.some(s => s.view === 'desktop') && allShots.some(s => s.view === 'mobile');
  const startView: View | undefined = allShots[startIndex]?.view ?? (hasViews ? 'desktop' : undefined);
  const [activeView, setActiveView] = useState<View | undefined>(startView);

  const shots = hasViews ? allShots.filter(s => s.view === activeView) : allShots;
  const [idx, setIdx] = useState(() => {
    if (!hasViews) return startIndex;
    const filtered = allShots.filter(s => s.view === startView);
    const match = filtered.findIndex(s => s.src === allShots[startIndex]?.src);
    return match >= 0 ? match : 0;
  });

  const switchView = (v: View) => { setActiveView(v); setIdx(0); };
  const shot = shots[idx];
  const prev = useCallback(() => setIdx(i => (i - 1 + shots.length) % shots.length), [shots.length]);
  const next = useCallback(() => setIdx(i => (i + 1) % shots.length), [shots.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  useEffect(() => {
    const saved = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = saved; };
  }, []);

  const overlay = (
    <div ref={dialogRef} className="wkm" role="dialog" aria-modal="true" aria-label={`${project.title} screenshots`} onClick={onClose}>
      <style>{MODAL_CSS}</style>

      <div className="wkm-bar" onClick={e => e.stopPropagation()}>
        <div className="wkm-left">
          {project.slug === 'paragon' ? (
            <img src="/images/paragon-logo.jpeg" alt="Paragon" style={{ height: 28, width: 'auto', objectFit: 'contain', borderRadius: 3 }} />
          ) : (
            <p className="wkm-title">{project.title}</p>
          )}
          <p className="wkm-count" aria-live="polite">{idx + 1} / {shots.length}</p>
          {hasViews && (
            <div className="wkm-seg">
              {(['desktop', 'mobile'] as const).map(v => (
                <button key={v} type="button" aria-pressed={activeView === v} onClick={() => switchView(v)}>{v}</button>
              ))}
            </div>
          )}
        </div>
        <div className="wkm-right">
          {project.url && project.url !== '#' && !project.isApp && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="wkm-btn" onClick={e => e.stopPropagation()}>
              Visit site <ExternalLink size={12} aria-hidden />
            </a>
          )}
          <button type="button" className="wkm-btn wkm-btn--sq" onClick={onClose} aria-label="Close screenshots" data-autofocus><X size={16} /></button>
        </div>
      </div>

      <div
        className="wkm-stage"
        onClick={e => e.stopPropagation()}
        onTouchStart={e => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          if (touchX.current == null || shots.length <= 1) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) { dx > 0 ? prev() : next(); }
        }}
      >
        {shots.length > 1 && (
          <button type="button" className="wkm-arrow wkm-arrow--l" aria-label="Previous screenshot" onClick={e => { e.stopPropagation(); prev(); }}>
            <ChevronLeft size={20} />
          </button>
        )}
        <AnimatePresence mode="wait">
          <motion.img
            key={idx} className="wkm-img" src={shot.src} alt={shot.caption}
            initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.15 }}
          />
        </AnimatePresence>
        {shots.length > 1 && (
          <button type="button" className="wkm-arrow wkm-arrow--r" aria-label="Next screenshot" onClick={e => { e.stopPropagation(); next(); }}>
            <ChevronRight size={20} />
          </button>
        )}
      </div>

      <div className="wkm-foot" onClick={e => e.stopPropagation()}>
        <p className="wkm-cap">{shot.caption}</p>
        {shots.length > 1 && (
          <div style={{ display: 'flex' }}>
            {shots.map((_, i) => (
              <button key={i} type="button" className="wkm-dot" onClick={() => setIdx(i)} aria-label={`Go to screenshot ${i + 1}`} aria-current={i === idx}>
                <span style={{ display: 'block', width: i === idx ? 20 : 6, height: 6, borderRadius: 999, background: i === idx ? '#75AADB' : 'rgba(255,255,255,0.35)', transition: 'width .2s ease' }} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(overlay, document.body) : null;
}

/* ─── Video Lightbox ───
   "Watch demo" opens a real <video controls> in a modal (same portal pattern as
   the screenshot Lightbox) so playback is inline on every platform instead of
   depending on whether the browser downloads or plays a directly-linked .mp4. */
function VideoLightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useDialogFocus();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    const saved = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = saved; };
  }, []);

  // catch() swallows the occasional browser autoplay block; native controls are the fallback.
  useEffect(() => {
    videoRef.current?.play?.().catch(() => {});
  }, []);

  const overlay = (
    <div ref={dialogRef} className="wkm" role="dialog" aria-modal="true" aria-label={`${project.title} demo video`} onClick={onClose}>
      <style>{MODAL_CSS}</style>

      <div className="wkm-bar" onClick={e => e.stopPropagation()}>
        <p className="wkm-title">{project.title}: demo</p>
        <div className="wkm-right">
          {project.url && project.url !== '#' && !project.isApp && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="wkm-btn" onClick={e => e.stopPropagation()}>
              Visit site <ExternalLink size={12} aria-hidden />
            </a>
          )}
          <button type="button" className="wkm-btn wkm-btn--sq" onClick={onClose} aria-label="Close demo video" data-autofocus><X size={16} /></button>
        </div>
      </div>

      <div className="wkm-stage" style={{ padding: '20px 24px' }} onClick={e => e.stopPropagation()}>
        <video ref={videoRef} className="wkm-video" src={project.videoUrl} controls playsInline preload="metadata" />
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(overlay, document.body) : null;
}

/* ─── Section styles ───
   Same palette as Hero and Header: Botswana flag sky blue, black, white.
   Hover and focus live in CSS so keyboard focus uses :focus-visible and no JS mutates styles. */
const WORK_CSS = `
  #work {
    --sky: #75AADB; --live: #3ECF8E;
    background: #fff; color: #000;
    font-family: 'Archivo', var(--ff-body), system-ui, sans-serif;
  }
  #work ::selection { background: #000; color: #fff; }
  #work .wk-focus:focus-visible { outline: 3px solid #000; outline-offset: 3px; }

  /* Type. Condensed Archivo for headings, same as the hero name. */
  #work .wk-h { margin: 0; font-weight: 800; color: #000; font-variation-settings: 'wdth' 62; letter-spacing: -0.01em; line-height: 0.9; }
  #work .wk-h1 { font-size: clamp(3.2rem, 9vw, 6.5rem); }
  #work .wk-h2 { font-size: clamp(2rem, 4vw, 3rem); }
  #work .wk-h3 { font-size: clamp(2.2rem, 4.2vw, 3.2rem); line-height: 0.95; }
  #work .wk-h4 { font-size: 1.9rem; line-height: 0.95; }
  #work .wk-head { border-bottom: 2px solid #000; padding-bottom: 28px; }
  #work .wk-lede { margin: 0; max-width: 40ch; font-size: 1.05rem; line-height: 1.5; font-weight: 500; text-wrap: pretty; }
  #work .wk-copy { margin: 0; font-size: 1rem; line-height: 1.6; font-weight: 500; color: #1d2933; text-wrap: pretty; }
  #work .wk-meta { margin: 0; font-size: 0.9rem; font-weight: 600; color: #1d2933; }

  /* Cards: flat, 2px black edge, same 4px corner as the buttons. */
  #work .wk-card { border-radius: 4px; background: #fff; border: 2px solid #000; overflow: hidden; }
  #work .wk-info { border-radius: 4px; border: 2px solid #000; padding: 28px; background: #fff; }
  #work .wk-info--sky { background: var(--sky); }

  /* Featured card: text + phone stage */
  #work .wk-feature { display: grid; grid-template-columns: minmax(0,1fr); }
  #work .wk-body { padding: 28px 24px; display: flex; flex-direction: column; justify-content: space-between; gap: 28px; }
  #work .wk-stage-wrap { position: relative; min-height: 400px; border-top: 2px solid #000; }
  @media (min-width: 640px) { #work .wk-stage-wrap { min-height: 480px; } }
  @media (min-width: 1024px) {
    #work .wk-feature { grid-template-columns: minmax(0,1fr) 400px; }
    #work .wk-feature.flip { grid-template-columns: 400px minmax(0,1fr); }
    #work .wk-body { padding: 40px 44px; }
    #work .wk-stage-wrap { border-top: 0; border-left: 2px solid #000; min-height: 490px; }
    #work .wk-feature.flip .wk-stage-wrap { order: -1; border-left: 0; border-right: 2px solid #000; }
  }

  #work .wk-type { margin: 0; font-size: 0.95rem; font-weight: 700; }
  #work .wk-num { display: inline-flex; align-items: center; justify-content: center; min-width: 34px; height: 26px; padding: 0 8px; border: 2px solid #000; border-radius: 4px; background: var(--sky); font-size: 0.8rem; font-weight: 800; line-height: 1; }
  #work .wk-pill { display: inline-flex; align-items: center; gap: 7px; padding: 3px 11px; border-radius: 999px; font-size: 0.75rem; font-weight: 700; background: #000; color: #fff; }
  #work .wk-pill i { width: 7px; height: 7px; border-radius: 50%; background: var(--live); display: inline-block; }

  #work .wk-chip { padding: 4px 11px; border-radius: 4px; font-size: 0.78rem; font-weight: 700; line-height: 1.4; color: #000; background: #fff; border: 1.5px solid #000; }

  #work .wk-flow { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; }
  #work .wk-flow li { display: inline-flex; align-items: center; gap: 8px; font-size: 0.9rem; font-weight: 700; }

  /* Actions: same pair as the hero (solid black, outlined ghost). */
  #work .wk-primary, #work .wk-ghost {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 48px; padding: 0 22px; border-radius: 4px; cursor: pointer; border: 2px solid #000;
    font-family: inherit; font-size: 0.9rem; font-weight: 700; text-decoration: none; white-space: nowrap;
    transition: background .15s, color .15s;
  }
  #work .wk-primary { background: #000; color: #fff; }
  #work .wk-primary:hover { background: #fff; color: #000; }
  #work .wk-ghost { background: transparent; color: #000; }
  #work .wk-ghost:hover { background: var(--sky); }

  #work .wk-link {
    display: inline-flex; align-items: center; gap: 6px; min-height: 44px;
    font-size: 0.9rem; font-weight: 700; color: #000; text-decoration: underline;
    text-decoration-color: transparent; text-underline-offset: 5px; text-decoration-thickness: 2px;
    transition: text-decoration-color .15s;
  }
  #work .wk-link svg { transition: transform .15s; }
  #work .wk-link:hover { text-decoration-color: #000; }
  #work .wk-link:hover svg { transform: translateX(2px); }

  /* Phone stage (featured) */
  #work .wk-stage { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 28px 20px 14px; }
  #work .wk-open { position: absolute; inset: 0; z-index: 1; border: 0; background: transparent; cursor: pointer; }
  #work .wk-open:focus-visible { outline: 3px solid #000; outline-offset: -8px; box-shadow: inset 0 0 0 5px #fff; }
  #work .wk-hint { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity .25s; pointer-events: none; background: rgba(0,0,0,0.3); }
  #work .wk-hint span { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: 4px; color: #fff; font-size: 0.85rem; font-weight: 700; background: #000; border: 2px solid #fff; }
  @media (hover: hover) { #work .wk-open:hover .wk-hint { opacity: 1; } }
  #work .wk-count { position: absolute; top: 14px; right: 14px; z-index: 2; display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 4px; font-size: 0.75rem; font-weight: 700; color: #fff; background: #000; pointer-events: none; }
  #work .wk-dots { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; padding: 4px 14px 0; border-radius: 4px; background: #000; border: 2px solid #fff; }
  #work .wk-cap { margin: 4px 0 6px; font-size: 0.75rem; font-weight: 700; color: #fff; text-align: center; max-width: 220px; }
  #work .wk-dot-btn { display: flex; align-items: center; padding: 8px 3px; background: none; border: 0; cursor: pointer; }
  #work .wk-dot-btn:focus-visible { outline: 2px solid #fff; outline-offset: 1px; border-radius: 4px; }

  /* Compact cards */
  #work .wk-thumb { position: relative; display: block; width: 100%; height: 220px; overflow: hidden; border: 0; cursor: pointer; }
  #work .wk-thumb:focus-visible { outline: 3px solid #000; outline-offset: -8px; box-shadow: inset 0 0 0 5px #fff; }
  #work .wk-thumb-phone { position: absolute; left: 50%; top: 28px; width: 132px; aspect-ratio: 9 / 16; transform: translateX(-50%); border-radius: 22px; background: #000; padding: 9px 4px 4px; box-shadow: 0 24px 44px rgba(0,0,0,0.35); transition: transform .3s; }
  @media (hover: hover) { #work .wk-thumb:hover .wk-thumb-phone { transform: translateX(-50%) translateY(-6px); } }
  #work .wk-thumb-phone img { display: block; width: 100%; height: 100%; border-radius: 16px; object-fit: cover; object-position: top center; }

  #work .wk-sq { margin-top: 9px; width: 7px; height: 7px; background: #000; flex-shrink: 0; }

  @media (prefers-reduced-motion: reduce) {
    #work .wk-link svg, #work .wk-thumb-phone, #work .wk-hint { transition: none; }
    #work .wk-link:hover svg { transform: none; }
    #work .wk-thumb:hover .wk-thumb-phone { transform: translateX(-50%); }
  }
`;

const stageBg = (p: Project): React.CSSProperties => ({
  background: `radial-gradient(circle at 72% 18%, ${p.accent}30, transparent 55%), linear-gradient(135deg, ${p.bgFrom}, ${p.bgTo})`,
});

/* ─── Phone stage: crossfading screenshots. Advances only while a mouse hovers it.
   Touch and keyboard users get the dots, so nothing moves without being asked. ─── */
function pickSlides(screenshots: Screenshot[], max = 5): Screenshot[] {
  if (screenshots.length <= max) return screenshots;
  const step = (screenshots.length - 1) / (max - 1);
  return Array.from({ length: max }, (_, i) => screenshots[Math.round(i * step)]);
}

function PhoneStage({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const slides = pickSlides(project.screenshots).filter(s => !failed.has(s.src));
  const [idx, setIdx] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => { if (idx >= slides.length && slides.length > 0) setIdx(0); }, [slides.length, idx]);

  useEffect(() => {
    if (!hovering || reduced || slides.length <= 1) return;
    const t = setInterval(() => setIdx(i => (i + 1) % slides.length), 2800);
    return () => clearInterval(t);
  }, [hovering, reduced, slides.length]);

  if (slides.length === 0) {
    return <div className="absolute inset-0" style={stageBg(project)} aria-hidden />;
  }

  return (
    <div
      className="wk-stage"
      style={stageBg(project)}
      onPointerEnter={e => { if (e.pointerType === 'mouse') setHovering(true); }}
      onPointerLeave={() => setHovering(false)}
    >
      <button type="button" className="wk-open" onClick={onOpen} aria-label={`Open ${project.title} screenshots (${project.screenshots.length})`}>
        <span className="wk-hint"><span><Images size={15} aria-hidden /> View {project.screenshots.length} screenshots</span></span>
      </button>

      <div
        aria-hidden
        style={{
          position: 'relative', width: 'clamp(150px, 30vw, 196px)', aspectRatio: '9 / 16', flexShrink: 0,
          borderRadius: 26, background: '#000', padding: '11px 5px 5px',
          boxShadow: '0 28px 56px rgba(0,0,0,0.35), 0 2px 10px rgba(0,0,0,0.2)',
        }}
      >
        <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 20, overflow: 'hidden', background: '#111' }}>
          {slides.map((s, i) => (
            <img
              key={s.src} src={s.src} alt=""
              onError={() => setFailed(prev => new Set(prev).add(s.src))}
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                objectFit: 'contain', objectPosition: 'top center',
                opacity: i === idx ? 1 : 0, transition: reduced ? 'none' : 'opacity .45s ease',
              }}
            />
          ))}
        </div>
        <div style={{ position: 'absolute', top: 4, left: '50%', transform: 'translateX(-50%)', width: '26%', height: 5, background: '#000', borderRadius: 999 }} />
      </div>

      <span className="wk-count" aria-hidden><Images size={12} /> {project.screenshots.length} screens</span>

      {slides.length > 1 && (
        <div className="wk-dots">
          <div style={{ display: 'flex' }}>
            {slides.map((s, i) => (
              <button key={s.src} type="button" className="wk-dot-btn" aria-label={`Show screenshot ${i + 1}: ${s.caption}`} aria-current={i === idx} onClick={() => setIdx(i)}>
                <span style={{ display: 'block', width: i === idx ? 18 : 6, height: 6, borderRadius: 999, background: i === idx ? '#fff' : 'rgba(255,255,255,0.4)', transition: 'width .25s' }} />
              </button>
            ))}
          </div>
          <p className="wk-cap" aria-hidden>{slides[idx]?.caption.split('—')[0].trim()}</p>
        </div>
      )}
    </div>
  );
}

/* ─── Compact thumbnail (static: a phone peeking up from the bottom) ─── */
function Thumb({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [ok, setOk] = useState(true);
  const src = project.previewImage ?? project.screenshots[0]?.src;
  return (
    <button type="button" className="wk-thumb" style={stageBg(project)} onClick={onOpen} aria-label={`Open ${project.title} screenshots (${project.screenshots.length})`}>
      {ok && src && (
        <span className="wk-thumb-phone" aria-hidden>
          <img src={src} alt="" onError={() => setOk(false)} style={{ objectPosition: project.previewPosition ?? 'top center' }} />
        </span>
      )}
      <span className="wk-count" aria-hidden><Images size={12} /> {project.screenshots.length} screens</span>
    </button>
  );
}

/* ─── Actions. Web projects lead with the live site. The Android app leads with the demo video,
   because most visitors won't install an unknown APK. ─── */
function Actions({ p, onDemo }: { p: Project; onDemo: (p: Project) => void }) {
  const demoLabel = <><Play size={14} aria-hidden /> Watch demo</>;
  if (p.isApp) {
    return (
      <>
        {p.videoUrl && <button type="button" className="wk-primary wk-focus" onClick={() => onDemo(p)}>{demoLabel}</button>}
        <a href={p.url} rel="noopener noreferrer" className="wk-ghost wk-focus">
          <Download size={14} aria-hidden /> Download APK (Android)
        </a>
      </>
    );
  }
  return (
    <>
      <a href={p.url} target="_blank" rel="noopener noreferrer" className="wk-primary wk-focus">
        Visit site <ArrowUpRight size={14} aria-hidden />
      </a>
      {p.videoUrl && <button type="button" className="wk-ghost wk-focus" onClick={() => onDemo(p)}>{demoLabel}</button>}
    </>
  );
}

function LiveBadge({ p }: { p: Project }) {
  if (p.isApp) return <span className="wk-pill">Android</span>;
  return <span className="wk-pill"><i aria-hidden />Live</span>;
}

/* ─── Section ─── */
export default function Work() {
  const reduced = useReducedMotion();
  const [lightbox, setLightbox] = useState<{ project: Project; index: number } | null>(null);
  const [videoLightbox, setVideoLightbox] = useState<Project | null>(null);

  const reveal = {
    initial:     { opacity: 0, y: reduced ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport:    { once: true, margin: '-60px' },
    transition:  { duration: reduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] as const },
  };
  const open = (project: Project) => project.screenshots.length > 0 && setLightbox({ project, index: 0 });

  return (
    <>
      <section id="work">
        <style>{WORK_CSS}</style>

        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-20 lg:py-28">

          {/* Header */}
          <motion.div {...reveal} className="wk-head mb-12 lg:mb-14 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
            <h2 className="wk-h wk-h1 lg:col-span-8">Products I&rsquo;ve shipped.</h2>
            <p className="wk-lede lg:col-span-4">
              Three product builds first, then employer sites and an Android app. Every project below is live or ready to download.
            </p>
          </motion.div>

          {/* Featured */}
          <div className="flex flex-col gap-6 mb-16">
            {FEATURED.map((p, i) => (
              <motion.article key={p.slug} {...reveal} className="wk-card">
                <div className={`wk-feature${i % 2 === 1 ? ' flip' : ''}`}>
                  <div className="wk-body">
                    <div>
                      <div className="flex items-center gap-3 flex-wrap mb-4">
                        <span className="wk-num" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                        <p className="wk-type">{p.type}</p>
                        <LiveBadge p={p} />
                      </div>
                      <h3 className="wk-h wk-h3" style={{ marginBottom: p.role ? 8 : 14 }}>{p.title}</h3>
                      {p.role && <p className="wk-meta" style={{ margin: '0 0 14px', color: '#000' }}>{p.role}</p>}
                      <p className="wk-copy" style={{ margin: '0 0 20px', maxWidth: '52ch' }}>{p.summary}</p>

                      {p.result && <p className="wk-meta" style={{ margin: '0 0 20px', color: '#000' }}>{p.result}</p>}

                      {(p.flow || p.detail) && (
                        <div style={{ margin: '0 0 20px' }}>
                          {p.flow && (
                            <ol className="wk-flow" aria-label="Pipeline steps">
                              {p.flow.map((step, k) => (
                                <li key={step}>
                                  {step}
                                  {k < p.flow!.length - 1 && <ArrowRight size={13} aria-hidden />}
                                </li>
                              ))}
                            </ol>
                          )}
                          {p.detail && <p className="wk-meta" style={{ margin: p.flow ? '10px 0 0' : 0, maxWidth: '52ch', fontWeight: 500, lineHeight: 1.6 }}>{p.detail}</p>}
                        </div>
                      )}

                      <ul className="list-none m-0 p-0 flex flex-wrap gap-2">
                        {p.stack.map(t => <li key={t} className="wk-chip">{t}</li>)}
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-2">
                        <Actions p={p} onDemo={setVideoLightbox} />
                      </div>
                      <div className="flex flex-wrap items-center gap-x-6">
                        <a href={`/projects/${p.slug}`} className="wk-link wk-focus">Read the case study <ArrowRight size={14} aria-hidden /></a>
                        {p.architectureUrl && (
                          <a href={p.architectureUrl} target="_blank" rel="noopener noreferrer" className="wk-link wk-focus">
                            Architecture <ArrowUpRight size={14} aria-hidden />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="wk-stage-wrap">
                    <PhoneStage project={p} onOpen={() => open(p)} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Client sites + mobile: compact */}
          <motion.h3 {...reveal} className="wk-h wk-h2" style={{ marginBottom: 24 }}>Employer sites and mobile</motion.h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
            {MORE.map(p => (
              <motion.article key={p.slug} {...reveal} className="wk-card flex flex-col">
                <Thumb project={p} onOpen={() => open(p)} />
                <div className="flex flex-col flex-1 gap-4 p-6" style={{ borderTop: '2px solid #000' }}>
                  <div className="flex items-center gap-3 flex-wrap">
                    <p className="wk-type">{p.type}</p>
                    <LiveBadge p={p} />
                  </div>
                  <h4 className="wk-h wk-h4">{p.title}</h4>
                  {p.role && <p className="wk-meta" style={{ color: '#000' }}>{p.role}</p>}
                  <p className="wk-copy" style={{ fontSize: '0.95rem' }}>{p.summary}</p>
                  {p.result && <p className="wk-meta" style={{ color: '#000' }}>{p.result}</p>}
                  <ul className="list-none m-0 p-0 flex flex-wrap gap-2">
                    {p.stack.slice(0, 4).map(t => <li key={t} className="wk-chip">{t}</li>)}
                  </ul>
                  <div className="mt-auto pt-2">
                    <div className="flex flex-wrap gap-3 mb-1">
                      <Actions p={p} onDemo={setVideoLightbox} />
                    </div>
                    <a href={`/projects/${p.slug}`} className="wk-link wk-focus">Read the case study <ArrowRight size={14} aria-hidden /></a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Background */}
          <motion.h3 {...reveal} className="wk-h wk-h2" style={{ marginBottom: 24, paddingTop: 40, borderTop: '2px solid #000' }}>
            Experience and education
          </motion.h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div {...reveal} className="wk-info">
              {ROLES.map((r, ri) => (
                <div key={r.org} style={ri > 0 ? { borderTop: '2px solid #000', marginTop: 24, paddingTop: 24 } : undefined}>
                  <div className="flex items-start justify-between mb-4 gap-4">
                    <div>
                      <h4 className="wk-h" style={{ fontSize: '1.6rem', lineHeight: 1, marginBottom: 6 }}>{r.title}</h4>
                      <p className="wk-type">{r.org}</p>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0 mt-1">
                      <Calendar size={13} aria-hidden />
                      <span className="wk-meta" style={{ fontSize: '0.85rem' }}>{r.dates}</span>
                    </div>
                  </div>
                  <ul className="list-none m-0 p-0 flex flex-col gap-3">
                    {r.points.map(item => (
                      <li key={item} className="flex items-start gap-3">
                        <span aria-hidden className="wk-sq" />
                        <span className="wk-copy" style={{ fontSize: '0.95rem' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>

            <motion.div {...reveal} className="wk-info wk-info--sky flex flex-col justify-between">
              <div>
                <p className="wk-type" style={{ marginBottom: 10 }}>Education</p>
                <h4 className="wk-h" style={{ fontSize: '1.9rem', lineHeight: 0.98, marginBottom: 12 }}>BSc Software Engineering with Multimedia</h4>
                <p className="wk-type" style={{ fontWeight: 500, marginBottom: 2 }}>Limkokwing University of Creative Technology</p>
                <p className="wk-type" style={{ fontWeight: 500 }}>2019 to 2024</p>
              </div>
              <div className="mt-7 pt-5" style={{ borderTop: '2px solid #000' }}>
                <p className="wk-type" style={{ marginBottom: 12 }}>Core stack</p>
                <ul className="list-none m-0 p-0 flex flex-wrap gap-2">
                  {['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Node.js', 'React Native', 'Python'].map(t => (
                    <li key={t} className="wk-chip">{t}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {lightbox && <Lightbox project={lightbox.project} startIndex={lightbox.index} onClose={() => setLightbox(null)} />}
      {videoLightbox && <VideoLightbox project={videoLightbox} onClose={() => setVideoLightbox(null)} />}
    </>
  );
}