import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Trash2 } from 'lucide-react';

export default function WatchlistSection({ watchlist = [], setWatchlist, onQuickAnalyze }) {
  const [search, setSearch] = useState('');

  const filteredWatchlist = watchlist.filter(item => {
    const term = search.toLowerCase();
    const t = item.ticker ? item.ticker.toLowerCase() : '';
    const n = item.name ? item.name.toLowerCase() : '';
    return t.includes(term) || n.includes(term);
  });

  return (
    <section style={{ minHeight: '100vh', padding: '140px 48px', color: 'var(--text-100)', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
        <h1 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '36px', fontWeight: 600 }}>Watchlist</h1>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'rgba(var(--text-rgb),0.4)', pointerEvents: 'none' }} />
            <input 
              type="text" 
              placeholder="Filter watchlist..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ background: 'rgba(var(--text-rgb),0.05)', border: '1px solid rgba(var(--text-rgb),0.1)', borderRadius: '8px', padding: '10px 16px 10px 36px', color: 'var(--text-100)', fontFamily: 'IBM Plex Sans, sans-serif' }} 
            />
          </div>
        </div>
      </div>

      <div style={{ border: '1px solid rgba(var(--text-rgb),0.05)', borderRadius: '16px', overflow: 'hidden' }}>
        {filteredWatchlist.length === 0 && (
          <div style={{ padding: '48px', textAlign: 'center', color: 'rgba(var(--text-rgb),0.5)', fontFamily: 'IBM Plex Sans, sans-serif' }}>
            {watchlist.length === 0 ? 'Your watchlist is empty. Search and analyze a company to begin.' : 'No companies match your search.'}
          </div>
        )}
        {filteredWatchlist.map((item, i) => (
          <motion.div 
            key={item.ticker}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr 1fr', padding: '24px', borderBottom: '1px solid rgba(var(--text-rgb),0.05)', background: 'rgba(var(--text-rgb),0.02)', alignItems: 'center' }}
          >
            <div>
              <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '18px', fontWeight: 600, marginBottom: '4px' }}>{item.ticker}</div>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px', color: 'rgba(var(--text-rgb),0.4)' }}>{item.name}</div>
            </div>
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '16px' }}>{item.price}</div>
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '14px', color: item.change.startsWith('+') ? '#10B981' : '#EF4444' }}>{item.change}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '4px', background: item.rating.includes('BUY') ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)', color: item.rating.includes('BUY') ? '#10B981' : '#F59E0B', fontFamily: 'IBM Plex Sans, sans-serif', fontWeight: 600 }}>{item.rating}</span>
              <span style={{ fontSize: '12px', color: 'rgba(var(--text-rgb),0.4)', fontFamily: 'IBM Plex Mono, monospace' }}>{item.conf}% Conf</span>
            </div>
            <div style={{ textAlign: 'right', display: 'flex', gap: '8px', justifyContent: 'flex-end', alignItems: 'center' }}>
              <button 
                onClick={() => onQuickAnalyze && onQuickAnalyze(item.ticker)}
                style={{ background: 'transparent', border: '1px solid rgba(124,58,237,0.5)', color: '#7C3AED', padding: '6px 16px', borderRadius: '20px', cursor: 'pointer', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px', transition: 'all 0.2s ease' }}
                onMouseEnter={e => e.target.style.background = 'rgba(124,58,237,0.1)'}
                onMouseLeave={e => e.target.style.background = 'transparent'}
              >
                Quick Analyze
              </button>
              <button 
                onClick={() => setWatchlist && setWatchlist(prev => prev.filter(w => w.ticker !== item.ticker))}
                style={{ background: 'transparent', border: '1px solid rgba(239,68,68,0.5)', color: '#EF4444', padding: '6px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease' }}
                onMouseEnter={e => e.target.style.background = 'rgba(239,68,68,0.1)'}
                onMouseLeave={e => e.target.style.background = 'transparent'}
                title="Remove from Watchlist"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
