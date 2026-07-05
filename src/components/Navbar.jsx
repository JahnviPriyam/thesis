import { useState, useEffect } from 'react';

const NAV_LINKS = ['Research', 'Watchlist', 'Markets', 'How it works', 'Pricing'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav
      className="glass-nav"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.048)' : 'transparent'}`,
        transition: 'border-color 0.5s ease',
      }}
    >
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 48px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '60px',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', flexShrink: 0 }}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="11" cy="11" r="10" stroke="rgba(124,58,237,0.30)" strokeWidth="0.6" />
            <circle cx="11" cy="11" r="6.5" stroke="rgba(124,58,237,0.18)" strokeWidth="0.5" />
            <circle cx="11" cy="3.5" r="1.4" fill="rgba(124,58,237,0.80)" />
            <circle cx="18" cy="7.5" r="1.2" fill="rgba(255,255,255,0.35)" />
            <circle cx="16.5" cy="17" r="1.2" fill="rgba(124,58,237,0.55)" />
            <circle cx="5.5" cy="17" r="1.2" fill="rgba(255,255,255,0.35)" />
            <circle cx="4" cy="7.5" r="1.2" fill="rgba(124,58,237,0.55)" />
            <circle cx="11" cy="11" r="1.6" fill="rgba(124,58,237,0.88)" />
            <line x1="11" y1="3.5" x2="18" y2="7.5" stroke="rgba(124,58,237,0.18)" strokeWidth="0.5" />
            <line x1="18" y1="7.5" x2="16.5" y2="17" stroke="rgba(124,58,237,0.18)" strokeWidth="0.5" />
            <line x1="16.5" y1="17" x2="5.5" y2="17" stroke="rgba(124,58,237,0.18)" strokeWidth="0.5" />
            <line x1="5.5" y1="17" x2="4" y2="7.5" stroke="rgba(124,58,237,0.18)" strokeWidth="0.5" />
            <line x1="4" y1="7.5" x2="11" y2="3.5" stroke="rgba(124,58,237,0.18)" strokeWidth="0.5" />
            <line x1="11" y1="3.5" x2="11" y2="11" stroke="rgba(124,58,237,0.22)" strokeWidth="0.5" />
            <line x1="18" y1="7.5" x2="11" y2="11" stroke="rgba(124,58,237,0.22)" strokeWidth="0.5" />
            <line x1="16.5" y1="17" x2="11" y2="11" stroke="rgba(124,58,237,0.22)" strokeWidth="0.5" />
            <line x1="5.5" y1="17" x2="11" y2="11" stroke="rgba(124,58,237,0.22)" strokeWidth="0.5" />
            <line x1="4" y1="7.5" x2="11" y2="11" stroke="rgba(124,58,237,0.22)" strokeWidth="0.5" />
          </svg>
          <span style={{
            fontFamily: 'IBM Plex Sans, sans-serif',
            fontSize: '14px', fontWeight: 600,
            letterSpacing: '0.15em', color: 'white',
          }}>
            THESIS
          </span>
        </div>

        {/* Nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          {NAV_LINKS.map(link => (
            <a
              key={link}
              href="#"
              onMouseEnter={() => setHovered(link)}
              onMouseLeave={() => setHovered(null)}
              style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                fontSize: '13px', fontWeight: 400,
                letterSpacing: '0.01em',
                color: hovered === link ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.32)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button
          id="nav-cta"
          className="btn-ghost"
          style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          Request Access
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 8 L8 2 M4 2 H8 V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
