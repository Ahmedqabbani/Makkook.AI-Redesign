import { useEffect, useRef, useState } from 'react';

const UPPER_GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
const LOWER_GLYPHS = 'abcdefghjkmnpqrstuvwxyz023456789';

function pickGlyph(originalChar: string, seed: number): string {
  if (originalChar === ' ' || originalChar === '(' || originalChar === ')') {
    return originalChar;
  }
  const pool =
    originalChar >= 'A' && originalChar <= 'Z' ? UPPER_GLYPHS : LOWER_GLYPHS;
  return pool[Math.abs(seed) % pool.length];
}

interface ExecutiveScrambleTextProps {
  text: string;
  className?: string;
  durationMs?: number;
  frameIntervalMs?: number;
}

export function ExecutiveScrambleText({
  text,
  className = '',
  durationMs = 1400,
  frameIntervalMs = 52,
}: ExecutiveScrambleTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [lockedCount, setLockedCount] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? text.length
      : 0,
  );
  const [tickSeed, setTickSeed] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) {
        setLockedCount(text.length);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [text]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setHasEnteredView(true);
      setLockedCount(text.length);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setHasEnteredView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEnteredView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);

    const rafId = window.requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      if (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.top < window.innerHeight &&
        rect.bottom > 0
      ) {
        setHasEnteredView(true);
        observer.disconnect();
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [prefersReducedMotion, text]);

  useEffect(() => {
    if (prefersReducedMotion || !hasEnteredView) return;

    setLockedCount(0);
    setTickSeed(1);

    const startTime = performance.now();
    let lastGlyphUpdate = startTime;
    let rafId = 0;

    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Slight ease-out sweep so the final "(DIOS)" locks in crisply
      const eased = 1 - Math.pow(1 - progress, 1.35);
      const nextLocked = Math.floor(eased * text.length);

      setLockedCount(nextLocked);

      if (now - lastGlyphUpdate >= frameIntervalMs) {
        lastGlyphUpdate = now;
        setTickSeed((s) => s + 1);
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setLockedCount(text.length);
      }
    }

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [hasEnteredView, prefersReducedMotion, text, durationMs, frameIntervalMs]);

  const isDecoding = !prefersReducedMotion && hasEnteredView && lockedCount < text.length;

  return (
    <span ref={containerRef} className={className} aria-label={text}>
      <span aria-hidden="true">
        {Array.from(text).map((char, index) => {
          if (prefersReducedMotion || (!isDecoding && hasEnteredView)) {
            return char;
          }

          if (!hasEnteredView) {
            return (
              <span key={index} className="text-[#949499]/50">
                {char === ' ' ? ' ' : pickGlyph(char, index * 7 + 3)}
              </span>
            );
          }

          if (index < lockedCount) {
            return (
              <span key={index} className="text-white">
                {char}
              </span>
            );
          }

          if (char === ' ') {
            return ' ';
          }

          const isFrontier = index <= lockedCount + 1;
          const scrambled = pickGlyph(char, index * 13 + tickSeed * 17);

          return (
            <span
              key={index}
              className={
                isFrontier
                  ? 'text-[#FF5A26] transition-colors duration-75'
                  : 'text-[#949499]/65'
              }
            >
              {scrambled}
            </span>
          );
        })}
      </span>
    </span>
  );
}
