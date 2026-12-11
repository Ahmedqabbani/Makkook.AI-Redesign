import { useEffect, useRef, useState } from 'react';
import {
  computeStarOpacity,
  createStarDropField,
  stepStarDropField,
  type StarParticle,
} from '../utils/starDropField';

interface StarRenderMetrics {
  tailDx: number;
  tailDy: number;
  lineWidth: number;
}

export function StarDropBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [starCount, setStarCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: StarParticle[] = [];
    let metrics: StarRenderMetrics[] = [];
    let currentStarCount = 0;

    function computeMetrics(field: StarParticle[]): StarRenderMetrics[] {
      return field.map((star) => {
        const speedMag = Math.hypot(star.speedX, star.speedY) || 1;
        return {
          tailDx: (star.speedX / speedMag) * star.tailLength,
          tailDy: (star.speedY / speedMag) * star.tailLength,
          lineWidth: Math.max(1.0, star.radius * 0.9),
        };
      });
    }

    function resizeCanvas(force = false) {
      if (!canvas || !ctx) return;
      const container = canvas.parentElement;
      const nextWidth = container?.clientWidth || window.innerWidth;
      const nextHeight = container?.clientHeight || window.innerHeight;

      if (!force && nextWidth === width && Math.abs(nextHeight - height) < 120) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      const rect = container?.getBoundingClientRect();
      const visualScale = rect && width > 0 ? rect.width / width : 1;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelScale = dpr * visualScale;
      canvas.width = Math.round(width * pixelScale);
      canvas.height = Math.round(height * pixelScale);
      ctx.setTransform(pixelScale, 0, 0, pixelScale, 0, 0);
      stars = createStarDropField(width, height);
      metrics = computeMetrics(stars);
      if (stars.length !== currentStarCount) {
        currentStarCount = stars.length;
        setStarCount(currentStarCount);
      }
    }

    function drawFrame(elapsedSeconds: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        const m = metrics[i];
        const tailX = star.x - m.tailDx;
        const tailY = star.y - m.tailDy;

        // Skip stars completely outside the viewport
        if (
          tailX > width + star.radius ||
          tailY > height + star.radius ||
          star.x < -star.radius ||
          star.y < -star.radius
        ) {
          continue;
        }

        const alpha = Math.round(computeStarOpacity(star, elapsedSeconds) * 1000) / 1000;
        const midAlpha = Math.round(alpha * 400) / 1000;
        const headAlpha = Math.min(0.95, Math.round(alpha * 1250) / 1000);

        const grad = ctx.createLinearGradient(tailX, tailY, star.x, star.y);
        grad.addColorStop(0, 'rgba(255, 98, 42, 0)');
        grad.addColorStop(0.5, `rgba(255, 98, 42, ${midAlpha})`);
        grad.addColorStop(1, `rgba(255, 98, 42, ${alpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = m.lineWidth;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(star.x, star.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 98, 42, ${headAlpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    resizeCanvas(true);
    drawFrame(0);

    let resizeRaf = 0;
    function handleResize() {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        resizeCanvas(false);
        if (prefersReducedMotion) drawFrame(0);
      });
    }

    window.addEventListener('resize', handleResize, { passive: true });

    if (prefersReducedMotion) {
      return () => {
        if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
        window.removeEventListener('resize', handleResize);
      };
    }

    let frameId = 0;
    const startTime = performance.now();
    let prevTime = startTime;

    function tick(now: number) {
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
      const elapsed = (now - startTime) / 1000;
      prevTime = now;

      stars = stepStarDropField(stars, width, height, dt);
      drawFrame(elapsed);
      frameId = window.requestAnimationFrame(tick);
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        if (frameId) {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
      } else {
        prevTime = performance.now();
        if (!frameId) {
          frameId = window.requestAnimationFrame(tick);
        }
      }
    }

    if (!document.hidden) {
      frameId = window.requestAnimationFrame(tick);
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div
      data-testid="stars-drop-bg"
      data-star-count={starCount}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
