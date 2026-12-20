import { useEffect, useRef } from 'react';
import { useCms } from './CmsProvider';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

/**
 * Festive drifting snow overlay for the Site-416 Home Page.
 * Snowflakes drift down and organically accumulate in a soft snowbank along the bottom
 * of the viewport; scrolling shakes off the accumulated snow in physics-driven puffs.
 */
export function ChristmasSnow() {
  const { editMode, activeRoute } = useCms();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const disabled = editMode || activeRoute === '/admin';

  useEffect(() => {
    if (disabled) return;
    // Active during the winter holiday season (Dec 1 - Jan 24); automatically turns off on Jan 25
    const now = new Date();
    const month = now.getMonth(); // 0 = Jan, 11 = Dec
    const day = now.getDate();
    const isSnowSeason = month === 11 || (month === 0 && day < 25);
    if (!isSnowSeason) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const COL_STEP = 6;
    const MAX_DRIFT_HEIGHT = 28;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let cols = Math.ceil(width / COL_STEP) + 2;
    let pile = new Float32Array(cols);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextCols = Math.ceil(width / COL_STEP) + 2;
      const nextPile = new Float32Array(nextCols);
      for (let i = 0; i < Math.min(nextCols, pile.length); i++) {
        nextPile[i] = pile[i];
      }
      cols = nextCols;
      pile = nextPile;
    };
    resize();

    const flakeCount = Math.min(60, Math.max(30, Math.floor(width / 26)));
    const flakes: Flake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.0,
      vy: 0.32 + Math.random() * 0.62,
      vx: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.42 + Math.random() * 0.48,
    }));

    const bursts: BurstParticle[] = [];
    let lastScrollY = window.scrollY;

    const depositSnow = (x: number, amount: number) => {
      const centerIdx = Math.round(x / COL_STEP);
      const radius = 5;
      for (let offset = -radius; offset <= radius; offset++) {
        const idx = centerIdx + offset;
        if (idx >= 0 && idx < cols) {
          const weight = Math.exp(-(offset * offset) / 7.5);
          pile[idx] = Math.min(MAX_DRIFT_HEIGHT, pile[idx] + amount * weight);
        }
      }
    };

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      if (dy < 2) return;

      const shakeFactor = Math.min(0.65, dy / 110);
      for (let i = 0; i < cols; i++) {
        if (pile[i] > 0.6) {
          const shed = pile[i] * shakeFactor * (0.65 + Math.random() * 0.55);
          pile[i] = Math.max(0, pile[i] - shed);
          if (shed > 0.45 && bursts.length < 180 && Math.random() < 0.45) {
            bursts.push({
              x: i * COL_STEP + (Math.random() - 0.5) * COL_STEP,
              y: height - pile[i] - 2,
              vx: (Math.random() - 0.5) * 2.6,
              vy: -(1.2 + Math.random() * Math.min(4.2, dy * 0.08 + 1.5)),
              r: 1.2 + Math.random() * 1.8,
              alpha: 0.75 + Math.random() * 0.25,
            });
          }
        }
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let tick = 0;

    const frame = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Smooth snowbank slightly every few frames so drifts stay natural and wavy
      if (Math.floor(tick * 60) % 4 === 0) {
        for (let i = 1; i < cols - 1; i++) {
          pile[i] = pile[i] * 0.94 + (pile[i - 1] + pile[i + 1]) * 0.03;
        }
      }

      // Draw falling snowflakes
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx + Math.sin(tick + f.phase) * 0.3;
        if (f.x < -5) f.x = width + 5;
        if (f.x > width + 5) f.x = -5;

        const colIdx = Math.max(0, Math.min(cols - 1, Math.round(f.x / COL_STEP)));
        const groundY = height - pile[colIdx];
        if (f.y >= groundY) {
          depositSnow(f.x, f.r * 0.065);
          f.y = -6 - Math.random() * 20;
          f.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 244, 255, ${f.alpha})`;
        ctx.fill();
      }

      // Update & draw scroll shake-off burst particles
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.alpha -= 0.022;
        if (p.alpha <= 0 || p.y > height + 10) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 238, 252, ${p.alpha})`;
        ctx.fill();
      }

      // Draw accumulated undulating snowbank at bottom of viewport
      let maxH = 0;
      for (let i = 0; i < cols; i++) {
        if (pile[i] > maxH) maxH = pile[i];
      }
      if (maxH > 0.35) {
        ctx.beginPath();
        ctx.moveTo(0, height);
        ctx.lineTo(0, height - pile[0]);
        for (let i = 1; i < cols; i++) {
          const prevX = (i - 1) * COL_STEP;
          const prevY = height - pile[i - 1];
          const currX = i * COL_STEP;
          const currY = height - pile[i];
          const midX = (prevX + currX) * 0.5;
          const midY = (prevY + currY) * 0.5;
          ctx.quadraticCurveTo(prevX, prevY, midX, midY);
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, height - maxH - 2, 0, height);
        grad.addColorStop(0, 'rgba(240, 247, 255, 0.94)');
        grad.addColorStop(1, 'rgba(212, 227, 244, 0.88)');
        ctx.fillStyle = grad;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-cms-ignore="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
