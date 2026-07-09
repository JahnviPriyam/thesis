import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function MarketsSection({ researchData }) {
  const container = useRef();

  useEffect(() => {
    if (container.current) {
      container.current.innerHTML = '';
      const script = document.createElement('script');
      script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
      script.type = 'text/javascript';
      script.async = true;
      script.innerHTML = JSON.stringify({
        "autosize": true,
        "symbol": researchData?.ticker || 'SPY',
        "interval": "D",
        "timezone": "Etc/UTC",
        "theme": "dark",
        "style": "1",
        "locale": "en",
        "enable_publishing": false,
        "backgroundColor": "rgba(15, 15, 15, 1)",
        "gridColor": "rgba(255, 255, 255, 0.06)",
        "hide_top_toolbar": true,
        "hide_legend": false,
        "save_image": false,
        "support_host": "https://www.tradingview.com"
      });
      container.current.appendChild(script);
    }
  }, [researchData]);
  return (
    <section style={{ minHeight: '100vh', padding: '140px 48px', color: 'var(--text-100)', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '36px', fontWeight: 600, marginBottom: '48px' }}>Markets</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '48px' }}>
        {['S&P 500', 'NASDAQ', 'DOW JONES'].map((idx, i) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{ padding: '24px', background: 'rgba(var(--text-rgb),0.02)', border: '1px solid rgba(var(--text-rgb),0.05)', borderRadius: '16px' }}
          >
            <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '14px', color: 'rgba(var(--text-rgb),0.5)', marginBottom: '8px' }}>{idx}</div>
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '28px', fontWeight: 500, marginBottom: '8px' }}>{['5,432.10', '17,890.50', '39,120.40'][i]}</div>
            <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '14px', color: '#10B981' }}>+1.2%</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div style={{ background: 'rgba(var(--text-rgb),0.02)', border: '1px solid rgba(var(--text-rgb),0.05)', borderRadius: '16px', padding: '32px', minHeight: '400px' }}>
          <h3 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '16px', marginBottom: '24px' }}>
            {researchData ? `${researchData.ticker} Chart` : 'Market Overview'}
          </h3>
          <div 
            className="tradingview-widget-container" 
            ref={container} 
            style={{ height: 'calc(100% - 48px)', width: '100%', borderRadius: '8px', overflow: 'hidden' }}
          >
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ background: 'rgba(var(--text-rgb),0.02)', border: '1px solid rgba(var(--text-rgb),0.05)', borderRadius: '16px', padding: '32px', flex: 1 }}>
            <h3 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '16px', marginBottom: '24px' }}>Top AI Picks</h3>
            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {['CRWD', 'PLTR', 'ARM'].map(t => (
                <div key={t} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(var(--text-rgb),0.05)', paddingBottom: '12px' }}>
                  <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }}>{t}</span>
                  <span style={{ color: '#10B981', fontFamily: 'IBM Plex Mono, monospace' }}>+4.5%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
