// Improved Intelligence Core — computational, not magical
// Internal elements: neural connections, orbiting particles,
// data nodes, signal waves, tiny financial graph fragments
import { useRef, useEffect, useState } from 'react';

export default function IntelligenceCore({ size = 300, analyzeHover = false, isTyping = false, isAnalyzing = false, analyzePhase = 'idle', transitionPhase = 'idle' }) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (analyzeHover) {
      setPulse(true);
      const t = setTimeout(() => setPulse(false), 800);
      return () => clearTimeout(t);
    }
  }, [analyzeHover]);

  const isActive = isTyping || analyzePhase !== 'idle';
  const isOutput = analyzePhase === 'output';
  const isFocus = transitionPhase === 'focus' || transitionPhase === 'expand';

  // Deterministic network graph inside orb
  const network = [
    // Outer hexagon
    { id: 'h0', cx: 50, cy: 14, r: 1.3 },
    { id: 'h1', cx: 81, cy: 32, r: 1.1 },
    { id: 'h2', cx: 81, cy: 68, r: 1.1 },
    { id: 'h3', cx: 50, cy: 86, r: 1.3 },
    { id: 'h4', cx: 19, cy: 68, r: 1.1 },
    { id: 'h5', cx: 19, cy: 32, r: 1.1 },
    // Inner pentagon
    { id: 'p0', cx: 50, cy: 26, r: 0.9 },
    { id: 'p1', cx: 71, cy: 39, r: 0.9 },
    { id: 'p2', cx: 64, cy: 63, r: 0.9 },
    { id: 'p3', cx: 36, cy: 63, r: 0.9 },
    { id: 'p4', cx: 29, cy: 39, r: 0.9 },
    // Center
    { id: 'c',  cx: 50, cy: 50, r: 2.2 },
    // Outer ring points
    { id: 'o0', cx: 50, cy:  4, r: 0.6 },
    { id: 'o1', cx: 91, cy: 25, r: 0.6 },
    { id: 'o2', cx: 91, cy: 75, r: 0.6 },
    { id: 'o3', cx: 50, cy: 96, r: 0.6 },
    { id: 'o4', cx:  9, cy: 75, r: 0.6 },
    { id: 'o5', cx:  9, cy: 25, r: 0.6 },
  ];

  const edges = [
    // Hexagon edges
    [0,1],[1,2],[2,3],[3,4],[4,5],[5,0],
    // Hexagon to center
    [0,11],[1,11],[2,11],[3,11],[4,11],[5,11],
    // Inner pentagon
    [6,7],[7,8],[8,9],[9,10],[10,6],
    // Inner to center
    [6,11],[7,11],[8,11],[9,11],[10,11],
    // Outer ring to hexagon
    [12,0],[13,1],[14,2],[15,3],[16,4],[17,5],
  ];

  // Tiny candlestick data fragments (orbiting around orb)
  const candlesticks = [
    { x: 0, h: 6, o: 2, c: 5, idx: 0 },
    { x: 5, h: 9, o: 3, c: 7, idx: 1 },
    { x: 10, h: 5, o: 4, c: 2, idx: 2 },
    { x: 15, h: 8, o: 1, c: 6, idx: 3 },
    { x: 20, h: 7, o: 5, c: 8, idx: 4 },
  ];

  const n = network;
  const glowId = `nodeGlow-${size}`;
  const lineGlowId = `lineGlow-${size}`;
  const coreGradId = `coreGrad-${size}`;
  const rimGradId  = `rimGrad-${size}`;
  const coreGlowId = `coreGlow-${size}`;

  return (
    <div
      className="intelligence-core"
      style={{ width: size, height: size, position: 'relative', flexShrink: 0 }}
    >
      {/* Atmospheric glow layers */}
      <div style={{
        position: 'absolute', inset: '-90px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 65%)',
        animation: `corePulse ${isAnalyzing ? '0.4s' : isTyping ? '0.8s' : analyzeHover ? '2s' : '9s'} ease-in-out infinite`,
        transition: 'animation-duration 0.5s ease',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', inset: '-40px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)',
        animation: `corePulse ${isAnalyzing ? '0.3s' : isTyping ? '0.5s' : analyzeHover ? '1.5s' : '6s'} ease-in-out infinite 1.5s`,
        transition: 'animation-duration 0.5s ease',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', inset: '-12px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(170,100,255,0.60) 0%, transparent 65%)',
        animation: `innerGlow ${isAnalyzing ? '0.5s' : isTyping ? '1s' : '4.5s'} ease-in-out infinite alternate`,
        transition: 'animation-duration 0.5s ease',
        pointerEvents: 'none',
      }} />

      <svg
        width={size} height={size}
        viewBox="0 0 100 100"
        style={{ position: 'relative', zIndex: 1, overflow: 'visible' }}
      >
        <defs>
          <clipPath id={`oc-${size}`}>
            <circle cx="50" cy="50" r="46" />
          </clipPath>

          <radialGradient id={coreGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="rgba(200,140,255,0.25)" />
            <stop offset="30%"  stopColor="rgba(124,58,237,0.06)" />
            <stop offset="100%" stopColor="rgba(20,8,50,0.02)" />
          </radialGradient>

          <radialGradient id={rimGradId} cx="50%" cy="50%" r="50%">
            <stop offset="74%"  stopColor="transparent" />
            <stop offset="90%"  stopColor="rgba(124,58,237,0.20)" />
            <stop offset="100%" stopColor="rgba(124,58,237,0.28)" />
          </radialGradient>

          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>

          <filter id={lineGlowId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="0.7" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>

          <filter id={coreGlowId} x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Background sphere */}
        <circle cx="50" cy="50" r="46" fill={`url(#${coreGradId})`} />

        {/* Internal graph container (slow rotation) */}
        <g style={{ transformOrigin: '50px 50px', animation: 'slowSpin 120s linear infinite' }}>
          {/* Network edges - Base connections */}
          <g clipPath={`url(#oc-${size})`}>
            {edges.map(([a, b], i) => (
              <line
                key={`base-${i}`}
                x1={n[a].cx} y1={n[a].cy}
                x2={n[b].cx} y2={n[b].cy}
                stroke="rgba(170,100,255,0.4)"
                strokeWidth="0.6"
              >
                <animate
                  attributeName="opacity"
                  values="0.2;0.85;0.2"
                  dur={`${5 + (i % 6)}s`}
                  begin={`${(i * 0.38) % 5}s`}
                  repeatCount="indefinite"
                />
              </line>
            ))}
            {/* Neural Data Packets (only on some paths) */}
            {edges.slice(0, 12).map(([a, b], i) => (
              <line
                key={`packet-${i}`}
                x1={n[a].cx} y1={n[a].cy}
                x2={n[b].cx} y2={n[b].cy}
                stroke="rgba(var(--text-rgb),0.95)"
                strokeWidth="0.8"
                strokeDasharray="1 15"
                opacity={isAnalyzing ? 1 : 0.6}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="16;0"
                  dur={`${isAnalyzing ? 0.3 : 1.5 + (i % 2)}s`}
                  repeatCount="indefinite"
                />
              </line>
            ))}
          </g>

          {/* Network nodes */}
          <g>
            {network.map((nd, i) => (
              <circle key={nd.id} cx={nd.cx} cy={nd.cy} r={nd.r}
                fill={nd.id === 'c' ? 'rgba(200,140,255,0.95)' : 'rgba(170,100,255,0.80)'}
              >
                <animate attributeName="opacity"
                  values={nd.id === 'c' ? '0.7;1;0.7' : '0.25;0.80;0.25'}
                  dur={`${3.5 + (i % 5)}s`}
                  begin={`${(i * 0.44) % 4}s`}
                  repeatCount="indefinite"
                />
                {nd.r > 0.8 && (
                  <animate attributeName="r"
                    values={`${nd.r};${nd.r * 1.4};${nd.r}`}
                    dur={`${4.5 + (i % 3)}s`}
                    begin={`${(i * 0.3) % 3}s`}
                    repeatCount="indefinite"
                  />
                )}
              </circle>
            ))}
          </g>
        </g>

        {/* Tiny financial bar graph (orbiting, bottom-right of orb) */}
        {/* Floating Candlesticks representing market data processing */}
        <g opacity={isFocus ? 1 : 0.85} style={{ transition: 'all 1s cubic-bezier(0.8, 0, 0.2, 1)', transform: transitionPhase === 'expand' ? 'scaleY(8)' : 'scaleY(1)', transformOrigin: 'center' }}>
          <g transform="translate(58, 65)">
            {[3,5,4,7,6,8,5].map((h, i) => (
              <rect key={i}
                x={i * 3} y={9 - h} width="2" height={h}
                fill="rgba(124,58,237,0.9)"
                rx="0.5"
              >
                <animate attributeName="opacity" values="0.4;1;0.4"
                  dur={`${isAnalyzing ? 0.4 : 2 + i * 0.3}s`} begin={`${i * 0.15}s`} repeatCount="indefinite" />
                {isAnalyzing && (
                  <animate attributeName="height" values={`${h};${h*2};${h}`} dur={`${0.4 + i*0.1}s`} repeatCount="indefinite" />
                )}
              </rect>
            ))}
          </g>
        </g>

        {/* Transient inner candlesticks (appear when typing/analyzing) */}
        <g clipPath={`url(#oc-${size})`} opacity={isFocus ? 1 : ((isTyping || isAnalyzing) ? 0.8 : 0.2)} style={{ transition: 'all 1s cubic-bezier(0.8, 0, 0.2, 1)', transform: transitionPhase === 'expand' ? 'scaleY(12)' : 'scaleY(1)', transformOrigin: 'center' }}>
          <g transform="translate(30, 45)">
            {[
              {x:0, h:5, y:0, w:9, wy:-2},
              {x:4, h:3, y:3, w:7, wy:1},
              {x:8, h:6, y:-1, w:10, wy:-3}
            ].map((c, i) => (
              <g key={i}>
                <line x1={c.x+1} y1={c.wy} x2={c.x+1} y2={c.wy+c.w} stroke="rgba(120,220,120,0.8)" strokeWidth="0.8" />
                <rect x={c.x} y={c.y} width="2" height={c.h} fill="rgba(120,220,120,0.8)" rx="0.5" />
                <animate attributeName="opacity" values="0.2;1;0.2" dur={`${isAnalyzing ? 0.5 : 1.5}s`} begin={`${i*0.2}s`} repeatCount="indefinite" />
              </g>
            ))}
          </g>
        </g>

        {/* Tiny line graph fragment (top-left of orb) */}
        <g clipPath={`url(#oc-${size})`} opacity={isFocus ? 1 : (isAnalyzing ? "0.9" : "0.6")} style={{ transition: 'opacity 1s ease' }}>
          <polyline
            points="12,28 16,24 20,26 24,20 28,22 32,18"
            stroke="rgba(200,200,200,0.9)"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
          >
            <animate attributeName="opacity" values="0.3;1;0.3" dur={`${isAnalyzing ? 0.5 : 5}s`} repeatCount="indefinite" />
          </polyline>
          {[12,16,20,24,28,32].map((x, i) => {
            const ys = [28,24,26,20,22,18];
            return <circle key={i} cx={x} cy={ys[i]} r="1.2" fill="rgba(200,200,200,0.9)" />;
          })}
        </g>

        {/* Outer ring (slowest) */}
        <circle cx="50" cy="50" r="46" fill="none"
          stroke="rgba(124,58,237,0.16)" strokeWidth="0.45" strokeDasharray="2.5 6.5"
          className="orb-ring-cw"
          style={{ animationDuration: isAnalyzing ? '1s' : isTyping ? '4s' : '38s', transition: 'animation-duration 0.5s ease' }}
        />
        {/* Mid ring */}
        <circle cx="50" cy="50" r="37" fill="none"
          stroke="rgba(124,58,237,0.09)" strokeWidth="0.35" strokeDasharray="1.5 9"
          className="orb-ring-ccw"
          style={{ animationDuration: isAnalyzing ? '0.8s' : isTyping ? '3s' : '28s', transition: 'animation-duration 0.5s ease' }}
        />
        {/* Inner ring */}
        <circle cx="50" cy="50" r="27" fill="none"
          stroke="rgba(180,100,255,0.07)" strokeWidth="0.3" strokeDasharray="4 6"
          className="orb-ring-cw2"
          style={{ animationDuration: isAnalyzing ? '0.5s' : isTyping ? '2s' : '20s', transition: 'animation-duration 0.5s ease' }}
        />

        {/* 4 orbiting particles */}
        {[0,1,2,3].map(i => {
          const dur = [12, 18, 15, 22][i];
          const r   = [42, 36, 30, 24][i];
          const sz  = [1.3, 1.0, 1.2, 0.9][i];
          return (
            <circle key={i} cx={50 + r} cy="50" r={sz}
              fill="rgba(200,140,255,0.95)"
              filter={`url(#${glowId})`}
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from={`${i * 90} 50 50`}
                to={`${i * 90 + (i % 2 === 0 ? 360 : -360)} 50 50`}
                dur={`${dur}s`}
                repeatCount="indefinite"
              />
              <animate attributeName="opacity" values="0.6;1;0.6" dur={`${3 + i}s`} repeatCount="indefinite" />
            </circle>
          );
        })}

        {/* Rim overlay */}
        <circle cx="50" cy="50" r="46" fill={`url(#${rimGradId})`} />

        {/* Center pulse core */}
        <circle cx="50" cy="50" r="4.5" fill="rgba(210,155,255,0.30)"
          filter={`url(#${coreGlowId})`}
        >
          <animate attributeName="r" values="3.5;5.5;3.5" dur="3.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.45;0.90;0.45" dur="3.8s" repeatCount="indefinite" />
        </circle>

        {/* Center dot */}
        <circle cx="50" cy="50" r="1.8" fill="rgba(240,200,255,0.98)"
          filter={`url(#${glowId})`}
        >
          <animate attributeName="r" values="1.4;2.4;1.4" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;1;0.7" dur="3.2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}



