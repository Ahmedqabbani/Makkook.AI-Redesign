import { useEffect, useMemo, useRef, useState } from 'react';
import { FlexIcon, type FlexIconName } from './FlexIcon';
import { ScrollReveal } from './ScrollReveal';
import { CREDIBILITY_METRICS } from '../data/makkookData';

function parseMetricValue(raw: string): { target: number; suffix: string } {
  const match = raw.trim().match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: raw };
  return {
    target: Number.parseInt(match[1], 10),
    suffix: match[2] ?? '',
  };
}

function AnimatedMetricNumber({
  value,
  active,
  durationMs = 1100,
}: {
  value: string;
  active: boolean;
  durationMs?: number;
}) {
  const { target, suffix } = useMemo(() => parseMetricValue(value), [value]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const initialCount = prefersReducedMotion ? target : 0;
  const [count, setCount] = useState<number>(initialCount);
  const lastCountRef = useRef<number>(initialCount);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches && lastCountRef.current !== target) {
        lastCountRef.current = target;
        setCount(target);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [target]);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion) {
      if (lastCountRef.current !== target) {
        lastCountRef.current = target;
        setCount(target);
      }
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;

    function tick(now: number) {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextCount = progress < 1 ? Math.round(eased * target) : target;

      if (nextCount !== lastCountRef.current) {
        lastCountRef.current = nextCount;
        setCount(nextCount);
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [active, prefersReducedMotion, target, durationMs]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

const METRIC_ICONS: Record<string, FlexIconName> = {
  'Peer-Reviewed Papers': 'book-open',
  'International Award': 'award',
  'AI Projects': 'rocket',
  Industries: 'building',
  Countries: 'globe',
};

const METRIC_SUBTEXT: Record<string, string> = {
  'Peer-Reviewed Papers': 'Across leadership & research core',
  'International Award': 'Global recognition for algorithmic rigor',
  'AI Projects': 'Live engines across plants & fleets',
  Industries: 'Manufacturing, retail & logistics',
  Countries: 'Active across 7+ global markets',
};

export function CredibilityBand() {
  const [metricsVisible, setMetricsVisible] = useState(false);
  const metricsGridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = metricsGridRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMetricsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMetricsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);

    const rafId = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.top < window.innerHeight &&
        rect.bottom > 0
      ) {
        setMetricsVisible(true);
        observer.disconnect();
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const scienceMetrics = CREDIBILITY_METRICS.filter(
    (m) => m.group === 'Scientific Foundation',
  );
  const enterpriseMetrics = CREDIBILITY_METRICS.filter(
    (m) => m.group === 'Enterprise Impact',
  );

  return (
    <section className="border-b border-white/[0.06] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
            {/* Left Editorial Authority Column */}
            <ScrollReveal
              direction="left"
              className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_0%_0%,rgba(255,90,38,0.12),#141414_62%)] p-5 sm:p-7 lg:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-3 sm:mb-4">
                  05 · Empirical Authority
                </p>
                <h2 className="text-[clamp(1.25rem,2.4vw,2.15rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-3 sm:mb-4">
                  Validated by Science. Proven by Industry.
                </h2>
                <p className="text-sm leading-[1.65] text-[#949499]">
                  Every DIOS deployment is anchored in peer-reviewed operations research
                  and stress-tested in live multi-site factories, warehouses, and retail
                  networks.
                </p>
              </div>

              <div className="mt-6 sm:mt-8 border-t border-white/[0.08] pt-5 grid grid-cols-2 gap-3 sm:gap-4">
                <div className="min-w-0">
                  <div className="text-[clamp(10.5px,3vw,12px)] sm:text-xs font-medium text-white whitespace-nowrap">
                    Scientific Foundation
                  </div>
                  <div className="mt-0.5 text-[clamp(8.5px,2.45vw,11.5px)] sm:text-xs text-[#6E6E73] whitespace-nowrap">
                    Mathematical optimization IP
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="text-[clamp(10.5px,3vw,12px)] sm:text-xs font-medium text-white whitespace-nowrap">
                    Enterprise Impact
                  </div>
                  <div className="mt-0.5 text-[clamp(8.5px,2.45vw,11.5px)] sm:text-xs text-[#6E6E73] whitespace-nowrap">
                    Production scale execution
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Structured 2 + 3 Nested Metric Matrix */}
            <ScrollReveal
              direction="right"
              delay={0.06}
              className="lg:col-span-8 flex"
            >
            <div
              ref={metricsGridRef}
              className="w-full flex flex-col gap-2.5 sm:gap-3 rounded-2xl border border-white/[0.08] bg-[#131313] p-2.5 sm:p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              <div className="grid grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-2">
                {scienceMetrics.map((item) => {
                  const iconName = METRIC_ICONS[item.label] ?? 'book-open';
                  return (
                    <div
                      key={item.label}
                      className="group flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#181818] p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-white/[0.15] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                        <span className="text-xs font-medium text-[#949499]">
                          {item.group}
                        </span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#131313] text-[#C8C8CC]">
                          <FlexIcon name={iconName} className="h-4 w-4" />
                        </div>
                      </div>
                      <div>
                        <div className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums">
                          <AnimatedMetricNumber value={item.value} active={metricsVisible} />
                        </div>
                        <div className="mt-2 sm:mt-2.5 text-sm font-medium text-white">
                          {item.label}
                        </div>
                        <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-[#6E6E73]">
                          {METRIC_SUBTEXT[item.label]}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-3">
                {enterpriseMetrics.map((item) => {
                  const iconName = METRIC_ICONS[item.label] ?? 'rocket';
                  return (
                    <div
                      key={item.label}
                      className="group flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#181818] p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-white/[0.15] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                        <span className="text-xs font-medium text-[#949499]">
                          {item.group}
                        </span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#131313] text-[#C8C8CC]">
                          <FlexIcon name={iconName} className="h-4 w-4" />
                        </div>
                      </div>
                      <div>
                        <div className="text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums">
                          <AnimatedMetricNumber value={item.value} active={metricsVisible} />
                        </div>
                        <div className="mt-2 sm:mt-2.5 text-sm font-medium text-white">
                          {item.label}
                        </div>
                        <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-[#6E6E73]">
                          {METRIC_SUBTEXT[item.label]}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            </ScrollReveal>
          </div>
        </div>
    </section>
  );
}
