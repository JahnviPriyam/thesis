import { useState } from 'react';

const EXAMPLES = ['Apple', 'NVIDIA', 'Tesla', 'Microsoft', 'Amazon'];

export default function SearchBar({ onAnalyzeHover, onTyping, onAnalyze }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ maxWidth: '520px', width: '100%' }}>
      <div className="search-wrap">
        {/* Search icon */}
        <div style={{
          position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
          zIndex: 2, pointerEvents: 'none',
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="6" cy="6" r="4.5"
              stroke={focused ? 'rgba(124,58,237,0.45)' : 'rgba(255,255,255,0.18)'}
              strokeWidth="1.1"
              style={{ transition: 'stroke 0.3s ease' }}
            />
            <line x1="9.5" y1="9.5" x2="12.5" y2="12.5"
              stroke={focused ? 'rgba(124,58,237,0.45)' : 'rgba(255,255,255,0.18)'}
              strokeWidth="1.1" strokeLinecap="round"
              style={{ transition: 'stroke 0.3s ease' }}
            />
          </svg>
        </div>

        <input
          id="company-search"
          className="search-input"
          type="text"
          placeholder="Begin your investment thesis..."
          value={value}
          onChange={e => {
            setValue(e.target.value);
            if (onTyping) onTyping();
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && onAnalyze) onAnalyze();
          }}
          style={{ paddingLeft: '40px' }}
        />

        <button
          id="analyze-btn"
          className="search-btn"
          onMouseEnter={() => onAnalyzeHover?.(true)}
          onMouseLeave={() => onAnalyzeHover?.(false)}
          onClick={() => onAnalyze?.()}
        >
          Analyze
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M2 9 L9 2 M5 2 H9 V6" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Example chips */}
      <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
        <span style={{
          fontFamily: 'IBM Plex Sans, sans-serif',
          fontSize: '10.5px', color: 'rgba(255,255,255,0.18)', letterSpacing: '0.04em',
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
