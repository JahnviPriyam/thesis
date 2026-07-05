import { useState, useEffect } from 'react';
import IntelligenceCore from './IntelligenceCore';
import FloatingElements from './FloatingElements';
import SearchBar from './SearchBar';
import robotHandImg from '../assets/robot_hand.png';
import humanHandImg from '../assets/human_hand_adam.png';

function BackgroundCanvas() {
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
      background: 'radial-gradient(ellipse at 50% -20%, rgba(124,58,237,0.12), transparent 70%)',
    }}>
      {/* Grid lines */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        maskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 80%)',
        opacity: 0.6,
      }} />
    </div>
  );
}

const MKTDATA = [
  { name: 'Nifty 50',  val: '24,502.15', chg: '+1.35%', pts: [68,72,70,76,74,80,78,84,82,88,85,90], dir: 1 },
  { name: 'Sensex',    val: '80,203.18', chg: '+4.18%', pts: [62,66,64,70,72,76,74,82,80,86,84,90], dir: 1 },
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
        background: hovered ? 'rgba(8,8,8,0.7)' : 'rgba(5,5,5,0.0)',
        border: hovered ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
        borderRadius: '0px',
        backdropFilter: hovered ? 'blur(24px)' : 'blur(0px)',
        padding: '16px 18px',
        minWidth: '200px',
        opacity: hovered ? 1 : 0.35,
        transition: 'all 0.4s ease',
      }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <span style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '9.5px', fontWeight: 500, letterSpacing: '0.13em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.28)' }}>
          Market Pulse
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'rgba(120,220,120,0.80)', boxShadow: '0 0 6px rgba(120,220,120,0.40)', animation: 'labelPulse 2s ease-in-out infinite' }}/>
          <span style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '9px', color: 'rgba(120,220,120,0.62)', letterSpacing: '0.04em' }}>Live</span>
        </div>
      </div>
      {MKTDATA.map(m => (
        <div key={m.name} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div>
            <div style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '10px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.04em', marginBottom: '3px' }}>{m.name}</div>
            <div style={{ fontFamily: 'IBM Plex Mono,monospace', fontSize: '13.5px', fontWeight: 400, color: 'rgba(255,255,255,0.80)' }}>{m.val}</div>
            <div style={{ fontFamily: 'IBM Plex Mono,monospace', fontSize: '10.5px', color: 'rgba(120,220,120,0.68)', marginTop: '1px' }}>{m.chg}</div>
          </div>
          <SparkTiny pts={m.pts} color="rgba(124,58,237,0.55)"/>
        </div>
      ))}
    </div>
  );
}

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [analyzeHover, setAnalyzeHover] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [searchLength, setSearchLength] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzePhase, setAnalyzePhase] = useState('idle');
  const [handIlluminated, setHandIlluminated] = useState(false);

  const handleTyping = () => {
    if (isAnalyzing) return;
    setIsTyping(true);
    setSearchLength(prev => Math.min(prev + 1, 35));
    setTimeout(() => setIsTyping(false), 300);
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setAnalyzePhase('input');
    
    setTimeout(() => {
      setAnalyzePhase('processing');
      
      setTimeout(() => {
        setAnalyzePhase('output');
        
        setTimeout(() => {
          setHandIlluminated(true);
        }, 600);
        
        setTimeout(() => {
          window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
          setTimeout(() => {
            setIsAnalyzing(false);
            setAnalyzePhase('idle');
            setHandIlluminated(false);
          }, 1000);
        }, 2200);
        
      }, 1200);
    }, 800);
  };

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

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

  return (
    <section style={{ height: '100vh', position: 'relative', overflow: 'hidden', background: 'var(--bg-0)' }}>
      <div style={{
        position: 'absolute', inset: 0,
        transform: `scale(${cameraScale})`,
        transition: 'transform 3.5s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}>
        <BackgroundCanvas />
        <div className="noise-overlay"/>

        <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 60% 55% at 50% 48%, rgba(124,58,237,0.08) 0%, transparent 68%)' }}/>

        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '180px', background: 'linear-gradient(to bottom,rgba(5,5,5,0.96),transparent)', zIndex: 1, pointerEvents: 'none' }}/>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '260px', background: 'linear-gradient(to top,rgba(5,5,5,1),transparent)', zIndex: 1, pointerEvents: 'none' }}/>

        <FloatingElements isTyping={isTyping} analyzePhase={analyzePhase} />

        {/* ── VISUAL LAYER — hands + orb, centered ── */}
        <div style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1, pointerEvents: 'none',
          display: 'flex', alignItems: 'center',
          width: 'clamp(560px, 70vw, 940px)',
          opacity: heroOp,
        }}>
          {/* Robot hand */}
          <div className="robot-hand" style={{
            width: 'clamp(240px, 32vw, 420px)',
            height: 'clamp(240px, 32vw, 420px)',
            flexShrink: 0, marginRight: '-60px', opacity: 0.95,
            animation: 'robotFloat 16s ease-in-out infinite, fadeIn 1.4s ease both',
            transform: `translateX(${searchLength * 2}px)`,
            transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
            mixBlendMode: 'screen',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 50%, transparent 70%)',
            maskImage: 'radial-gradient(circle at 50% 50%, black 50%, transparent 70%)',
          }}>
            <img src={robotHandImg} alt="Robot hand" style={{ 
              width: '100%', height: '100%', objectFit: 'contain',
              filter: 'drop-shadow(15px 0px 25px rgba(124,58,237,0.4))'
            }} />
          </div>
          {/* Orb */}
          <div style={{ flexShrink: 0, position: 'relative', zIndex: 2,
            animation: 'fadeIn 1.6s ease both', animationDelay: '0.2s' }}>
            <IntelligenceCore
              size={Math.min(Math.round(window.innerWidth * 0.20), 290)}
              analyzeHover={analyzeHover}
              isTyping={isTyping}
              isAnalyzing={isAnalyzing}
              analyzePhase={analyzePhase}
            />
          </div>
          {/* Human hand */}
          <div className="human-hand" style={{
            width: 'clamp(240px, 32vw, 420px)',
            height: 'clamp(240px, 32vw, 420px)',
            flexShrink: 0, marginLeft: '-60px', opacity: 0.95,
            animation: 'humanFloat 19s ease-in-out infinite, fadeIn 1.4s ease both',
            transform: `translateX(-${searchLength * 2}px)`,
            transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
            mixBlendMode: 'screen',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 45%, transparent 72%)',
            maskImage: 'radial-gradient(circle at 50% 50%, black 45%, transparent 72%)',
          }}>
            <img src={humanHandImg} alt="Human hand" style={{ 
              width: '100%', height: '100%', objectFit: 'contain',
              filter: handIlluminated ? 'brightness(1.6) drop-shadow(-20px 0px 40px rgba(124,58,237,0.7))' : 'drop-shadow(-5px 0px 15px rgba(124,58,237,0.2))',
              transition: 'filter 1s ease-in-out'
            }} />
          </div>
        </div>

        {/* ── CONTENT — two-column: left text, right empty ── */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 2,
          display: 'flex', alignItems: 'center',
          padding: '0 48px',
          maxWidth: '1280px', margin: '0 auto', left: 0, right: 0,
          opacity: heroOp,
          transform: `translateY(-${heroTY}px)`,
          transition: 'transform 0.05s linear',
          paddingTop: '60px',
        }}>
          {/* Left text column */}
          <div style={{ position: 'relative', zIndex: 3, maxWidth: '480px' }}>
            {/* Label pill */}
            <div style={{ animation: 'fadeUp 1.0s ease both', animationDelay: '0.10s', marginBottom: '40px' }}>
              <div className="label-pill">
                <div className="label-dot"/>
                AI Investment Research Agent •
              </div>
            </div>

            {/* Heading */}
            <h1 style={{
              fontFamily: 'IBM Plex Sans, sans-serif',
              fontSize: 'clamp(42px, 5.2vw, 82px)',
              fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.02,
              color: 'rgba(255,255,255,0.96)',
              marginBottom: '40px',
              animation: 'fadeUp 1.0s ease both', animationDelay: '0.22s',
            }}>
              Where intelligence
              <br />
              becomes{' '}
              <em style={{ fontStyle: 'normal', color: 'rgba(124,58,237,0.90)', fontWeight: 700, letterSpacing: '-0.04em' }}>
                conviction.
              </em>
            </h1>

            {/* Subtitle */}
            <p style={{
              fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '17px', fontWeight: 300,
              color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, letterSpacing: '0.01em',
              marginBottom: '56px',
              animation: 'fadeUp 1.0s ease both', animationDelay: '0.36s',
              maxWidth: '440px'
            }}>
              Analyze companies with explainable AI, real-time market intelligence, and transparent reasoning.
            </p>

            {/* Search */}
            <div style={{ animation: 'fadeUp 1.0s ease both', animationDelay: '0.50s' }}>
              <SearchBar onAnalyzeHover={setAnalyzeHover} onTyping={handleTyping} onAnalyze={handleAnalyze} />
            </div>

            {/* Powered by line */}
            <div style={{
              marginTop: '40px',
              fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '11px', fontWeight: 300,
              color: 'rgba(255,255,255,0.22)', letterSpacing: '0.08em', textTransform: 'uppercase',
              animation: 'fadeUp 1.0s ease both', animationDelay: '0.60s',
            }}>
              Powered by AI &nbsp;•&nbsp; Live Data &nbsp;•&nbsp; Global Coverage
            </div>

            {/* Stats */}
            <div style={{
              display: 'flex', gap: '0',
              marginTop: '48px',
              animation: 'fadeUp 1.0s ease both', animationDelay: '0.72s',
            }}>
              {STATS.map(s => (
                <div key={s.lbl} style={{ borderLeft: '1px solid rgba(255,255,255,0.06)', paddingLeft: '18px', paddingRight: '22px' }}>
                  <div style={{ fontFamily: 'IBM Plex Mono,monospace', fontSize: 'clamp(15px, 1.7vw, 19px)', fontWeight: 500, color: 'rgba(255,255,255,0.75)', letterSpacing: '-0.01em' }}>
                    {s.val}
                  </div>
                  <div style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '9px', fontWeight: 400, color: 'rgba(255,255,255,0.20)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '3px' }}>
                    {s.lbl}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* "?"? MARKET PULSE ?" top right "?"? */}
        <div style={{
          position: 'absolute', top: '80px', right: '48px',
          zIndex: 3, opacity: heroOp,
          animation: 'fadeIn 1.4s ease both', animationDelay: '0.5s',
        }}>
          <MarketPulse />
        </div>

        {/* Scroll cue ?" bottom center */}
        <div className="scroll-cue" style={{
          position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)',
          zIndex: 3, opacity: heroOp,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
        }}>
          <div style={{ width: '22px', height: '34px', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '12px', position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '2px', height: '7px', background: 'rgba(255,255,255,0.28)', borderRadius: '2px', marginTop: '5px', animation: 'scrollFade 2s ease-in-out infinite' }}/>
          </div>
          <span style={{ fontFamily: 'IBM Plex Sans,sans-serif', fontSize: '9px', color: 'rgba(255,255,255,0.16)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
