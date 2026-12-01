'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { Cpu, Layers, Server, Smartphone, ArrowRight } from 'lucide-react';

// Every tool and project below comes from the stacks in Work.tsx.
// If a tool isn't in a project's stack there, it doesn't belong here.

const SKILLS = [
  {
    icon: Layers,
    title: 'Full-stack web apps',
    body: 'Marketplaces and SaaS owned end to end: schema, auth, UI and deployment. Plus marketing sites for two insurance brokerages, designed and launched.',
    tech: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Supabase', 'Tailwind CSS'],
    proof: [
      { name: 'Keyat',                     slug: 'keyat' },
      { name: 'PolicyBridge',              slug: 'policybridge' },
      { name: 'Paragon Insurance Brokers', slug: 'paragon' },
      { name: 'Alfa First Projects',       slug: 'alfa-first' },
    ],
  },
  {
    icon: Server,
    title: 'Backend and documents',
    body: 'Multi-tenant data models, role-based access, and PDF documents generated on the server.',
    tech: ['Node.js', 'PostgreSQL', 'Redis', 'Puppeteer'],
    proof: [{ name: 'PolicyBridge', slug: 'policybridge' }],
  },
  {
    icon: Cpu,
    title: 'AI and retrieval (RAG)',
    body: 'A full pipeline built from scratch: scrape, chunk, embed, retrieve, and answer with cited sources.',
    tech: ['Python', 'FastAPI', 'pgvector', 'Gemini', 'Groq'],
    proof: [{ name: 'Ragify', slug: 'ragify' }],
  },
  {
    icon: Smartphone,
    title: 'Android apps',
    body: 'A shipped React Native app using native audio playback and media library access.',
    tech: ['React Native', 'Expo SDK 54', 'expo-av', 'expo-media-library'],
    proof: [{ name: 'BlackDice', slug: 'blackdice' }],
  },
];

const APPROACHES = [
  { title: 'Ship real things',   body: 'Every project I touch goes live. No abandoned demos, no endless iterations in dev.' },
  { title: 'Production mindset', body: 'Authentication, role-based access and audit logging are part of the build, not afterthoughts.' },
  { title: 'Self-directed',      body: 'Quick to pick up new tools, and I learn by building and shipping.' },
];

// Same palette as Hero, Header, Work and Contact: Botswana flag sky blue, black, white.
const SKILLS_CSS = `
  #skills {
    --sky: #75AADB;
    background: #fff; color: #000; border-top: 2px solid #000;
    font-family: 'Archivo', var(--ff-body), system-ui, sans-serif;
  }
  #skills ::selection { background: #000; color: #fff; }
  #skills a:focus-visible { outline: 3px solid #000; outline-offset: 3px; border-radius: 4px; }

  #skills .sk-h { margin: 0; font-weight: 800; color: #000; font-variation-settings: 'wdth' 62; letter-spacing: -0.01em; line-height: 0.9; }
  #skills .sk-h1 { font-size: clamp(3rem, 7.5vw, 5.5rem); }
  #skills .sk-h3 { font-size: 1.9rem; line-height: 0.95; }
  #skills .sk-head { border-bottom: 2px solid #000; padding-bottom: 28px; }
  #skills .sk-lede { margin: 0; max-width: 40ch; font-size: 1.05rem; line-height: 1.5; font-weight: 500; text-wrap: pretty; }
  #skills .sk-copy { margin: 0; font-size: 1rem; line-height: 1.6; font-weight: 500; color: #1d2933; max-width: 52ch; text-wrap: pretty; }

  #skills .sk-row { display: grid; grid-template-columns: 1fr; gap: 18px; padding: 28px 0; border-top: 2px solid #000; }
  #skills .sk-row:first-child { border-top: 0; }
  #skills .sk-row:last-child { border-bottom: 2px solid #000; }
  @media (min-width: 1024px) {
    #skills .sk-row { grid-template-columns: 4fr 5fr 3fr; gap: 40px; padding: 36px 0; align-items: start; }
  }

  #skills .sk-tile { display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 40px; height: 40px; border-radius: 4px; background: #000; color: #fff; }

  #skills .sk-chip { padding: 4px 11px; border-radius: 4px; font-size: 0.78rem; font-weight: 700; line-height: 1.4; color: #000; background: #fff; border: 1.5px solid #000; }

  #skills .sk-proof-label { margin: 0 0 4px; font-size: 0.85rem; font-weight: 700; }
  #skills .sk-proof a {
    display: inline-flex; align-items: center; gap: 4px; min-height: 44px;
    font-size: 0.95rem; font-weight: 700; color: #000; text-decoration: underline;
    text-decoration-color: transparent; text-underline-offset: 5px; text-decoration-thickness: 2px;
    transition: text-decoration-color .15s;
  }
  #skills .sk-proof a svg { transition: transform .15s; }
  #skills .sk-proof a:hover { text-decoration-color: #000; }
  #skills .sk-proof a:hover svg { transform: translateX(2px); }

  #skills .sk-foot { margin: 0 0 56px; padding-top: 16px; font-size: 0.9rem; font-weight: 600; color: #1d2933; }

  /* How I work: the flag's black band, with white edges like the hero strip. */
  #skills .sk-band { background: #000; color: #fff; border: 2px solid #000; border-radius: 4px; padding: 32px; }
  @media (min-width: 1024px) { #skills .sk-band { padding: 40px; } }
  #skills .sk-band h3 { color: #fff; }
  #skills .sk-band h4 { margin: 0 0 6px; font-size: 1.05rem; font-weight: 700; color: #fff; }
  #skills .sk-band p { margin: 0; font-size: 0.95rem; line-height: 1.6; font-weight: 500; color: rgba(255,255,255,0.8); }
  #skills .sk-sq { margin-top: 8px; width: 8px; height: 8px; background: var(--sky); flex-shrink: 0; }

  @media (prefers-reduced-motion: reduce) {
    #skills .sk-proof a svg { transition: none; }
    #skills .sk-proof a:hover svg { transform: none; }
  }
`;

export default function Skills() {
  const reduced = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial:     { opacity: 0, y: reduced ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport:    { once: true, margin: '-60px' },
    transition:  { duration: reduced ? 0 : 0.5, delay: reduced ? 0 : delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section id="skills">
      <style>{SKILLS_CSS}</style>

      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-20 lg:py-28">

        {/* Header */}
        <motion.div {...reveal()} className="sk-head mb-4 lg:mb-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
          <h2 className="sk-h sk-h1 lg:col-span-8">What I build, and where it&rsquo;s running.</h2>
          <p className="sk-lede lg:col-span-4">
            Each tool listed here is in the stack of a project on this page. Follow the link to see it in use.
          </p>
        </motion.div>

        {/* Capability ledger: one list, not a grid of identical cards */}
        <motion.div {...reveal(0.05)}>
          {SKILLS.map(({ icon: Icon, title, body, tech, proof }) => (
            <div key={title} className="sk-row">
              <div className="flex items-center gap-4">
                <span className="sk-tile" aria-hidden><Icon size={19} /></span>
                <h3 className="sk-h sk-h3">{title}</h3>
              </div>

              <div>
                <p className="sk-copy" style={{ marginBottom: 16 }}>{body}</p>
                <ul className="list-none m-0 p-0 flex flex-wrap gap-2">
                  {tech.map(t => <li key={t} className="sk-chip">{t}</li>)}
                </ul>
              </div>

              <div className="sk-proof">
                <p className="sk-proof-label">Used in</p>
                <ul className="list-none m-0 p-0">
                  {proof.map(p => (
                    <li key={p.slug}>
                      <a href={`/projects/${p.slug}`}>
                        {p.name}
                        <ArrowRight size={14} aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </motion.div>

        <p className="sk-foot">Deployed on Vercel, Render and EAS Build.</p>

        {/* How I work */}
        <motion.div {...reveal()}>
          <div className="sk-band">
            <h3 className="sk-h sk-h3" style={{ marginBottom: 28 }}>How I work</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {APPROACHES.map(a => (
                <div key={a.title} className="flex items-start gap-3">
                  <span aria-hidden className="sk-sq" />
                  <div>
                    <h4>{a.title}</h4>
                    <p>{a.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}