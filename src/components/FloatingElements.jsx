import React from 'react';

function Candlesticks({ bullish = true, scale = 1, opacity = 0.3 }) {
  const candles = bullish
    ? [ { x: 0, body: [4, 8], wick: [2, 10], up: true }, { x: 5, body: [3, 9], wick: [1, 11], up: true }, { x: 10, body: [6, 7], wick: [5, 9], up: false } ]
    : [ { x: 0, body: [2, 8], wick: [1, 10], up: false }, { x: 5, body: [3, 7], wick: [2, 9], up: false }, { x: 10, body: [4, 9], wick: [3, 11], up: true } ];
  return (
    <svg width={14 * scale} height={12 * scale} viewBox="0 0 14 12" fill="none" style={{ opacity }}>
      {candles.map((c, i) => (
        <g key={i}>
          <line x1={c.x + 2} y1={c.wick[0]} x2={c.x + 2} y2={c.wick[1]} stroke={c.up ? 'rgba(120,220,120,0.50)' : 'rgba(220,100,100,0.50)'} strokeWidth="0.6"/>
          <rect x={c.x} y={c.body[0]} width="4" height={c.body[1] - c.body[0]} fill={c.up ? 'rgba(120,220,120,0.35)' : 'rgba(220,100,100,0.35)'} rx="0.5"/>
        </g>
      ))}
    </svg>
  );
}

export default function FloatingElements({ isTyping, analyzePhase = 'idle' }) {
  // Input from robot hand (slow when idle, fast when typing, disappears when analyzing)
  const inputDots = [...Array(12)];
  
  // Output from core (bursts only when analyzing)
  const outputs = [
    { type: 'sym', val: '$' },
    { type: 'sym', val: '₹' },
    { type: 'sym', val: '€' },
    { type: 'sym', val: '¥' },
    { type: 'candle', bullish: true },
    { type: 'text', val: 'BUY SIGNAL' },
    { type: 'text', val: 'CONVICTION' },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
      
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
            animation: `streamIn ${analyzePhase === 'input' ? 0.3 : (isTyping ? 0.8 : 2.5 + Math.random())}s linear infinite ${Math.random()}s`,
            opacity: 0,
            width: '2px', height: '2px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.4)',
            boxShadow: '0 0 4px rgba(255,255,255,0.2)'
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

      {/* 3. OUTPUT BURST: Core -> Human Hand */}
      <div style={{ position: 'absolute', left: '50%', right: '25%', top: '45%', bottom: '45%' }}>
        {outputs.map((item, i) => (
          <div key={`out-${i}`} style={{
            position: 'absolute',
            top: `${(i * 15) - 20}%`,
            // Only animates once when analyzePhase reaches 'output'
            animation: analyzePhase === 'output' ? `streamOut 1.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards ${Math.random() * 0.5}s` : 'none',
            opacity: 0,
            transform: 'translate(0, 0) scale(0)',
          }}>
            {item.type === 'sym' && (
              <span style={{
                fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '14px', fontWeight: 400,
                color: 'rgba(124,58,237,0.8)',
              }}>
                {item.val}
              </span>
            )}
            {item.type === 'text' && (
              <span style={{
                fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '10px', fontWeight: 600,
                color: 'rgba(124,58,237,0.9)', letterSpacing: '0.15em'
              }}>
                {item.val}
              </span>
            )}
            {item.type === 'candle' && <Candlesticks bullish={item.bullish} scale={1.5} />}
          </div>
        ))}
      </div>
    </div>
  );
}
