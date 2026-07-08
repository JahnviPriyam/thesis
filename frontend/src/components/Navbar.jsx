import { useState, useEffect, useRef } from 'react';

const NAV_LINKS = ['Research', 'Watchlist', 'Markets', 'How it works'];

export default function Navbar({ activeTab, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRefs = useRef([]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn, { passive: true });
    // Initial position setup
    setTimeout(updateIndicator, 100);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const updateIndicator = () => {
    const currentTab = hovered || activeTab;
    const index = NAV_LINKS.indexOf(currentTab);
    if (index !== -1 && navRefs.current[index]) {
      const el = navRefs.current[index];
      setIndicatorStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        opacity: (hovered && hovered !== activeTab) ? 0.6 : 1,
      });
    } else {
      setIndicatorStyle(prev => ({ ...prev, opacity: 0 }));
    }
  };

  useEffect(() => {
    updateIndicator();
  }, [activeTab, hovered]);

  return (
    <nav
      className="glass-nav"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        borderBottom: `1px solid ${scrolled ? 'rgba(var(--text-rgb),0.048)' : 'transparent'}`,
        transition: 'border-color 0.5s ease',
        animation: 'fadeDown 0.8s ease both',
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
            <circle cx="18" cy="7.5" r="1.2" fill="rgba(var(--text-rgb),0.35)" />
            <circle cx="16.5" cy="17" r="1.2" fill="rgba(124,58,237,0.55)" />
            <circle cx="5.5" cy="17" r="1.2" fill="rgba(var(--text-rgb),0.35)" />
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
            letterSpacing: '0.15em', color: 'var(--text-100)',
          }}>
            THESIS
          </span>
        </div>

        {/* Nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px', position: 'relative' }}>
          {NAV_LINKS.map((link, index) => {
            const isActive = activeTab === link;
            const isHovered = hovered === link;
            return (
            <a
              key={link}
              ref={el => navRefs.current[index] = el}
              href="#"
              onClick={(e) => { e.preventDefault(); onNavigate && onNavigate(link); }}
              onMouseEnter={() => setHovered(link)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: 'relative',
                fontFamily: 'IBM Plex Sans, sans-serif',
                fontSize: '13px', fontWeight: 500,
                letterSpacing: '0.01em',
                color: isActive ? 'white' : 'rgba(var(--text-rgb),0.65)',
                opacity: (hovered && !isHovered && !isActive) ? 0.4 : 1,
                textDecoration: 'none',
                padding: '4px 0',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              {link}
            </a>
            );
          })}
          {/* Shared Sliding Indicator */}
          <span style={{
            position: 'absolute', bottom: -4,
            left: indicatorStyle.left,
            width: indicatorStyle.width,
            height: '2px', borderRadius: '2px',
            background: 'var(--accent)',
            opacity: indicatorStyle.opacity,
            boxShadow: indicatorStyle.opacity > 0 ? '0 0 8px rgba(124,58,237,0.8)' : 'none',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            pointerEvents: 'none',
          }} />
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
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
      </div>
    </nav>
  );
}
