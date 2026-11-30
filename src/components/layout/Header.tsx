'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { scrollToId } from '@/lib/scroll';

const NAV = [
  { label: 'Home',    href: '#home' },
  { label: 'Work',    href: '#work' },
  { label: 'Skills',  href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

// Module-level so the scroll handler's identity is stable.
const IDS = NAV.map(n => n.href.replace('#', ''));

// The file must exist at public/shaun-chikerema-resume.pdf.
const CV_HREF = '/shaun-chikerema-resume.pdf';
const CV_FILENAME = 'Shaun_Chikerema_Resume.pdf';

// Same palette as Hero.tsx and Skills.tsx: Botswana flag blue, black and white.
// Keyboard focus lives in CSS (:focus-visible), so no onFocus/onBlur handlers are needed.
const HEADER_CSS = `
  .hd { font-family: 'Archivo', var(--ff-body), system-ui, sans-serif; color: #000; }
  .hd a:focus-visible, .hd button:focus-visible { outline: 3px solid #000; outline-offset: 2px; border-radius: 4px; }

  .hd-logo {
    display: flex; align-items: center; justify-content: center; width: 38px; height: 38px;
    background: #000; color: #fff; border-radius: 4px; flex-shrink: 0;
    font-weight: 800; font-size: 1.15rem; font-variation-settings: 'wdth' 62; letter-spacing: 0.01em;
  }
  .hd-name { font-weight: 800; font-size: 1.35rem; line-height: 1; font-variation-settings: 'wdth' 62; letter-spacing: -0.005em; }

  .hd-link {
    position: relative; padding: 10px 16px; font-size: 0.95rem; font-weight: 600;
    color: #33424f; text-decoration: none; transition: color .15s;
  }
  .hd-link:hover, .hd-link[aria-current="true"] { color: #000; }

  .hd-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer;
    background: #000; color: #fff; border: 2px solid #000; border-radius: 4px; text-decoration: none;
    font-weight: 700; font-size: 0.9rem; min-height: 44px; padding: 0 18px;
    transition: background .15s, color .15s;
  }
  .hd-btn:hover { background: #fff; color: #000; }

  .hd-drawer-link {
    display: flex; align-items: center; justify-content: space-between; min-height: 52px; padding: 0 14px;
    font-size: 1.15rem; font-weight: 700; text-decoration: none; color: #000; border-radius: 4px;
  }
  .hd-drawer-link[aria-current="true"] { background: #000; color: #fff; }
`;

export default function Header() {
  const [open,       setOpen]       = useState(false);
  const [active,     setActive]     = useState('home');
  const [navigating, setNavigating] = useState(false);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef  = useRef<HTMLDivElement>(null);
  const closeRef   = useRef<HTMLButtonElement>(null);

  const onScroll = useCallback(() => {
    if (navigating) return;
    const pos = window.scrollY + 110;
    let cur = IDS[0];
    for (let i = IDS.length - 1; i >= 0; i--) {
      const el = document.getElementById(IDS[i]);
      if (el && el.offsetTop <= pos) { cur = IDS[i]; break; }
    }
    setActive(cur);
  }, [navigating]);

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Drawer: Escape closes it, Tab stays inside it, focus moves in on open
  // and returns to the menu button on close.
  useEffect(() => {
    if (!open) return;
    const btn = menuBtnRef.current;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const f = drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      btn?.focus({ preventScroll: true });
    };
  }, [open]);

  const navigate = (href: string) => {
    const id = href.replace('#', '');
    setNavigating(true);
    setActive(id);
    setOpen(false);
    if (window.location.hash !== href) history.pushState(null, '', href);
    setTimeout(() => {
      scrollToId(id);
      setTimeout(() => setNavigating(false), 900);
    }, 60);
  };

  return (
    <div className="hd">
      <style>{HEADER_CSS}</style>

      <header className="fixed top-0 inset-x-0 z-50" style={{ background: '#fff', borderBottom: '2px solid #000' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10 flex items-center justify-between h-[68px]">

          {/* Logo */}
          <button onClick={() => navigate('#home')} className="flex items-center gap-3" aria-label="Home">
            <span className="hd-logo" aria-hidden>SC</span>
            <span className="hd-name hidden sm:block">Shaun Chikerema</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5" aria-label="Main">
            {NAV.map(({ label, href }) => {
              const isActive = active === href.replace('#', '');
              return (
                <a
                  key={href} href={href} className="hd-link"
                  aria-current={isActive ? 'true' : undefined}
                  onClick={e => { e.preventDefault(); navigate(href); }}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-line" aria-hidden
                      className="absolute left-4 right-4"
                      style={{ bottom: 2, height: 3, background: '#000' }}
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <a href={CV_HREF} download={CV_FILENAME} className="hd-btn">
              <Download size={16} aria-hidden /> Resume
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <a href={CV_HREF} download={CV_FILENAME} className="hd-btn" style={{ padding: '0 14px' }}>
              <Download size={15} aria-hidden /> Resume
            </a>
            <button
              ref={menuBtnRef}
              onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
              className="flex items-center justify-center" style={{ width: 44, height: 44, color: '#000' }}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 z-[60]" style={{ background: 'rgba(0,0,0,0.45)' }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              ref={drawerRef} role="dialog" aria-modal="true" aria-label="Menu"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="md:hidden fixed top-0 right-0 h-full w-72 z-[70] flex flex-col"
              style={{ background: '#fff', borderLeft: '2px solid #000' }}
            >
              <div className="flex items-center justify-between px-5 h-[68px]" style={{ borderBottom: '2px solid #000' }}>
                <span className="hd-name">Menu</span>
                <button ref={closeRef} onClick={() => setOpen(false)} aria-label="Close menu" className="flex items-center justify-center" style={{ width: 44, height: 44 }}>
                  <X size={22} />
                </button>
              </div>
              <nav className="flex-1 p-4 flex flex-col gap-1" aria-label="Main">
                {NAV.map(({ label, href }) => (
                  <a
                    key={href} href={href} className="hd-drawer-link"
                    aria-current={active === href.replace('#', '') ? 'true' : undefined}
                    onClick={e => { e.preventDefault(); navigate(href); }}
                  >
                    {label}
                  </a>
                ))}
              </nav>
              <div className="p-4 flex flex-col gap-3" style={{ borderTop: '2px solid #000' }}>
                <a href={CV_HREF} download={CV_FILENAME} className="hd-btn w-full">
                  <Download size={16} aria-hidden /> Download resume
                </a>
                <p style={{ margin: 0, textAlign: 'center', fontSize: '0.85rem', color: '#33424f' }}>
                  Available for remote work
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}