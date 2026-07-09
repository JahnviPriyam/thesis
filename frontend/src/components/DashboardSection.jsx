import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, TrendingUp, TrendingDown, Clock, Activity, BarChart3, Fingerprint, ExternalLink, Star } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 15 } }
};

// Animated Number Component
function AnimatedNumber({ value }) {
  // If it's a number-like string with a % or $ we could animate it.
  // For simplicity and robustness, we just render it directly for now, 
  // relying on framer-motion container fade-up for the premium feel.
  return <span>{value}</span>;
}

export default function DashboardSection({ data, watchlist, setWatchlist }) {
  const [showNotification, setShowNotification] = useState(false);
  const inWatchlist = data ? watchlist.some(item => item.ticker === data.ticker) : false;

  const handleAddWatchlist = () => {
    if (!data) return;
    if (inWatchlist) {
      setWatchlist(prev => prev.filter(item => item.ticker !== data.ticker));
      return;
    }
    const newItem = {
      ticker: data.ticker,
      name: data.company,
      price: data.price,
      change: '+1.5%',
      rating: data.recommendation,
      conf: data.confidence
    };
    setWatchlist(prev => [...prev, newItem]);
  };

  if (!data) return null;

  return (
    <section id="dashboard-section" style={{ minHeight: '100vh', padding: '140px 48px 120px', background: 'transparent', color: 'var(--text-100)', position: 'relative', zIndex: 10 }}>
      <motion.div 
        variants={containerVariants} 
        initial="hidden" 
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        style={{ maxWidth: '1200px', margin: '0 auto' }}
      >
        
        {/* --- 1. Company Header --- */}
        <motion.div variants={itemVariants} style={{ marginBottom: '64px', borderBottom: '1px solid rgba(var(--text-rgb),0.06)', paddingBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <h1 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '48px', fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>
                {data.company}
              </h1>
              <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '20px', color: 'rgba(var(--text-rgb),0.4)', padding: '4px 12px', border: '1px solid rgba(var(--text-rgb),0.1)', borderRadius: '6px' }}>
                {data.ticker}
              </span>
            </div>
            <div style={{ position: 'relative' }}>
              <button 
                onClick={handleAddWatchlist}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px',
                  background: inWatchlist ? 'rgba(245,158,11,0.15)' : 'rgba(var(--text-rgb),0.05)',
                  border: `1px solid ${inWatchlist ? 'rgba(245,158,11,0.3)' : 'rgba(var(--text-rgb),0.1)'}`,
                  borderRadius: '8px', cursor: 'pointer',
                  color: inWatchlist ? '#F59E0B' : 'rgba(var(--text-rgb),0.8)',
                  fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '13px', fontWeight: 500,
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { if(!inWatchlist) e.currentTarget.style.background = 'rgba(var(--text-rgb),0.1)'; }}
                onMouseLeave={(e) => { if(!inWatchlist) e.currentTarget.style.background = 'rgba(var(--text-rgb),0.05)'; }}
              >
                <Star size={16} fill={inWatchlist ? '#F59E0B' : 'none'} color={inWatchlist ? '#F59E0B' : 'currentColor'} />
                {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px', fontFamily: 'IBM Plex Mono, monospace', fontSize: '14px', color: 'rgba(var(--text-rgb),0.6)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Activity size={16} /> {data.sector}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(var(--text-rgb),0.9)' }}>
              Current Price: <span style={{ fontSize: '18px', color: 'var(--text-100)' }}>{data.price}</span>
            </span>
          </div>
        </motion.div>

        {/* --- 2. Evidence Collected --- */}
        <motion.div variants={itemVariants} style={{ marginBottom: '64px' }}>
          <h2 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '14px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(124,58,237,0.9)', marginBottom: '24px' }}>
            Evidence Collected
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1px', background: 'rgba(var(--text-rgb),0.06)', border: '1px solid rgba(var(--text-rgb),0.06)', borderRadius: '12px', overflow: 'hidden', marginBottom: '32px' }}>
            {data.metrics.map((m, i) => (
              <div key={i} style={{ background: 'var(--bg-0)', padding: '24px' }}>
                <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px', color: 'rgba(var(--text-rgb),0.4)', marginBottom: '8px' }}>
                  {m.label}
                </div>
                <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '24px', fontWeight: 500, color: 'rgba(var(--text-rgb),0.95)' }}>
                  <AnimatedNumber value={m.value} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            {data.news.map((n, i) => (
              <div key={i} style={{ padding: '20px', border: '1px solid rgba(var(--text-rgb),0.08)', borderRadius: '12px', background: 'rgba(var(--text-rgb),0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontFamily: 'IBM Plex Mono, monospace', fontSize: '11px', color: 'rgba(var(--text-rgb),0.4)' }}>
                  <span>{n.source}</span>
                  <span>{n.date}</span>
                </div>
                <h3 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '15px', fontWeight: 400, color: 'rgba(var(--text-rgb),0.85)', lineHeight: 1.5, margin: 0 }}>
                  {n.title}
                </h3>
              </div>
            ))}
          </div>
        </motion.div>

        {/* --- 3. Research Process (Explainable AI Timeline) --- */}
        <motion.div variants={itemVariants} style={{ marginBottom: '64px', padding: '32px', border: '1px solid rgba(124,58,237,0.2)', borderRadius: '12px', background: 'linear-gradient(180deg, rgba(124,58,237,0.05) 0%, rgba(0,0,0,0) 100%)' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '14px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-100)', marginBottom: '24px' }}>
            <Fingerprint size={18} color="rgba(124,58,237,1)" />
            Research Process
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {["Company identified", "Market intelligence collected", "Financial metrics analyzed", "News evaluated", "Industry context compared", "Recommendation generated"].map((step, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 14px', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)', borderRadius: '20px', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '13px', color: 'rgba(var(--text-rgb),0.8)' }}>
                <CheckCircle2 size={14} color="rgba(124,58,237,1)" />
                {step}
              </div>
            ))}
          </div>
        </motion.div>

        {/* --- 4. Evidence Summary (Signals) --- */}
        <motion.div variants={itemVariants} style={{ marginBottom: '64px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          <div>
            <h3 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#10B981', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={16} /> Positive Signals
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {data.positiveSignals.map((sig, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '15px', color: 'rgba(var(--text-rgb),0.7)', lineHeight: 1.5 }}>
                  <CheckCircle2 size={18} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
                  {sig}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '13px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#EF4444', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingDown size={16} /> Negative Signals
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {data.negativeSignals.map((sig, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '15px', color: 'rgba(var(--text-rgb),0.7)', lineHeight: 1.5 }}>
                  <AlertTriangle size={18} color="#EF4444" style={{ flexShrink: 0, marginTop: '2px' }} />
                  {sig}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* --- 5. Thesis & Decision --- */}
        <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '64px', borderTop: '1px solid rgba(var(--text-rgb),0.06)', paddingTop: '64px' }}>
          {/* Thesis */}
          <div>
            <h2 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '24px', fontWeight: 500, color: 'var(--text-100)', marginBottom: '24px' }}>
              Investment Thesis
            </h2>
            <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '16px', fontWeight: 300, color: 'rgba(var(--text-rgb),0.65)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
              {data.thesis}
            </div>
            
            <div style={{ marginTop: '48px' }}>
              <h4 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--text-rgb),0.3)', marginBottom: '16px' }}>
                Sources
              </h4>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {data.sources.map((src, i) => (
                  <a key={i} href={`https://www.google.com/search?q=${encodeURIComponent(data.company + ' ' + src)}`} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'IBM Plex Mono, monospace', fontSize: '12px', color: 'rgba(var(--text-rgb),0.5)', padding: '6px 12px', background: 'rgba(var(--text-rgb),0.03)', borderRadius: '4px', border: '1px solid transparent', transition: 'all 0.2s ease' }} onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)'; e.currentTarget.style.color = 'rgba(var(--text-rgb),0.8)' }} onMouseLeave={e => { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.color = 'rgba(var(--text-rgb),0.5)' }}>
                    <ExternalLink size={12} /> {src}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Decision Card */}
          <div>
            <div style={{ position: 'sticky', top: '100px', background: 'rgba(var(--text-rgb),0.02)', border: '1px solid rgba(var(--text-rgb),0.1)', borderRadius: '16px', padding: '32px' }}>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--text-rgb),0.4)', marginBottom: '16px' }}>
                AI Recommendation
              </div>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '36px', fontWeight: 700, letterSpacing: '-0.02em', color: data.recommendation.includes('BUY') ? '#10B981' : data.recommendation.includes('SELL') ? '#EF4444' : '#F59E0B', marginBottom: '32px' }}>
                {data.recommendation}
              </div>

              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--text-rgb),0.4)', marginBottom: '12px' }}>
                Confidence Score
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '24px' }}>
                <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '48px', fontWeight: 400, color: 'var(--text-100)', lineHeight: 1 }}>
                  {data.confidence}
                </span>
                <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '24px', color: 'rgba(var(--text-rgb),0.4)' }}>
                  %
                </span>
              </div>

              <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', border: '1px solid rgba(var(--text-rgb),0.04)' }}>
                <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '11px', fontWeight: 600, letterSpacing: '0.05em', color: 'rgba(var(--text-rgb),0.5)', marginBottom: '12px', textTransform: 'uppercase' }}>
                  Generated Because:
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {data.confidenceExplanation.map((exp, i) => (
                    <li key={i} style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '13px', color: exp.includes('⚠') ? '#F59E0B' : 'rgba(var(--text-rgb),0.7)', lineHeight: 1.4 }}>
                      {exp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
