import { useEffect, useRef, useState } from 'react';

type TypewriterPhase = 'typing' | 'holding' | 'erasing' | 'waiting';

interface TypewriterTextProps {
  text: string;
  className?: string;
  typingMs?: number;
  erasingMs?: number;
  holdMs?: number;
  waitMs?: number;
}

export function TypewriterText({
  text,
  className = '',
  typingMs = 72,
  erasingMs = 38,
  holdMs = 3600,
  waitMs = 480,
}: TypewriterTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [isInView, setIsInView] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(() =>
    typeof document !== 'undefined' ? !document.hidden : true,
  );
  const [typedCount, setTypedCount] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? text.length
      : 0,
  );
  const [phase, setPhase] = useState<TypewriterPhase>('typing');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) {
        setTypedCount(text.length);
        setPhase('holding');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [text]);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsPageVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return () => document.removeEventListener('visibilitychange', onVisibilityChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isInView || !isPageVisible) return;

    let delay = typingMs;
    if (phase === 'holding') delay = holdMs;
    else if (phase === 'erasing') delay = erasingMs;
    else if (phase === 'waiting') delay = waitMs;

    const timer = window.setTimeout(() => {
      if (phase === 'typing') {
        if (typedCount < text.length) {
          setTypedCount((count) => count + 1);
        } else {
          setPhase('holding');
        }
      } else if (phase === 'holding') {
        setPhase('erasing');
      } else if (phase === 'erasing') {
        if (typedCount > 0) {
          setTypedCount((count) => count - 1);
        } else {
          setPhase('waiting');
        }
      } else {
        setPhase('typing');
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    phase,
    typedCount,
    text,
    typingMs,
    erasingMs,
    holdMs,
    waitMs,
    prefersReducedMotion,
    isInView,
    isPageVisible,
  ]);

  const isActivelyTyping =
    !prefersReducedMotion && (phase === 'typing' || phase === 'erasing');

  return (
    <span
      ref={containerRef}
      className={`relative inline-block whitespace-nowrap ${className}`}
      aria-label={text}
    >
      <span aria-hidden="true" className="invisible select-none">
        {text}
      </span>
      <span aria-hidden="true" className="absolute left-0 top-0 whitespace-nowrap">
        {text.slice(0, typedCount)}
        {!prefersReducedMotion && (
          <span
            className={`ml-[0.05em] inline-block h-[0.84em] w-[0.06em] translate-y-[0.07em] rounded-[1px] bg-current ${
              isActivelyTyping ? 'opacity-100' : 'animate-typewriter-cursor'
            }`}
          />
        )}
      </span>
    </span>
  );
}
