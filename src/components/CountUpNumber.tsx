import { useEffect, useMemo, useRef, useState } from 'react';

interface ParsedMetric {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
}

function parseMetric(raw: string): ParsedMetric | null {
  const match = raw.trim().match(/^([^0-9.-]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const numericStr = match[2];
  const dotIndex = numericStr.indexOf('.');
  return {
    prefix: match[1] ?? '',
    target: Number.parseFloat(numericStr),
    decimals: dotIndex === -1 ? 0 : numericStr.length - dotIndex - 1,
    suffix: match[3] ?? '',
  };
}

function formatMetricNumber(val: number, decimals: number): string {
  return decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
}

interface CountUpNumberProps {
  value: string;
  durationMs?: number;
  className?: string;
}

export function CountUpNumber({
  value,
  durationMs = 1450,
  className,
}: CountUpNumberProps) {
  const parsed = useMemo(() => parseMetric(value), [value]);
  const containerRef = useRef<HTMLSpanElement | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hasEnteredView, setHasEnteredView] = useState(false);

  const initialFormatted = parsed
    ? formatMetricNumber(prefersReducedMotion ? parsed.target : 0, parsed.decimals)
    : '';
  const [displayNumber, setDisplayNumber] = useState<string>(initialFormatted);
  const lastFormattedRef = useRef<string>(initialFormatted);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches && parsed) {
        const finalStr = formatMetricNumber(parsed.target, parsed.decimals);
        lastFormattedRef.current = finalStr;
        setDisplayNumber(finalStr);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [parsed]);

  useEffect(() => {
    if (!parsed || prefersReducedMotion) {
      setHasEnteredView(true);
      if (parsed) {
        const finalStr = formatMetricNumber(parsed.target, parsed.decimals);
        lastFormattedRef.current = finalStr;
        setDisplayNumber(finalStr);
      }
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
  }, [prefersReducedMotion, parsed]);

  useEffect(() => {
    if (!parsed || prefersReducedMotion || !hasEnteredView) return;

    let rafId = 0;
    let startTime: number | null = null;
    const { target, decimals } = parsed;

    function tick(now: number) {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = progress < 1 ? eased * target : target;
      const nextFormatted = formatMetricNumber(nextValue, decimals);

      if (nextFormatted !== lastFormattedRef.current) {
        lastFormattedRef.current = nextFormatted;
        setDisplayNumber(nextFormatted);
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [hasEnteredView, prefersReducedMotion, parsed, durationMs]);

  if (!parsed) {
    return (
      <span ref={containerRef} className={className}>
        {value}
      </span>
    );
  }

  return (
    <span ref={containerRef} className={className} aria-label={value}>
      <span aria-hidden="true">
        {parsed.prefix}
        {displayNumber}
        {parsed.suffix}
      </span>
    </span>
  );
}
