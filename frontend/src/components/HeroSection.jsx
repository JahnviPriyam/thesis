import { useState, useEffect } from 'react';
import IntelligenceCore from './IntelligenceCore';
import FloatingElements from './FloatingElements';
import SearchBar from './SearchBar';
import robotHandImg from '../assets/robot_hand.png';
import humanHandImg from '../assets/human_hand.png';



const MKTDATA = [
  { name: 'NIFTY 50',  val: '24,502.15', chg: '+1.34%', pts: [68,72,70,76,74,80,78,84,82,88,85,90], dir: 1 },
  { name: 'SENSEX',    val: '80,203.18', chg: '+0.92%', pts: [62,66,64,70,72,76,74,82,80,86,84,90], dir: 1 },
];

function SparkTiny({ pts, color }) {
  const w = 60, h = 24;
  const max = Math.max(...pts), min = Math.min(...pts), rng = max - min || 1;
  const coords = pts.map((v,i) => `${(i/(pts.length-1))*w},${h-((v-min)/rng)*h}`).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <polyline points={coords} stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function MarketPulse() {
  const [hovered, setHovered] = useState(false);
  return (
    <div 
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'rgba(8,8,8,0.7)' : 'rgba(var(--bg-rgb),0.0)',
        border: hovered ? '1px solid rgba(var(--text-rgb),0.05)' : '1px solid transparent',
        borderRadius: '8px',
        backdropFilter: hovered ? 'blur(24px)' : 'blur(0px)',
        padding: '16px 20px',
        minWidth: '220px',
        opacity: hovered ? 1 : 0.65,
        transition: 'all 0.4s ease',
      }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <span style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '9.5px', fontWeight: 500, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(var(--text-rgb),0.4)' }}>
          Market Pulse
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'rgba(120,220,120,0.80)', boxShadow: '0 0 6px rgba(120,220,120,0.40)', animation: 'labelPulse 2s ease-in-out infinite' }}/>
          <span style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '9px', color: 'rgba(120,220,120,0.62)', letterSpacing: '0.04em' }}>Market Open</span>
        </div>
      </div>
      
      {/* Indices */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid rgba(var(--text-rgb),0.08)' }}>
        {MKTDATA.map(m => (
          <div key={m.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
            <div>
              <div style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '10px', color: 'rgba(var(--text-rgb),0.4)', letterSpacing: '0.04em', marginBottom: '2px' }}>{m.name}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <div style={{ fontFamily: 'IBM Plex Mono,monospace', fontSize: '13.5px', fontWeight: 400, color: 'rgba(var(--text-rgb),0.9)' }}>{m.val}</div>
                <div style={{ fontFamily: 'IBM Plex Mono,monospace', fontSize: '10.5px', color: 'rgba(120,220,120,0.8)' }}>{m.chg}</div>
              </div>
            </div>
            <SparkTiny pts={m.pts} color="rgba(124,58,237,0.7)"/>
          </div>
        ))}
      </div>

      {/* AI Custom Data */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div>
          <div style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '9px', color: 'rgba(var(--text-rgb),0.4)', letterSpacing: '0.04em', marginBottom: '4px' }}>AI OUTLOOK</div>
          <div style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '12px', color: 'rgba(120,220,120,0.9)', fontWeight: 500 }}>Bullish 74%</div>
        </div>
        <div>
          <div style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '9px', color: 'rgba(var(--text-rgb),0.4)', letterSpacing: '0.04em', marginBottom: '4px' }}>FEAR & GREED</div>
          <div style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '12px', color: 'rgba(var(--text-rgb),0.8)', fontWeight: 500 }}>68 <span style={{ color: 'rgba(120,220,120,0.8)' }}>(Greed)</span></div>
        </div>
        <div>
          <div style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '9px', color: 'rgba(var(--text-rgb),0.4)', letterSpacing: '0.04em', marginBottom: '4px' }}>VIX</div>
          <div style={{ fontFamily: 'IBM Plex Mono,monospace', fontSize: '12px', color: 'rgba(var(--text-rgb),0.8)', fontWeight: 500 }}>13.82</div>
        </div>
      </div>
    </div>
  );
}

function BreakingNews() {
  const headlines = [
    "Apple suppliers rise after AI chip demand.",
    "NVIDIA announces next-gen quantum architecture.",
    "TSLA breaks resistance on autopilot updates.",
    "Global markets rally on inflation data."
  ];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIdx(prev => (prev + 1) % headlines.length);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      position: 'absolute', bottom: '8%', right: '6%',
      background: 'rgba(var(--bg-card-rgb),0.6)', border: '1px solid rgba(124,58,237,0.3)',
      borderRadius: '8px', padding: '12px 16px', maxWidth: '240px',
      backdropFilter: 'blur(12px)',
      animation: 'fadeUp 1s ease both, floatNews 8s ease-in-out infinite',
      animationDelay: '0.85s, 0s',
      zIndex: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(124,58,237,0.9)', animation: 'labelPulse 2s infinite' }}/>
        <span style={{ fontFamily: 'IBM Plex Sans', fontSize: '9px', color: 'rgba(124,58,237,0.9)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Breaking News</span>
      </div>
      <div style={{ position: 'relative', height: '36px', overflow: 'hidden' }}>
        {headlines.map((h, i) => (
          <div key={i} style={{
            position: 'absolute', inset: 0,
            fontFamily: 'IBM Plex Sans', fontSize: '12px', color: 'rgba(var(--text-rgb),0.9)', lineHeight: 1.4,
            opacity: i === idx ? 1 : 0, transform: `translateY(${i === idx ? 0 : 10}px)`,
            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            pointerEvents: i === idx ? 'auto' : 'none'
          }}>
            {h}
          </div>
        ))}
      </div>
      <div style={{ fontFamily: 'IBM Plex Mono', fontSize: '9px', color: 'rgba(var(--text-rgb),0.4)', marginTop: '8px' }}>2 min ago</div>
    </div>
  );
}

export default function HeroSection({ onResearchComplete, analyzeTarget, onAnalyzeTargetClear }) {
  const [scrollY, setScrollY] = useState(0);
  const [analyzeHover, setAnalyzeHover] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [searchLength, setSearchLength] = useState(0);
  const [handIlluminated, setHandIlluminated] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isMouseIn, setIsMouseIn] = useState(false);

  // Phases: 'idle' -> 'input' -> 'processing' -> 'output'
  const [analyzePhase, setAnalyzePhase] = useState('idle');
  // Transitions: 'idle' -> 'focus' (cam pushes in) -> 'expand' (rush into orb) -> 'flash'
  const [transitionPhase, setTransitionPhase] = useState('idle');

  const handleTyping = (len) => {
    setIsTyping(true);
    setSearchLength(Math.min(len, 35));
    setTimeout(() => setIsTyping(false), 300);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleAnalyze = async (company) => {
    if (isAnalyzing) return;
    setTransitionPhase('idle');
    setHandIlluminated(false);
    setIsAnalyzing(true);
    setAnalyzePhase('input');
    setLoadingMessage('Initializing research...');
    setErrorMessage('');
    
    // Start fake progressive loading messages
    const messages = [
      'Retrieving market intelligence...',
      'Reading latest financial statements...',
      'Evaluating industry context...',
      'Building investment thesis...',
      'Generating conviction score...'
    ];
    let msgIndex = 0;
    const msgInterval = setInterval(() => {
      setLoadingMessage(messages[msgIndex % messages.length]);
      msgIndex++;
    }, 1200);

    setTimeout(() => {
      setAnalyzePhase('processing');
      setHandIlluminated(true);
    }, 600);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company })
      });
      const data = await response.json();
      
      if (!response.ok || data.error) {
        throw new Error(data.error || 'Server error');
      }
      
      clearInterval(msgInterval);
      setLoadingMessage('Analysis complete.');

      // Trigger the cinematic transition
      setTransitionPhase('focus');
      
      setTimeout(() => {
        setTransitionPhase('expand');
        
        setTimeout(() => {
          setTransitionPhase('flash');
          if (onResearchComplete) onResearchComplete(data);
          
          // Unlock scroll immediately so the page can scroll
          setAnalyzePhase('idle');
          
          // Wait a tick for React to render DashboardSection, then scroll down smoothly
          setTimeout(() => {
            const dash = document.getElementById('dashboard-section');
            if (dash) {
              dash.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
            }
          }, 100);
          
          setTimeout(() => {
            setIsAnalyzing(false);
            setTransitionPhase('idle');
            setHandIlluminated(false);
            setLoadingMessage('');
          }, 1000);
        }, 900);
      }, 1500);

    } catch (err) {
      clearInterval(msgInterval);
      setLoadingMessage('');
      setErrorMessage(err.message || 'Analysis failed.');
      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalyzePhase('idle');
      }, 500);
    }
  };

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (analyzeTarget) {
      handleAnalyze(analyzeTarget);
      if (onAnalyzeTargetClear) onAnalyzeTargetClear();
    }
  }, [analyzeTarget]);

  useEffect(() => {
    if (analyzePhase === 'processing' || analyzePhase === 'output') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [analyzePhase]);

  const heroOp = Math.max(0, 1 - scrollY / 520);
  const heroTY = scrollY * 0.20;
  
  const cameraScale = (analyzePhase === 'processing' || analyzePhase === 'output') ? 1.05 : 1;

  const STATS = [
    { val: '23.8K+', lbl: 'Companies Analyzed' },
    { val: '98.7%',  lbl: 'Data Accuracy'      },
    { val: '2.4M+',  lbl: 'News Articles'       },
    { val: '~1.2s',  lbl: 'Avg. Response Time'  },
  ];

  const fadeClass = transitionPhase === 'focus' ? 'hero-fade-half' : (transitionPhase === 'expand' ? 'hero-fade-gone' : '');
  const prlxX = (mousePos.x - 50) * 0.05;
  const prlxY = (mousePos.y - 50) * 0.05;

  return (
    <section 
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsMouseIn(true)}
      onMouseLeave={() => setIsMouseIn(false)}
      style={{ minHeight: '100vh', position: 'relative', overflowX: 'clip', overflowY: 'visible', background: 'transparent' }}
    >
      {/* Mouse Follow Glow */}
      {isMouseIn && (
        <div className="mouse-glow" style={{
          left: `${mousePos.x}%`, top: `${mousePos.y}%`, opacity: 1
        }} />
      )}
      {transitionPhase === 'flash' && <div className="core-flash-overlay" />}
      <div className={`camera-rig ${transitionPhase === 'focus' ? 'camera-focus' : transitionPhase === 'expand' ? 'camera-rush' : ''}`}>
      <div style={{
        position: 'absolute', inset: 0,
        transform: `scale(${cameraScale})`,
        transition: 'transform 3.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}>
        <div className="noise-overlay"/>

        {/* Volumetric horizontal light rays from the orb */}
        <div style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, calc(-50% - 20vh))',
          width: '80vw', height: '80px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(124,58,237,0.04) 30%, rgba(124,58,237,0.1) 50%, rgba(124,58,237,0.04) 70%, transparent 100%)',
          filter: 'blur(24px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}/>

        <FloatingElements isTyping={isTyping} analyzePhase={analyzePhase} />
        <BreakingNews />

        {/* ── VISUAL LAYER — hands + orb, centered ── */}
        <div className="visual-layer" style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: `translate(calc(-50% - 40px + ${prlxX * -3}px), calc(-50% - 5vh + ${prlxY * -3}px))`,
          zIndex: 1, pointerEvents: 'none',
          display: 'flex', alignItems: 'center',
          width: 'clamp(560px, 70vw, 940px)',
          opacity: heroOp,
        }}>
          
          <style>{`
            @keyframes dustFlowRight {
              0% { transform: translateX(-40px) translateY(0px) scale(0); opacity: 0; }
              20% { opacity: 0.6; transform: translateX(-20px) translateY(-5px) scale(1); }
              80% { opacity: 0.6; transform: translateX(20px) translateY(5px) scale(1); }
              100% { transform: translateX(40px) translateY(0px) scale(0); opacity: 0; }
            }
            @keyframes dustFlowLeft {
              0% { transform: translateX(40px) translateY(0px) scale(0); opacity: 0; }
              20% { opacity: 0.6; transform: translateX(20px) translateY(5px) scale(1); }
              80% { opacity: 0.6; transform: translateX(-20px) translateY(-5px) scale(1); }
              100% { transform: translateX(-40px) translateY(0px) scale(0); opacity: 0; }
            }
          `}</style>
          
          {/* Energy Dust from Hands to Orb */}
          <div className={fadeClass} style={{ position: 'absolute', left: '25%', top: '50%', zIndex: 1 }}>
            {[...Array(5)].map((_, i) => (
              <div key={`d-r-${i}`} style={{
                position: 'absolute', width: '3px', height: '3px', borderRadius: '50%', 
                background: 'rgba(180,120,255,0.9)', filter: 'blur(0.5px)',
                animation: `dustFlowRight ${2.5 + i * 0.4}s infinite linear`,
                animationDelay: `${i * 0.5}s`
              }} />
            ))}
          </div>
          <div className={fadeClass} style={{ position: 'absolute', right: '25%', top: '50%', zIndex: 1 }}>
            {[...Array(5)].map((_, i) => (
              <div key={`d-l-${i}`} style={{
                position: 'absolute', width: '3px', height: '3px', borderRadius: '50%', 
                background: 'rgba(180,120,255,0.9)', filter: 'blur(0.5px)',
                animation: `dustFlowLeft ${2.5 + i * 0.4}s infinite linear`,
                animationDelay: `${i * 0.5}s`
              }} />
            ))}
          </div>
          {/* Robot hand */}
          <div className={`robot-hand ${fadeClass}`} style={{
            position: 'relative', zIndex: 3, marginTop: '20px',
            width: 'clamp(240px, 32vw, 420px)',
            height: 'clamp(240px, 32vw, 420px)',
            flexShrink: 0, marginRight: '20px', opacity: 0.88, filter: 'brightness(0.92)',
            animation: 'robotFloat 16s ease-in-out infinite, fadeIn 1.4s ease both',
            transform: `translateX(${searchLength * 2}px)`,
            transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 50%, transparent 70%)',
            maskImage: 'radial-gradient(circle at 50% 50%, black 50%, transparent 70%)',
          }}>
            <img src={robotHandImg} alt="Robot hand" style={{ 
              width: '100%', height: '100%', objectFit: 'contain',
              transform: 'rotate(-2.5deg)',
              filter: 'drop-shadow(25px 0px 20px rgba(124,58,237,0.7))'
            }} />
          </div>
          {/* Orb */}
          <div style={{ flexShrink: 0, position: 'relative', zIndex: 2, marginLeft: '-25px', marginRight: '65px', top: '15px',
            animation: 'fadeIn 1.6s ease both', animationDelay: '0.2s',
            filter: 'blur(0.5px)' }}>
            <IntelligenceCore
              size={Math.min(Math.round(window.innerWidth * 0.18), 245)}
              analyzeHover={analyzeHover}
              isTyping={isTyping}
              isAnalyzing={isAnalyzing}
              analyzePhase={analyzePhase}
              transitionPhase={transitionPhase}
            />
          </div>
          {/* Human hand */}
          <div className={`human-hand ${fadeClass}`} style={{
            position: 'relative', zIndex: 3,
            width: 'clamp(240px, 32vw, 420px)',
            height: 'clamp(240px, 32vw, 420px)',
            flexShrink: 0, marginLeft: '-115px', opacity: 0.95,
            animation: 'humanFloat 19s ease-in-out infinite, fadeIn 1.4s ease both',
            transform: `translateX(-${searchLength * 2}px)`,
            transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 45%, transparent 72%)',
            maskImage: 'radial-gradient(circle at 50% 50%, black 45%, transparent 72%)',
          }}>
            <img src={humanHandImg} alt="Human hand" style={{ 
              width: '100%', height: '100%', objectFit: 'contain',
              transform: 'rotate(1.5deg)',
              filter: handIlluminated ? 'brightness(1.6) drop-shadow(-20px 0px 40px rgba(124,58,237,0.7))' : 'brightness(1.1) drop-shadow(-10px 0px 20px rgba(124,58,237,0.4))',
              transition: 'filter 1s ease-in-out'
            }} />
          </div>
        </div>

        {/* ── CONTENT — two-column: left text, right empty ── */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          display: 'flex', alignItems: 'flex-start',
          padding: '140px 48px 0',
          maxWidth: '1280px', margin: '0 auto', left: 0, right: 0,
          opacity: heroOp,
          transform: `translateY(-${heroTY}px)`,
          transition: 'transform 0.05s linear',
        }}>
          {/* Left text column */}
          <div style={{ position: 'relative', zIndex: 3, maxWidth: '480px' }}>
            {/* Label pill */}
            <div style={{ animation: 'fadeUp 1.0s ease both', animationDelay: '0.10s', marginBottom: '24px' }}>
              <div className="label-pill">
                <div className="label-dot"/>
                AI Investment Research Agent •
              </div>
            </div>

            {/* Heading */}
            <h1 className={fadeClass} style={{
                fontFamily: 'IBM Plex Sans, sans-serif',
                fontSize: 'clamp(38px, 4.8vw, 76px)',
                fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.02,
                color: 'rgba(var(--text-rgb),0.96)',
                marginBottom: '24px',
                animation: 'fadeUp 1.0s ease both', animationDelay: '0.25s',
              }}>
                Where intelligence
                <br />
                becomes{' '}
                <span className="gradient-text">
                  conviction
                </span>
              </h1>

              {/* Subtitle */}
              <p className={fadeClass} style={{
                fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '17px', fontWeight: 300,
                color: 'rgba(var(--text-rgb),0.45)', lineHeight: 1.8, letterSpacing: '0.01em',
                marginBottom: '32px',
                animation: 'fadeUp 1.0s ease both', animationDelay: '0.40s',
                maxWidth: '440px'
              }}>
                AI-powered equity research with transparent reasoning, live market intelligence, and institutional-grade analysis.
              </p>

                {/* Search */}
                <div className={fadeClass} style={{ position: 'relative', zIndex: 50, animation: 'fadeUp 1.0s ease both', animationDelay: '0.55s' }}>
                  <SearchBar onAnalyzeHover={setAnalyzeHover} onTyping={handleTyping} onAnalyze={handleAnalyze} isLoading={isAnalyzing} />
                  {isAnalyzing && (
                    <div style={{
                      marginTop: '16px',
                      fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '13px',
                      color: 'rgba(var(--text-rgb),0.7)', letterSpacing: '0.02em',
                      animation: 'fadeIn 0.5s ease',
                    }}>
                      {loadingMessage}
                    </div>
                  )}
                  {errorMessage && !isAnalyzing && (
                    <div style={{
                      marginTop: '16px',
                      padding: '12px 16px',
                      background: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                      borderRadius: '8px',
                      fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '13px',
                      color: '#ef4444', letterSpacing: '0.02em',
                      animation: 'fadeIn 0.5s ease',
                    }}>
                      <div style={{ fontWeight: 600, marginBottom: '4px' }}>Analysis Failed</div>
                      <div>{errorMessage}</div>
                    </div>
                  )}
                </div>

              {/* Powered by line */}
              <div className={fadeClass} style={{
              marginTop: '24px',
              fontFamily: 'Inter, sans-serif', fontSize: '11px', fontWeight: 600,
              color: 'rgba(var(--text-rgb),0.75)', letterSpacing: '0.08em', textTransform: 'uppercase',
              animation: 'fadeUp 1.0s ease both', animationDelay: '0.85s',
            }}>
              Institutional-grade AI Research
            </div>

              {/* Stats */}
              <div className={fadeClass} style={{
              display: 'flex', gap: '0',
              marginTop: '24px',
              animation: 'fadeUp 1.0s ease both', animationDelay: '1.0s',
            }}>
              {STATS.map(s => (
                <div key={s.lbl} style={{ borderLeft: '1px solid rgba(var(--text-rgb),0.25)', paddingLeft: '18px', paddingRight: '22px' }}>
                  <div style={{ fontFamily: 'IBM Plex Mono,monospace', fontSize: 'clamp(15px, 1.7vw, 19px)', fontWeight: 500, color: 'rgba(var(--text-rgb),1)', letterSpacing: '-0.01em' }}>
                    {s.val}
                  </div>
                  <div style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '9px', fontWeight: 400, color: 'rgba(var(--text-rgb),0.75)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '3px' }}>
                    {s.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── MARKET PULSE — top right ── */}
        <div className={`market-pulse-wrapper ${fadeClass}`} style={{
          position: 'absolute', top: '80px', right: '16px',
          zIndex: 3, opacity: heroOp * 0.15,
          animation: 'fadeIn 1.4s ease both', animationDelay: '0.70s',
          filter: 'blur(0.5px)',
        }}>
          <MarketPulse />
        </div>

        {/* Scroll cue bottom center */}
        <div className="scroll-cue" style={{
          position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)',
          zIndex: 3, opacity: heroOp,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
        }}>
          <div style={{ width: '22px', height: '34px', border: '1px solid rgba(var(--text-rgb),0.22)', borderRadius: '12px', position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '2px', height: '7px', background: 'rgba(var(--text-rgb),0.88)', borderRadius: '2px', marginTop: '5px', animation: 'scrollBounce 2s ease-in-out infinite' }}/>
          </div>
          <span style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '10px', color: 'rgba(var(--text-rgb),0.46)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            Scroll to explore
          </span>
        </div>
      </div>
      </div>
    </section>
  );
}
