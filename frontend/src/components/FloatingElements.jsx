import { useState, useEffect } from 'react';

// Tiny candlestick fragment component
function Candlesticks({ bullish = true, scale = 1 }) {
  const candles = bullish
    ? [ { x: 0, body: [4, 8], wick: [2, 10], up: true }, { x: 5, body: [3, 9], wick: [1, 11], up: true }, { x: 10, body: [6, 7], wick: [5, 9], up: false } ]
    : [ { x: 0, body: [2, 8], wick: [1, 10], up: false }, { x: 5, body: [3, 7], wick: [2, 9], up: false }, { x: 10, body: [4, 9], wick: [3, 11], up: true } ];
  
  return (
    <svg width={14 * scale} height={12 * scale} viewBox="0 0 14 12" fill="none">
      {candles.map((c, i) => (
        <g key={i}>
          <line x1={c.x + 2} y1={c.wick[0]} x2={c.x + 2} y2={c.wick[1]} stroke={c.up ? 'rgba(120,220,120,0.8)' : 'rgba(220,100,100,0.8)'} strokeWidth="0.8"/>
          <rect x={c.x} y={c.body[0]} width="4" height={c.body[1] - c.body[0]} fill={c.up ? 'rgba(120,220,120,0.6)' : 'rgba(220,100,100,0.6)'} rx="0.5"/>
        </g>
      ))}
    </svg>
  );
}

// Tiny bar chart fragment
function MiniBarChart() {
  const heights = [3, 6, 4, 8, 5, 10, 8, 12];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: '12px' }}>
      {heights.map((h, i) => (
        <div key={i} style={{
          width: '2px',
          height: `${h}px`,
          background: 'rgba(124,58,237,0.7)',
          borderRadius: '1px 1px 0 0',
        }}/>
      ))}
    </div>
  );
}

// Sparkline fragment
function SparkLine({ color = 'rgba(124,58,237,0.8)' }) {
  const pts = "0,10 4,8 8,11 12,6 16,9 20,4 24,6 28,0";
  return (
    <svg width="28" height="12" viewBox="0 0 28 12" fill="none">
      <polyline points={pts} stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function FloatingElements({ isTyping, analyzePhase = 'idle' }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isActive = isTyping || analyzePhase !== 'idle';
  const isOutput = analyzePhase === 'output';
  const inputDots = [...Array(12)];

  // Base ambient opacity (very subtle when idle)
  const baseOpacity = isActive ? (isOutput ? 0.5 : 0.25) : 0.05;

  // We place the stream so it emerges from within the orb
  const streamAreaStyle = {
    position: 'absolute',
    left: '48%',
    right: '25%',
    top: '40%',
    bottom: '40%',
  };

  // Generate a random stable set of financial fragments
  const fragments = [
    { type: 'text', val: 'NVDA', y: '10%', speed: 18, delay: 0 },
    { type: 'spark', color: 'rgba(124,58,237,0.8)', y: '25%', speed: 22, delay: 2 },
    { type: 'candle', bullish: true, y: '40%', speed: 25, delay: 1 },
    { type: 'text', val: '$135.58', y: '55%', speed: 20, delay: 3 },
    { type: 'bar', y: '70%', speed: 24, delay: 0 },
    { type: 'sym', val: '₹', y: '85%', speed: 19, delay: 4 },
    { type: 'text', val: 'AAPL', y: '20%', speed: 26, delay: 5 },
    { type: 'spark', color: 'rgba(120,220,120,0.8)', y: '65%', speed: 21, delay: 6 },
    { type: 'sym', val: '$', y: '35%', speed: 17, delay: 2 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1, 
      transform: 'translate(25px, -20vh)' }}>
      
      <style>{`
        @keyframes driftRight {
          0% { transform: translateX(0) translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(350px) translateY(-10px); opacity: 0; }
        }
        @keyframes driftRightActive {
          0% { transform: translateX(0) translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(450px) translateY(-20px); opacity: 0; }
        }
        @keyframes streamInLeft {
          0% { transform: translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(200px); opacity: 0; }
        }
      `}</style>

      {/* 1. INPUT STREAM: Robot Hand -> Core */}
      <div style={{ 
        position: 'absolute', left: '25%', right: '55%', top: '45%', bottom: '45%',
        opacity: (analyzePhase === 'processing' || analyzePhase === 'output') ? 0 : (analyzePhase === 'input' ? 1 : (isTyping ? 0.8 : 0.3)),
        transition: 'opacity 0.5s'
      }}>
        {inputDots.map((_, i) => (
          <div key={`dot-${i}`} style={{
            position: 'absolute',
            top: `${Math.random() * 100}%`,
            animation: `streamInLeft ${analyzePhase === 'input' ? 0.3 : (isTyping ? 0.8 : 2.5 + Math.random())}s linear infinite ${Math.random()}s`,
            opacity: 0,
            width: '2px', height: '2px', borderRadius: '50%',
            background: 'rgba(var(--text-rgb),0.4)',
            boxShadow: '0 0 4px rgba(var(--text-rgb),0.2)'
          }}/>
        ))}
      </div>

      {/* 2. CORE COMPUTATION: Massive Bar Graph (appears when typing/analyzing) */}
      <div style={{
        position: 'absolute', left: '50%', top: '50%',
        transform: 'translate(-50%, -50%)',
        opacity: (isTyping || analyzePhase !== 'idle') ? 0.4 : 0,
        transition: 'opacity 0.8s ease',
        display: 'flex', alignItems: 'flex-end', gap: '8px',
        height: '140px',
        zIndex: -1 // Behind the core
      }}>
        {[20, 40, 30, 60, 50, 90, 75, 110].map((h, i) => (
          <div key={i} style={{
            width: '12px',
            height: `${h}px`,
            background: 'linear-gradient(to top, rgba(124,58,237,0.05), rgba(124,58,237,0.4))',
            borderRadius: '2px 2px 0 0',
            animation: (isTyping || analyzePhase !== 'idle') ? `barRise 1s cubic-bezier(0.1, 0.8, 0.2, 1) forwards ${i * 0.1}s` : 'none',
            transformOrigin: 'bottom',
            transform: 'scaleY(0)',
          }}/>
        ))}
      </div>

      {/* 3. AMBIENT INTELLIGENCE STREAM: Core -> Human Hand */}
      <div style={streamAreaStyle}>
        {mounted && fragments.map((frag, i) => {
          
          const animSpeed = isActive ? frag.speed * 0.4 : frag.speed;
          const animName = isActive ? 'driftRightActive' : 'driftRight';

          return (
            <div key={i} style={{
              position: 'absolute',
              top: frag.y,
              left: 0,
              opacity: 0,
              animation: `${animName} ${animSpeed}s linear infinite`,
              animationDelay: `${frag.delay}s`,
              transition: 'opacity 1s ease, filter 1s ease',
              filter: isActive ? 'blur(0px)' : 'blur(0.5px)',
            }}>
              
              <div style={{ opacity: baseOpacity, transition: 'opacity 0.8s ease' }}>
                {frag.type === 'text' && (
                  <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: '11px', color: 'rgba(var(--text-rgb),0.7)', letterSpacing: '0.05em' }}>
                    {frag.val}
                  </span>
                )}
                {frag.type === 'sym' && (
                  <span style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '14px', color: 'rgba(124,58,237,0.9)', fontWeight: 500 }}>
                    {frag.val}
                  </span>
                )}
                {frag.type === 'spark' && <SparkLine color={frag.color} />}
                {frag.type === 'candle' && <Candlesticks bullish={frag.bullish} />}
                {frag.type === 'bar' && <MiniBarChart />}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
