import { useEffect, useRef } from 'react';

function CollapseCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let aId;
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    window.addEventListener('resize', () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    });

    const CX = W / 2, CY = H / 2;

    // Particles that drift inward then collapse
    const particles = Array.from({ length: 120 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * Math.min(W, H) * 0.45 + 60;
      return {
        x: CX + Math.cos(angle) * r,
        y: CY + Math.sin(angle) * r,
        tx: CX, ty: CY, // target: center
        r: Math.random() * 1.2 + 0.2,
        opacity: Math.random() * 0.35 + 0.05,
        spd: Math.random() * 0.0015 + 0.0004,
        phase: Math.random() * Math.PI * 2,
        pSpd: Math.random() * 0.012 + 0.004,
        collapsed: false,
      };
    });

    // Connection lines between nearby particles
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const t = Date.now() * 0.001;

      particles.forEach(p => {
        // Drift toward center slowly
        p.x += (p.tx - p.x) * p.spd;
        p.y += (p.ty - p.y) * p.spd;
        p.phase += p.pSpd;
        const a = p.opacity * (0.4 + 0.6 * Math.abs(Math.sin(p.phase)));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124,58,237,${a})`;
        ctx.fill();
      });

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - particles[i].x;
          const dy = particles[j].y - particles[i].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < 90) {
            const a = (1 - d / 90) * 0.06;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(124,58,237,${a})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }

      // Center glow
      const grd = ctx.createRadialGradient(CX, CY, 0, CX, CY, 80);
      grd.addColorStop(0,   `rgba(124,58,237,${0.08 + 0.04 * Math.sin(t * 1.4)})`);
      grd.addColorStop(1,   'rgba(124,58,237,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);

      aId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(aId);
  }, []);

  return (
    <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
  );
}

export default function NotFoundPage() {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: '#050505',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      <div className="noise-overlay" />
      <CollapseCanvas />

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 48px' }}>
        {/* Signal lost indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '36px' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '50%',
            border: '1px solid rgba(124,58,237,0.22)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'signalLost 2.5s ease-in-out infinite',
          }}>
            <div style={{
              width: '12px', height: '12px', borderRadius: '50%',
              background: 'rgba(124,58,237,0.50)',
              animation: 'signalLost 2.5s ease-in-out infinite 0.5s',
            }} />
          </div>
        </div>

        <div className="label-pill" style={{ justifyContent: 'center', marginBottom: '28px' }}>
          <div className="label-dot" style={{ background: 'rgba(220,100,100,0.70)' }} />
          Signal Lost — Node 404
        </div>

        <h1 style={{
          fontFamily: 'IBM Plex Sans, sans-serif',
          fontSize: 'clamp(48px, 7vw, 88px)',
          fontWeight: 700, letterSpacing: '-0.03em',
          color: 'rgba(var(--text-rgb),0.88)', lineHeight: 1.04,
          marginBottom: '20px',
        }}>
          Unable to locate
          <br />
          this intelligence
          <br />
          <em style={{ fontStyle: 'italic', color: 'rgba(124,58,237,0.80)' }}>node.</em>
        </h1>

        <p style={{
          fontFamily: 'IBM Plex Sans, sans-serif',
          fontSize: '14.5px', fontWeight: 300,
          color: 'rgba(var(--text-rgb),0.30)', lineHeight: 1.75,
          marginBottom: '40px', maxWidth: '380px', margin: '0 auto 40px',
        }}>
          The intelligence you are searching for has dissolved into the network.
          Reconnect with the market.
        </p>

        <button
          onClick={() => window.location.href = '/'}
          style={{
            fontFamily: 'IBM Plex Sans, sans-serif',
            fontSize: '13px', fontWeight: 500,
            background: 'transparent',
            color: 'rgba(var(--text-rgb),0.55)',
            border: '1px solid rgba(var(--text-rgb),0.10)',
            borderRadius: '5px',
            padding: '11px 24px',
            cursor: 'pointer',
            letterSpacing: '0.02em',
            transition: 'all 0.22s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(var(--text-rgb),0.22)'; e.currentTarget.style.color = 'rgba(var(--text-rgb),0.85)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(var(--text-rgb),0.10)'; e.currentTarget.style.color = 'rgba(var(--text-rgb),0.55)'; }}
        >
          ← Return to Intelligence
        </button>
      </div>
    </div>
  );
}
