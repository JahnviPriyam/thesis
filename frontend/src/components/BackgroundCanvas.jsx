import { useEffect, useRef } from 'react';

export default function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    let time = 0;
    let W = 0, H = 0;

    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // ── Layer 2: Stars — fixed positions, only twinkle
    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 0.65 + 0.08,
      base: Math.random() * 0.32 + 0.03,
      phase: Math.random() * Math.PI * 2,
      spd: Math.random() * 0.005 + 0.0015,
    }));

    // ── Layer 1: Dust — slow drift
    const dust = Array.from({ length: 90 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.2 + 0.15,
      base: Math.random() * 0.14 + 0.025,
      vx: (Math.random() - 0.5) * 0.055,
      vy: (Math.random() - 0.5) * 0.042,
      phase: Math.random() * Math.PI * 2,
      spd: Math.random() * 0.007 + 0.002,
    }));

    // ── Layer 3: Neural network — slow drift, connect near nodes
    const nodes = Array.from({ length: 22 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.025,
      vy: (Math.random() - 0.5) * 0.025,
      r: Math.random() * 1.0 + 0.3,
    }));

    // ── Layer 4: Flow particles — curved paths
    const flow = Array.from({ length: 35 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 0.9 + 0.15,
      base: Math.random() * 0.08 + 0.015,
      angle: Math.random() * Math.PI * 2,
      spd: Math.random() * 0.10 + 0.03,
      drift: (Math.random() - 0.5) * 0.0012,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      time += 0.0035;

      // ── Stars (twinkle only, no movement)
      stars.forEach(s => {
        s.phase += s.spd;
        const a = s.base * (0.35 + 0.65 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(var(--text-rgb),${a})`;
        ctx.fill();
      });

      // ── Neural net
      nodes.forEach((n, i) => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;

        nodes.slice(i + 1).forEach(m => {
          const dx = m.x - n.x, dy = m.y - n.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 260) {
            const a = (1 - d / 260) * 0.045;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(124,58,237,${a})`;
            ctx.lineWidth = 0.3;
            ctx.stroke();
          }
        });

        // node dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(124,58,237,0.09)';
        ctx.fill();
      });

      // ── Dust
      dust.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        p.phase += p.spd;
        const a = p.base * (0.45 + 0.55 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(var(--text-rgb),${a})`;
        ctx.fill();
      });

      // ── Flow particles
      flow.forEach(p => {
        p.angle += p.drift;
        p.x += Math.cos(p.angle) * p.spd;
        p.y += Math.sin(p.angle) * p.spd;
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220,220,228,${p.base})`;
        ctx.fill();
      });

      // ── Subtle volumetric radial — center right light
      const grd = ctx.createRadialGradient(W * 0.62, H * 0.45, 0, W * 0.62, H * 0.45, W * 0.38);
      grd.addColorStop(0,   'rgba(124,58,237,0.028)');
      grd.addColorStop(0.5, 'rgba(124,58,237,0.008)');
      grd.addColorStop(1,   'rgba(124,58,237,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="bg-canvas"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
    />
  );
}
