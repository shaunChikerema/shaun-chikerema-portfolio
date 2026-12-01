'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, MapPin, Send, Copy, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type React from 'react';
import { EMAIL, MAILTO_HREF, PHONE_DISPLAY, WA_HREF } from '@/lib/site-config';

function WhatsAppIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

const METHODS = [
  { icon: Mail,         label: 'Email',    value: EMAIL,         note: 'Best for project discussions',      href: MAILTO_HREF, copy: true },
  { icon: WhatsAppIcon, label: 'WhatsApp', value: PHONE_DISPLAY, note: 'Direct messages and quick questions', href: WA_HREF, copy: false },
];

// Plain block, not a link: there's no real destination for it.
const LOCATION = { icon: MapPin, label: 'Location', value: 'Gaborone, Botswana', note: 'Remote roles and projects worldwide, CAT (UTC+2)' };

const TYPES = [
  'Full-time role', 'Contract or freelance role',
  'Full-Stack Web App', 'SaaS Platform', 'Real Estate Tech',
  'Insurance Tech', 'Mobile App', 'MVP Development',
  'Technical Consulting', 'Other',
];

type Status = 'idle' | 'success' | 'error';

// `hp_check` is a honeypot: hidden from people, tempting to bots. It is deliberately not named
// website/url, because browser autofill and password managers fill those and a real message would be dropped.
const EMPTY_FORM = { name: '', email: '', company: '', projectType: '', message: '', hp_check: '' };

// Same palette as Hero, Header and Work: Botswana flag sky blue, black, white.
const CONTACT_CSS = `
  #contact {
    --sky: #75AADB; --live: #3ECF8E;
    background: var(--sky); color: #000; border-top: 2px solid #000;
    font-family: 'Archivo', var(--ff-body), system-ui, sans-serif;
  }
  #contact ::selection { background: #000; color: #fff; }
  #contact a:focus-visible, #contact button:focus-visible { outline: 3px solid #000; outline-offset: 3px; border-radius: 4px; }

  #contact .ct-h { margin: 0; font-weight: 800; color: #000; font-variation-settings: 'wdth' 62; letter-spacing: -0.01em; line-height: 0.9; }
  #contact .ct-h1 { font-size: clamp(3.2rem, 9vw, 6.5rem); }
  #contact .ct-h3 { font-size: 1.9rem; line-height: 0.95; }
  #contact .ct-head { border-bottom: 2px solid #000; padding-bottom: 28px; }
  #contact .ct-lede { margin: 0; max-width: 40ch; font-size: 1.05rem; line-height: 1.5; font-weight: 500; }

  #contact .ct-card { border: 2px solid #000; border-radius: 4px; background: #fff; padding: 28px; }

  #contact .ct-row { display: flex; align-items: flex-start; gap: 14px; padding: 14px; border: 2px solid #000; border-radius: 4px; background: #fff; color: #000; text-decoration: none; transition: background .15s; }
  #contact a.ct-row:hover { background: var(--sky); }
  #contact .ct-copy { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; flex-shrink: 0; min-width: 72px; padding: 0 10px; border: 2px solid #000; border-radius: 4px; background: #fff; color: #000; cursor: pointer; font-family: inherit; font-size: 0.8rem; font-weight: 700; transition: background .15s; }
  #contact .ct-copy:hover { background: var(--sky); }
  #contact .ct-tile { display: flex; align-items: center; justify-content: center; flex-shrink: 0; width: 36px; height: 36px; border-radius: 4px; background: #000; color: #fff; }
  #contact .ct-row-label { margin: 0 0 2px; font-size: 0.95rem; font-weight: 700; }
  #contact .ct-row-value { margin: 0 0 2px; font-size: 1rem; font-weight: 600; overflow-wrap: anywhere; }
  #contact .ct-row-note  { margin: 0; font-size: 0.85rem; font-weight: 500; color: #33424f; }

  #contact .ct-note { display: flex; flex-direction: column; gap: 2px; padding: 16px; border-radius: 4px; background: #000; color: #fff; }
  #contact .ct-note b { display: inline-flex; align-items: center; gap: 10px; font-size: 0.95rem; }
  #contact .ct-note p { margin: 0; font-size: 0.85rem; color: rgba(255,255,255,0.75); }
  #contact .ct-dot { position: relative; width: 9px; height: 9px; border-radius: 50%; background: var(--live); }
  #contact .ct-dot::after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: var(--live); animation: ct-pulse 2.4s ease-out infinite; }
  @keyframes ct-pulse { 0% { transform: scale(1); opacity: .5; } 70%, 100% { transform: scale(2.8); opacity: 0; } }

  #contact .ct-label { display: block; margin-bottom: 6px; font-size: 0.9rem; font-weight: 700; }
  #contact .ct-field {
    display: block; width: 100%; min-height: 48px; padding: 10px 14px; border: 2px solid #000; border-radius: 4px;
    background: #fff; color: #000; font-family: inherit; font-size: 1rem; font-weight: 500;
  }
  #contact textarea.ct-field { resize: none; line-height: 1.5; }
  #contact .ct-field::placeholder { color: #5a6975; }
  #contact .ct-field:focus-visible { outline: 3px solid #000; outline-offset: 2px; }

  #contact .ct-submit {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%;
    min-height: 52px; padding: 0 26px; border: 2px solid #000; border-radius: 4px; cursor: pointer;
    background: #000; color: #fff; font-family: inherit; font-size: 1rem; font-weight: 700; transition: background .15s, color .15s;
  }
  #contact .ct-submit:hover:not(:disabled) { background: #fff; color: #000; }
  #contact .ct-submit:disabled { opacity: .55; cursor: default; }
  #contact .ct-again { background: none; border: 0; cursor: pointer; color: #000; font-family: inherit; font-size: 1rem; font-weight: 700; text-decoration: underline; text-underline-offset: 5px; text-decoration-thickness: 2px; min-height: 44px; }
  #contact .ct-error { margin: 0; text-align: center; font-size: 0.9rem; font-weight: 700; color: #a3001a; }

  @media (prefers-reduced-motion: reduce) {
    #contact .ct-dot::after { animation: none; display: none; }
  }
`;

export default function Contact() {
  const reduced = useReducedMotion();
  const [form, setForm]     = useState(EMPTY_FORM);
  const [busy, setBusy]     = useState(false);
  const [status, setStatus] = useState<Status>('idle');

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [e.target.id]: e.target.value }));

  const successRef = useRef<HTMLDivElement>(null);

  // Not every computer has a mail app, so a mailto: link can do nothing. This always gives the address.
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this email address:', EMAIL); // clipboard blocked: let them copy by hand
    }
  };

  // Move focus to the confirmation so keyboard and screen-reader users know it sent.
  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // native validation (required / type=email) has already run
    const { hp_check, ...payload } = form;
    if (hp_check) { setStatus('success'); setForm(EMPTY_FORM); return; } // honeypot tripped: drop silently
    setBusy(true);
    setStatus('idle');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setForm(EMPTY_FORM);
    } catch {
      setStatus('error');
    } finally {
      setBusy(false);
    }
  };

  const reveal = {
    initial:     { opacity: 0, y: reduced ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport:    { once: true, margin: '-60px' },
    transition:  { duration: reduced ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section id="contact">
      <style>{CONTACT_CSS}</style>

      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-20 lg:py-28">

        {/* Header */}
        <motion.div {...reveal} className="ct-head mb-12 lg:mb-14 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
          <h2 className="ct-h ct-h1 lg:col-span-8">Hiring, or have a project?</h2>
          <p className="ct-lede lg:col-span-4">Open to full-time, contract and freelance work. Based in Gaborone, working remotely worldwide.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Left: contact info */}
          <motion.div {...reveal} className="ct-card flex flex-col">
            <h3 className="ct-h ct-h3" style={{ marginBottom: 24 }}>Get in touch</h3>

            <div className="flex flex-col gap-3 mb-7">
              {METHODS.map(m => {
                const MIcon = m.icon;
                const external = m.href.startsWith('http');
                const rowEl = (
                  <a
                    key={m.label} href={m.href} className="ct-row" style={m.copy ? { flex: 1, minWidth: 0 } : undefined}
                    target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}
                  >
                    <span className="ct-tile"><MIcon className="w-4 h-4" /></span>
                    <div>
                      <p className="ct-row-label">{m.label}</p>
                      <p className="ct-row-value">{m.value}</p>
                      <p className="ct-row-note">{m.note}</p>
                    </div>
                  </a>
                );
                return m.copy ? (
                  <div key={m.label} className="flex items-stretch gap-2">
                    {rowEl}
                    <button type="button" onClick={copyEmail} className="ct-copy" aria-label="Copy email address">
                      {copied ? <Check className="w-4 h-4" aria-hidden /> : <Copy className="w-4 h-4" aria-hidden />}
                      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                ) : rowEl;
              })}

              <div className="ct-row">
                <span className="ct-tile"><LOCATION.icon className="w-4 h-4" aria-hidden /></span>
                <div>
                  <p className="ct-row-label">{LOCATION.label}</p>
                  <p className="ct-row-value">{LOCATION.value}</p>
                  <p className="ct-row-note">{LOCATION.note}</p>
                </div>
              </div>
            </div>

            <div className="ct-note mt-auto">
              <b><span className="ct-dot" aria-hidden />One business day response</b>
              <p>All messages, from recruiters and clients alike, answered within one business day.</p>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div {...reveal} className="ct-card flex flex-col">
            {status === 'success' ? (
              <motion.div
                ref={successRef} tabIndex={-1} role="status"
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center py-12 outline-none"
              >
                <span className="ct-tile mb-5" style={{ width: 48, height: 48 }}><Send className="w-5 h-5" aria-hidden /></span>
                <h3 className="ct-h ct-h3" style={{ marginBottom: 12 }}>Message sent</h3>
                <p style={{ margin: '0 0 16px', fontSize: '1rem', fontWeight: 500 }}>I&rsquo;ll get back to you within one business day.</p>
                <button onClick={() => setStatus('idle')} className="ct-again">Send another message</button>
              </motion.div>
            ) : (
              <>
                <h3 className="ct-h ct-h3" style={{ marginBottom: 4 }}>Send a message</h3>
                <p style={{ margin: '0 0 24px', fontSize: '0.95rem', fontWeight: 500, color: '#33424f' }}>Tell me about the role or project.</p>

                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="ct-label">Name *</label>
                      <input id="name" type="text" required value={form.name} onChange={onChange} className="ct-field" placeholder="John Doe" autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="email" className="ct-label">Email *</label>
                      <input id="email" type="email" required value={form.email} onChange={onChange} className="ct-field" placeholder="john@example.com" autoComplete="email" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="ct-label">Company</label>
                      <input id="company" type="text" value={form.company} onChange={onChange} className="ct-field" placeholder="Optional" autoComplete="organization" />
                    </div>
                    <div>
                      <label htmlFor="projectType" className="ct-label">What is this about? *</label>
                      <select id="projectType" required value={form.projectType} onChange={onChange} className="ct-field">
                        <option value="">Select one</option>
                        {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="ct-label">Message *</label>
                    <textarea
                      id="message" rows={5} required value={form.message} onChange={onChange} className="ct-field"
                      placeholder="Tell me about the role or project, the timeline, and anything else I should know..."
                    />
                  </div>

                  <button type="submit" disabled={busy} aria-busy={busy} className="ct-submit">
                    <Send className="w-4 h-4" aria-hidden />
                    {busy ? 'Sending...' : 'Send message'}
                  </button>

                  {/* Honeypot: off-screen, skipped by keyboard and screen readers */}
                  <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
                    <label htmlFor="hp_check">Leave this field empty</label>
                    <input id="hp_check" type="text" tabIndex={-1} autoComplete="off" value={form.hp_check ?? ''} onChange={onChange} />
                  </div>

                  {status === 'error' && (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} role="alert" className="ct-error">
                      Message not sent. Try again, or email me directly at <a href={MAILTO_HREF} style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}>{EMAIL}</a>.
                    </motion.p>
                  )}
                </form>
              </>
            )}
          </motion.div>
        </div>

      </div>
    </section>
  );
}