import { motion } from 'framer-motion';
import { Search, Plus } from 'lucide-react';

export default function WatchlistSection() {
  const watchlist = [
    { ticker: 'NVDA', name: 'NVIDIA Corporation', price: '$124.50', change: '+2.4%', rating: 'STRONG BUY', conf: 94 },
    { ticker: 'AAPL', name: 'Apple Inc.', price: '$189.20', change: '-0.3%', rating: 'HOLD', conf: 68 },
    { ticker: 'MSFT', name: 'Microsoft Corp.', price: '$415.10', change: '+1.1%', rating: 'BUY', conf: 82 },
  ];

  return (
    <section style={{ minHeight: '100vh', padding: '140px 48px', color: 'var(--text-100)', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
        <h1 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '36px', fontWeight: 600 }}>Watchlist</h1>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'rgba(var(--text-rgb),0.4)' }} />
            <input type="text" placeholder="Search..." style={{ background: 'rgba(var(--text-rgb),0.05)', border: '1px solid rgba(var(--text-rgb),0.1)', borderRadius: '8px', padding: '10px 16px 10px 36px', color: 'var(--text-100)', fontFamily: 'IBM Plex Sans, sans-serif' }} />
          </div>
          <button style={{ background: '#7C3AED', color: 'var(--text-100)', border: 'none', borderRadius: '8px', padding: '0 20px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontFamily: 'IBM Plex Sans, sans-serif' }}>
            <Plus size={16} /> Add
          </button>
        </div>
      </div>

      <div style={{ border: '1px solid rgba(var(--text-rgb),0.05)', borderRadius: '16px', overflow: 'hidden' }}>
        {watchlist.map((item, i) => (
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
            <div style={{ textAlign: 'right' }}>
              <button style={{ background: 'transparent', border: '1px solid rgba(124,58,237,0.5)', color: '#7C3AED', padding: '6px 16px', borderRadius: '20px', cursor: 'pointer', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px', transition: 'all 0.2s ease' }}
                onMouseEnter={e => e.target.style.background = 'rgba(124,58,237,0.1)'}
                onMouseLeave={e => e.target.style.background = 'transparent'}
              >
                Quick Analyze
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
