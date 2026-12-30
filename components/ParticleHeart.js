import { useEffect, useRef } from 'react';

/**
 * Lightweight 60fps Canvas 2D glowing particle heart constellation
 * inspired by the video's closing contact visual (00:32–00:36).
 */
export default function ParticleHeart() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const colors = [
      '#ef4444',
      '#f87171',
      '#fb923c',
      '#fbbf24',
      '#dc2626',
      '#fca5a5',
      '#f43f5e'
    ];

    const particles = [];
    const total = 150;

    for (let i = 0; i < total; i++) {
      // Heart parametric distribution with slight interior scatter
      const t = (Math.PI * 2 * i) / total + Math.random() * 0.15;
      const spread = 0.25 + Math.pow(Math.random(), 0.55) * 0.78;
      const hx = 16 * Math.pow(Math.sin(t), 3) * spread;
      const hy =
        -(
          13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t)
        ) * spread;

      particles.push({
        baseX: hx,
        baseY: hy,
        r: 1.8 + Math.random() * 3.1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.8 + Math.random() * 1.4,
        drift: 1.5 + Math.random() * 2.8,
        color: colors[i % colors.length],
        alpha: 0.55 + Math.random() * 0.45
      });
    }

    let width = 340;
    let height = 300;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || 340;
      height = rect.height || 300;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    };
    canvas.addEventListener('pointermove', onMove);

    let rafId;
    const start = performance.now();

    const draw = (now) => {
      const elapsed = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2 + (prefersReduced ? 0 : mouseX * 0.45);
      const cy = height / 2 + 6 + (prefersReduced ? 0 : mouseY * 0.45);
      const scale = Math.min(width, height) / 42;
      const pulse = prefersReduced ? 1 : 1 + Math.sin(elapsed * 1.8) * 0.035;

      // Soft crimson glow behind heart
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 19);
      grad.addColorStop(0, 'rgba(220, 38, 38, 0.25)');
      grad.addColorStop(0.6, 'rgba(127, 29, 29, 0.08)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 19, 0, Math.PI * 2);
      ctx.fill();

      for (const p of particles) {
        const wobbleX = prefersReduced
          ? 0
          : Math.sin(elapsed * p.speed + p.phase) * p.drift;
        const wobbleY = prefersReduced
          ? 0
          : Math.cos(elapsed * p.speed * 0.9 + p.phase) * p.drift;

        const x = cx + p.baseX * scale * pulse + wobbleX;
        const y = cy + p.baseY * scale * pulse + wobbleY;

        ctx.globalAlpha = prefersReduced
          ? p.alpha
          : p.alpha * (0.72 + Math.sin(elapsed * 2 + p.phase) * 0.28);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center">
      <canvas
        ref={canvasRef}
        className="w-full max-w-[340px] h-[270px] sm:h-[300px]"
        aria-hidden="true"
      />
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim mt-2 text-center">
        Open to internships, freelance &amp; collaborations
      </p>
    </div>
  );
}
