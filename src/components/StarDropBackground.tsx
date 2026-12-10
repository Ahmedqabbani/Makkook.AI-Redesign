import { useEffect, useRef, useState } from 'react';
import {
  computeStarOpacity,
  createStarDropField,
  stepStarDropField,
  type StarParticle,
} from '../utils/starDropField';

export function StarDropBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [starCount, setStarCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: StarParticle[] = [];
    let currentStarCount = 0;

    function resizeCanvas(force = false) {
      if (!canvas || !ctx) return;
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;

      if (!force && nextWidth === width && Math.abs(nextHeight - height) < 120) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStarDropField(width, height);
      if (stars.length !== currentStarCount) {
        currentStarCount = stars.length;
        setStarCount(currentStarCount);
      }
    }

    function drawFrame(elapsedSeconds: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        const alpha = Math.round(computeStarOpacity(star, elapsedSeconds) * 1000) / 1000;
        const midAlpha = Math.round(alpha * 400) / 1000;
        const headAlpha = Math.min(0.95, Math.round(alpha * 1250) / 1000);

        const speedMag = Math.hypot(star.speedX, star.speedY) || 1;
        const dirX = star.speedX / speedMag;
        const dirY = star.speedY / speedMag;
        const tailX = star.x - dirX * star.tailLength;
        const tailY = star.y - dirY * star.tailLength;

        const grad = ctx.createLinearGradient(tailX, tailY, star.x, star.y);
        grad.addColorStop(0, 'rgba(255, 98, 42, 0)');
        grad.addColorStop(0.5, `rgba(255, 98, 42, ${midAlpha})`);
        grad.addColorStop(1, `rgba(255, 98, 42, ${alpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(1.0, star.radius * 0.9);
        ctx.lineCap = 'round';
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
    let startTime = performance.now();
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
