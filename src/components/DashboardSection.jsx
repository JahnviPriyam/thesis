import { useEffect, useRef, useState } from 'react';

// Price Chart without borders, integrated cleanly
const PRICE_PTS = [87, 93, 108, 103, 116, 124, 118, 132, 128, 140, 148, 138, 142, 152, 148, 156, 152, 160, 155, 162, 158, 165, 160, 168];
const LABELS = ['May 24', 'Jul 24', 'Sep 24', 'Nov 24', 'Jan 25', 'Mar 25', 'May 25'];

function PriceChart({ visible }) {
  const W = 600, H = 180;
  const min = Math.min(...PRICE_PTS) - 8;
  const max = Math.max(...PRICE_PTS) + 8;
  const toY = v => H - ((v - min) / (max - min)) * (H - 12) - 6;
  const toX = i => (i / (PRICE_PTS.length - 1)) * W;
  const pts = PRICE_PTS.map((v, i) => `${toX(i)},${toY(v)}`).join(' ');
  const areaPath = `M 0,${H} L ${PRICE_PTS.map((v, i) => `${toX(i)},${toY(v)}`).join(' L ')} L ${W},${H} Z`;
  return (
    <div style={{ marginTop: '32px' }}>
      <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ display: 'block' }}>
        <defs>
          <linearGradient id="chartFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(124,58,237,0.15)" />
            <stop offset="100%" stopColor="rgba(124,58,237,0)" />
          </linearGradient>
        </defs>
        {/* Grid lines */}
        {[40, 80, 120, 160].map(v => (
          <line key={v} x1="0" y1={toY(v)} x2={W} y2={toY(v)}
            stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="4 4" />
        ))}
        {/* Area fill */}
        <path d={areaPath} fill="url(#chartFill)" opacity={visible ? 1 : 0} style={{ transition: 'opacity 1s ease 0.5s' }} />
        {/* Line */}
        <polyline points={pts} fill="none" stroke="rgba(124,58,237,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Last dot */}
        <circle cx={toX(PRICE_PTS.length - 1)} cy={toY(PRICE_PTS[PRICE_PTS.length - 1])} r="3" fill="rgba(124,58,237,0.9)" />
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
        {LABELS.map(l => (
          <span key={l} style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '10px', color: 'rgba(255,255,255,0.3)' }}>{l}</span>
        ))}
      </div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div style={{
      height: '1px',
      background: 'rgba(255,255,255,0.06)',
      margin: '64px 0',
      width: '100%'
    }} />
  );
}

function SectionHeader({ title }) {
  return (
    <h3 style={{
      fontFamily: 'IBM Plex Sans, sans-serif',
      fontSize: '11px', fontWeight: 600,
      letterSpacing: '0.15em', textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.3)',
      marginBottom: '24px'
    }}>
      {title}
    </h3>
  );
}

export default function DashboardSection() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.05 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const fade = d => ({
    opacity: vis ? 1 : 0,
    transform: vis ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) ${d}s, transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) ${d}s`,
  });

  return (
    <section ref={ref} style={{ background: 'var(--bg-0)', position: 'relative', zIndex: 2, paddingBottom: '120px' }}>
      <div className="noise-overlay" style={{ zIndex: 0 }} />
      <div style={{ height: '1px', background: 'rgba(255,255,255,0.05)' }} />

      {/* Main Editorial Container */}
      <div style={{
        maxWidth: '840px',
        margin: '0 auto',
        padding: '100px 48px 0',
        position: 'relative', zIndex: 1
      }}>
        
        {/* HEADER: Massive Typography */}
        <div style={{ ...fade(0.1) }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '14px', color: 'rgba(124,58,237,0.9)', letterSpacing: '0.1em', marginBottom: '8px' }}>
                NVDA
              </div>
              <h1 style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                fontSize: 'clamp(52px, 6vw, 84px)', fontWeight: 600,
                letterSpacing: '-0.04em', lineHeight: 1, color: 'white',
                marginBottom: '8px'
              }}>
                NVIDIA Corp.
              </h1>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '15px', color: 'rgba(255,255,255,0.4)', fontWeight: 300 }}>
                Semiconductors & AI Infrastructure
              </div>
            </div>
            
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '32px', color: 'white', fontWeight: 500, marginBottom: '4px' }}>
                $135.58
              </div>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px', color: 'rgba(120,220,120,0.8)', fontWeight: 500 }}>
                +2.45 (1.84%)
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '48px', marginTop: '48px' }}>
            <div>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.3)', marginBottom: '8px' }}>Recommendation</div>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '18px', fontWeight: 500, color: 'rgba(120,220,120,0.9)' }}>Strong Buy</div>
            </div>
            <div>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.3)', marginBottom: '8px' }}>AI Confidence</div>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '18px', fontWeight: 500, color: 'white' }}>94.2%</div>
            </div>
            <div>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.3)', marginBottom: '8px' }}>Time Horizon</div>
              <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '18px', fontWeight: 500, color: 'white' }}>12-18 Months</div>
            </div>
          </div>
        </div>

        <SectionDivider />

        {/* INVESTMENT THESIS */}
        <div style={{ ...fade(0.2) }}>
          <SectionHeader title="Investment Thesis" />
          <p style={{
            fontFamily: 'IBM Plex Sans, sans-serif',
            fontSize: '19px', fontWeight: 300,
            color: 'rgba(255,255,255,0.85)', lineHeight: 1.8,
            letterSpacing: '0.01em',
          }}>
            NVIDIA's structural monopoly in AI training infrastructure remains unchallenged, with Blackwell architecture order books exceeding supply constraints through 2025. While valuation multiples appear stretched by historical metrics, forward earnings estimates continually fail to capture the exponential nature of sovereign AI investments and enterprise data center retrofitting. The cognitive engine identifies a highly asymmetric upside over the next 12-18 months.
          </p>
        </div>

        <SectionDivider />

        {/* PROS AND CONS */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', ...fade(0.3) }}>
          <div>
            <SectionHeader title="Catalysts (Pros)" />
            <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
              {[
                'Blackwell architecture demand vastly outstripping supply projections.',
                'Sovereign AI investments creating a permanent new customer tier.',
                'Unrivaled CUDA software ecosystem deepening the moat.'
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                  <div style={{ color: 'rgba(120,220,120,0.8)', marginTop: '2px' }}>+</div>
                  <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{item}</div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader title="Risks (Cons)" />
            <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
              {[
                'Geopolitical export restrictions expanding to new markets.',
                'Hyperscaler internal silicon (Google TPU, AWS Trainium) adoption.',
                'TSMC packaging (CoWoS) bottlenecks limiting revenue recognition.'
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                  <div style={{ color: 'rgba(220,100,100,0.8)', marginTop: '2px' }}>-</div>
                  <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '15px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{item}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <SectionDivider />

        {/* FINANCIAL SIGNALS */}
        <div style={{ ...fade(0.4) }}>
          <SectionHeader title="Financial Signals" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {[
              { l: 'P/E (Forward)', v: '38.4x' },
              { l: 'Gross Margin', v: '78.4%' },
              { l: 'Rev Growth (YoY)', v: '+262%' },
              { l: 'Free Cash Flow', v: '$39.2B' }
            ].map(sig => (
              <div key={sig.l}>
                <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'rgba(255,255,255,0.3)', marginBottom: '6px' }}>{sig.l}</div>
                <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '16px', color: 'rgba(255,255,255,0.8)' }}>{sig.v}</div>
              </div>
            ))}
          </div>
        </div>

        <SectionDivider />

        {/* CHARTS */}
        <div style={{ ...fade(0.5) }}>
          <SectionHeader title="Price Performance" />
          <PriceChart visible={vis} />
        </div>

        <SectionDivider />

        {/* RECENT NEWS */}
        <div style={{ ...fade(0.6) }}>
          <SectionHeader title="Recent Intelligence" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {[
              { d: '2 hours ago', t: 'NVIDIA CEO Announces Next-Gen Rubin Architecture Timeline', s: 'Reuters' },
              { d: '5 hours ago', t: 'Major Hyperscaler Increases Q3 Data Center Capex by 40%', s: 'Bloomberg' },
              { d: '1 day ago', t: 'Supply Chain: TSMC Expanding Advanced Packaging Capacity Again', s: 'DigiTimes' }
            ].map((news, i) => (
              <div key={i} style={{ display: 'flex', gap: '24px' }}>
                <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '11px', color: 'rgba(255,255,255,0.25)', width: '90px', flexShrink: 0, marginTop: '2px' }}>{news.d}</div>
                <div>
                  <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '15px', color: 'rgba(255,255,255,0.8)', marginBottom: '4px' }}>{news.t}</div>
                  <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '11px', color: 'rgba(124,58,237,0.7)', fontWeight: 500 }}>{news.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
