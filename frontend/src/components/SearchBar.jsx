import { useState, useEffect, useRef } from 'react';

const EXAMPLES = ['Apple', 'NVIDIA', 'Tesla', 'Microsoft', 'Amazon'];
const MOCK_TICKERS = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corp.' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'NVO', name: 'Novo Nordisk' },
  { symbol: 'NVR', name: 'NVR Inc.' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.' }
];

export default function SearchBar({ onAnalyzeHover, onTyping, onAnalyze, isLoading }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const wrapRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) setRecentSearches(JSON.parse(saved));
    
    const handleClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (val) => {
    if (!val.trim()) return;
    const newRecent = [val, ...recentSearches.filter(s => s !== val)].slice(0, 5);
    setRecentSearches(newRecent);
    localStorage.setItem('recentSearches', JSON.stringify(newRecent));
    setFocused(false);
    setValue(val);
    if (onAnalyze) onAnalyze(val);
  };

  return (
    <div style={{ maxWidth: '520px', width: '100%', position: 'relative' }} ref={wrapRef}>
      <div className="search-wrap">
        {/* Search icon */}
        <div style={{
          position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
          zIndex: 2, pointerEvents: 'none',
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="6" cy="6" r="4.5"
              stroke={focused ? 'rgba(124,58,237,0.45)' : 'rgba(var(--text-rgb),0.18)'}
              strokeWidth="1.1"
              style={{ transition: 'stroke 0.3s ease' }}
            />
            <line x1="9.5" y1="9.5" x2="12.5" y2="12.5"
              stroke={focused ? 'rgba(124,58,237,0.45)' : 'rgba(var(--text-rgb),0.18)'}
              strokeWidth="1.1" strokeLinecap="round"
              style={{ transition: 'stroke 0.3s ease' }}
            />
          </svg>
        </div>

        <input
          id="company-search"
          className="search-input"
          type="text"
          placeholder='Search Apple, NVIDIA, TSLA, "AI Chips", or "Quantum Computing"'
          value={value}
          disabled={isLoading}
          onChange={e => {
            setValue(e.target.value);
            if (onTyping) onTyping(e.target.value.length);
          }}
          onFocus={() => setFocused(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && value.trim()) handleSearch(value);
          }}
          style={{ paddingLeft: '40px' }}
        />

        <button
          id="analyze-btn"
          className="search-btn"
          disabled={isLoading || !value.trim()}
          onMouseEnter={() => onAnalyzeHover?.(true)}
          onMouseLeave={() => onAnalyzeHover?.(false)}
          onClick={() => { if(value.trim()) handleSearch(value); }}
          style={{
            boxShadow: value.trim() ? '0 4px 14px rgba(124,58,237,0.4)' : 'none',
            transition: 'all 0.2s ease',
            transform: `translateY(-50%) ${focused ? 'scale(1.02)' : 'scale(1)'}`
          }}
        >
          {isLoading ? 'Analyzing...' : 'Analyze'}
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M2 9 L9 2 M5 2 H9 V6" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      
      {focused && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 8px)', left: 0, right: 0,
          background: 'rgba(15,15,15,0.85)', border: '1px solid rgba(124,58,237,0.3)',
          borderRadius: '12px', padding: '12px 0', zIndex: 100,
          backdropFilter: 'blur(16px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          animation: 'fadeIn 0.2s ease',
        }}>
          {value.trim() ? (
             MOCK_TICKERS.filter(t => t.symbol.toLowerCase().includes(value.toLowerCase()) || t.name.toLowerCase().includes(value.toLowerCase())).map(t => (
               <div key={t.symbol} 
                 onMouseDown={() => handleSearch(t.name)}
                 style={{ padding: '10px 16px', display: 'flex', justifyContent: 'space-between', cursor: 'pointer', borderBottom: '1px solid rgba(var(--text-rgb),0.05)' }}
                 onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(124,58,237,0.15)'}
                 onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
               >
                 <span style={{ color: 'var(--text-100)', fontSize: '13px', fontFamily: 'IBM Plex Sans' }}>{t.name}</span>
                 <span style={{ color: 'rgba(var(--text-rgb),0.4)', fontSize: '12px', fontFamily: 'IBM Plex Mono' }}>{t.symbol}</span>
               </div>
             ))
          ) : (
             <div style={{ padding: '0 16px' }}>
               {recentSearches.length > 0 && (
                 <>
                   <div style={{ fontSize: '10px', color: 'rgba(var(--text-rgb),0.4)', textTransform: 'uppercase', marginBottom: '8px' }}>Recent Searches</div>
                   {recentSearches.map(rs => (
                     <div key={rs} onMouseDown={() => handleSearch(rs)} style={{ padding: '8px 8px', margin: '0 -8px', borderRadius: '6px', color: 'rgba(var(--text-rgb),0.8)', fontSize: '13px', cursor: 'pointer' }}
                       onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(124,58,237,0.15)'}
                       onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                     >
                       <span style={{ marginRight: '8px', opacity: 0.5 }}>🕒</span> {rs}
                     </div>
                   ))}
                   <div style={{ height: '1px', background: 'rgba(var(--text-rgb),0.08)', margin: '8px 0' }}/>
                 </>
               )}
               <div style={{ fontSize: '10px', color: 'rgba(var(--text-rgb),0.4)', textTransform: 'uppercase', marginBottom: '8px', marginTop: '8px' }}>Trending</div>
               {['Quantum Computing', 'AI Chips', 'TSLA Autopilot'].map(ts => (
                 <div key={ts} onMouseDown={() => handleSearch(ts)} style={{ padding: '8px 8px', margin: '0 -8px', borderRadius: '6px', color: 'rgba(var(--text-rgb),0.8)', fontSize: '13px', cursor: 'pointer' }}
                   onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(124,58,237,0.15)'}
                   onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                 >
                   <span style={{ marginRight: '8px', color: 'rgba(124,58,237,0.8)' }}>🔥</span> {ts}
                 </div>
               ))}
             </div>
          )}
        </div>
      )}

      {/* Example chips */}
      <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
        <span style={{
          fontFamily: 'IBM Plex Sans, sans-serif',
          fontSize: '10.5px', color: 'rgba(var(--text-rgb),0.7)', letterSpacing: '0.04em',
        }}>
          Popular searches
        </span>
        {EXAMPLES.map(ex => (
          <button
            key={ex}
            id={`chip-${ex.toLowerCase()}`}
            className="chip"
            onClick={() => setValue(ex)}
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}
