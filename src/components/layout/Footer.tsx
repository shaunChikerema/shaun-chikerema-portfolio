'use client';
import { Github, Linkedin, Mail } from 'lucide-react';
import { EMAIL, MAILTO_HREF } from '@/lib/site-config';
import { scrollToId } from '@/lib/scroll';

const LINKS = [
  { label: 'Work',    href: '#work' },
  { label: 'Skills',  href: '#skills' },
  { label: 'Contact', href: '#contact' },
];
const SOCIALS = [
  { icon: Github,   href: 'https://github.com/shaunChikerema',      label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/shaunchikerema', label: 'LinkedIn' },
  // Goes to the contact section, not mailto: on a computer with no mail app a mailto: click does nothing.
  // The Contact section has the form and a Copy button, and the address below is plain text people can select.
  { icon: Mail,     href: '#contact',                               label: 'Email me' },
];

// Same palette as the other sections. The footer is the flag's black band:
// white edge on top (below the sky-blue Contact), black field, white text.
const FOOTER_CSS = `
  #site-footer {
    --sky: #75AADB;
    position: relative; overflow: hidden;
    background: #000; color: #fff; border-top: 7px solid #fff;
    font-family: 'Archivo', var(--ff-body), system-ui, sans-serif;
  }
  #site-footer ::selection { background: #fff; color: #000; }
  #site-footer a:focus-visible { outline: 3px solid var(--sky); outline-offset: 3px; border-radius: 4px; }

  /* The name measures about 5.7em in this face, so 16.5vw keeps it inside the viewport at every width. */
  #site-footer .ft-mark {
    position: absolute; left: 50%; bottom: -0.12em; transform: translateX(-50%);
    font-weight: 800; font-variation-settings: 'wdth' 62; letter-spacing: -0.01em; line-height: 0.85;
    font-size: clamp(3.5rem, 16.5vw, 17rem); color: rgba(255,255,255,0.07);
    white-space: nowrap; pointer-events: none; user-select: none;
  }

  #site-footer .ft-inner { position: relative; }
  #site-footer .ft-top { border-bottom: 2px solid #fff; }

  #site-footer .ft-logo {
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    width: 40px; height: 40px; border-radius: 4px; background: var(--sky); color: #000;
    font-size: 1.05rem; font-weight: 800; font-variation-settings: 'wdth' 75; letter-spacing: 0;
  }
  #site-footer .ft-name { margin: 0; font-size: 1.05rem; font-weight: 800; line-height: 1.2; }
  #site-footer .ft-role { margin: 0; font-size: 0.85rem; font-weight: 500; color: rgba(255,255,255,0.75); }

  #site-footer .ft-link {
    display: inline-flex; align-items: center; min-height: 44px;
    color: #fff; font-size: 1rem; font-weight: 700; text-decoration: underline;
    text-decoration-color: transparent; text-underline-offset: 5px; text-decoration-thickness: 2px;
    transition: text-decoration-color .15s, color .15s;
  }
  #site-footer .ft-link:hover { color: var(--sky); text-decoration-color: var(--sky); }

  #site-footer .ft-icon {
    display: flex; align-items: center; justify-content: center; width: 44px; height: 44px;
    border-radius: 999px; border: 2px solid #fff; color: #fff; transition: background .15s, color .15s;
  }
  #site-footer .ft-icon:hover { background: #fff; color: #000; }

  #site-footer .ft-small { margin: 0; font-size: 0.85rem; font-weight: 500; color: rgba(255,255,255,0.75); }
  #site-footer a.ft-small:hover { color: #fff; text-decoration: underline; text-underline-offset: 4px; }
`;

export default function Footer() {
  const scroll = (href: string) => scrollToId(href.replace('#', ''));

  return (
    <footer id="site-footer">
      <style>{FOOTER_CSS}</style>

      {/* Large faded wordmark, same condensed face as the hero name */}
      <div aria-hidden className="ft-mark">Shaun Chikerema</div>

      <div className="ft-inner max-w-6xl mx-auto px-6 lg:px-10">
        <div className="ft-top flex flex-col md:flex-row md:items-center md:justify-between gap-7 py-10">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="ft-logo" aria-hidden>SC</span>
            <div>
              <p className="ft-name">Shaun Chikerema</p>
              <p className="ft-role">Software engineer · Available for remote work</p>
            </div>
          </div>

          {/* Nav */}
          <nav aria-label="Footer" className="flex gap-6">
            {LINKS.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={e => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  scroll(l.href);
                }}
                className="ft-link"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-2">
            {SOCIALS.map(({ icon: Icon, href, label }) => {
              const external = href.startsWith('http');
              const internal = href.startsWith('#');
              return (
                <a
                  key={href}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  onClick={internal ? e => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    scroll(href);
                  } : undefined}
                  aria-label={label}
                  className="ft-icon"
                >
                  <Icon size={17} aria-hidden />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-5">
          <p className="ft-small">© {new Date().getFullYear()} Shaun Chikerema. All rights reserved.</p>
          <a href={MAILTO_HREF} className="ft-small">{EMAIL}</a>
        </div>
      </div>
    </footer>
  );
}