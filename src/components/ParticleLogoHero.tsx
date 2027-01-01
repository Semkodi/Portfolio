import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

/**
 * Interactive cursor-reactive particle wordmark ("SEMKODI") inspired by AXON.
 * Ultra-lightweight Canvas2D, zero external assets, respects reduced motion.
 */
export function ParticleLogoHero({ word = 'SEMKODI' }: { word?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const sampleWord = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen text mask
      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.round(width));
      off.height = Math.max(1, Math.round(height));
      const octx = off.getContext('2d');
      if (!octx) return;

      const fontSize = Math.max(46, Math.min(180, width * 0.145));
      octx.fillStyle = '#ffffff';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = `700 ${fontSize}px Inter, system-ui, sans-serif`;
      octx.fillText(word, width / 2, height * 0.42);

      const image = octx.getImageData(0, 0, off.width, off.height).data;
      const step = width < 640 ? 6 : 7;
      const next: Particle[] = [];

      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const alpha = image[(y * off.width + x) * 4 + 3];
          if (alpha > 120) {
            next.push({
              x,
              y,
              ox: x,
              oy: y,
              vx: 0,
              vy: 0,
              r: width < 640 ? 1.0 : 1.25,
              alpha: 0.24 + (alpha / 255) * 0.32,
            });
          }
        }
      }
      particles = next;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.ox, p.oy, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = 110;
      const radiusSq = radius * radius;

      for (const p of particles) {
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 3.8;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Spring back to origin
        p.vx += (p.ox - p.x) * 0.06;
        p.vy += (p.oy - p.y) * 0.06;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.min(1, Math.hypot(p.x - p.ox, p.y - p.oy) / 24);
        const alpha = p.alpha + disp * 0.42;
        ctx.fillStyle = disp > 0.25
          ? `rgba(186, 212, 255, ${Math.min(0.95, alpha)})`
          : `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + disp * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const onLeave = () => {
      mouse.active = false;
    };

    sampleWord();
    if (reducedMotion) {
      drawStatic();
    } else {
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerleave', onLeave);
      tick();
    }

    const onResize = () => {
      sampleWord();
      if (reducedMotion) drawStatic();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [word]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-55"
    />
  );
}
