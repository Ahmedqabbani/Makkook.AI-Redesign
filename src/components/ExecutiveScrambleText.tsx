import { useEffect, useMemo, useRef, useState } from 'react';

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
  const chars = useMemo(() => Array.from(text), [text]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [frameState, setFrameState] = useState<{ lockedCount: number; tickSeed: number }>(
    () => ({
      lockedCount:
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? text.length
          : 0,
      tickSeed: 0,
    }),
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) {
        setFrameState({ lockedCount: text.length, tickSeed: 0 });
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [text]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setHasEnteredView(true);
      setFrameState({ lockedCount: text.length, tickSeed: 0 });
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

    let lastLocked = 0;
    let currentSeed = 1;
    setFrameState({ lockedCount: 0, tickSeed: 1 });

    const startTime = performance.now();
    let lastGlyphUpdate = startTime;
    let rafId = 0;

    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Slight ease-out sweep so the final "(DIOS)" locks in crisply
      const eased = 1 - Math.pow(1 - progress, 1.35);
      const nextLocked = progress < 1 ? Math.floor(eased * text.length) : text.length;
      const shouldAdvanceGlyph = now - lastGlyphUpdate >= frameIntervalMs;

      if (shouldAdvanceGlyph) {
        lastGlyphUpdate = now;
        currentSeed += 1;
      }

      if (nextLocked !== lastLocked || shouldAdvanceGlyph) {
        lastLocked = nextLocked;
        setFrameState({ lockedCount: nextLocked, tickSeed: currentSeed });
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [hasEnteredView, prefersReducedMotion, text, durationMs, frameIntervalMs]);

  const { lockedCount, tickSeed } = frameState;
  const isDecoding = !prefersReducedMotion && hasEnteredView && lockedCount < text.length;

  return (
    <span ref={containerRef} className={className} aria-label={text}>
      <span aria-hidden="true">
        {prefersReducedMotion || (!isDecoding && hasEnteredView)
          ? text
          : chars.map((char, index) => {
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
