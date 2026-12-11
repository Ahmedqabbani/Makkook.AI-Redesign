import { useEffect, useRef, useState } from 'react';
import { FlexIcon } from './FlexIcon';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from './ScrollReveal';
import { INDUSTRY_SUITES } from '../data/makkookData';

interface IndustrySuitesSectionProps {
  onNavigate: (path: string) => void;
}

export function IndustrySuitesSection({ onNavigate }: IndustrySuitesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    let rafId = 0;
    let isNearViewport = true;

    function updateActiveFromScroll() {
      rafId = 0;
      if (!isNearViewport) return;
      const anchorY = (window.innerHeight || 900) * 0.45;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - anchorY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
    }

    function onScroll() {
      if (!isNearViewport || rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveFromScroll);
    }

    let observer: IntersectionObserver | null = null;
    if (sectionRef.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          isNearViewport = visible;
          if (visible) {
            onScroll();
          }
        },
        { rootMargin: '200px 0px' },
      );
      observer.observe(sectionRef.current);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActiveFromScroll();

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="industry-suites"
      className="scroll-mt-16 border-b border-white/[0.06] py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Cols: Sticky Editorial Anchor */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollReveal direction="left">
              <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
                03 · Industry Suites
              </p>
              <h2 className="text-[clamp(1.22rem,2.8vw,2.4rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-3 sm:mb-4">
                Four Purpose-Built DIOS Configurations
              </h2>
              <p className="max-w-md text-[12.5px] sm:text-base leading-[1.55] sm:leading-[1.65] text-[#949499] mb-6 sm:mb-8">
                Each suite encodes the exact constraints, capacity limits, and financial
                trade-offs of its operational domain—deploying cleanly above your existing
                systems.
              </p>

              <button
                type="button"
                onClick={() => onNavigate('/suites')}
                className="inline-flex min-h-[44px] sm:min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-5 py-2.5 text-sm font-medium text-[#E5E5EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-[#FF5A26] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
              >
                <span>Compare All Suites</span>
                <FlexIcon name="arrow-right" className="h-4 w-4" />
              </button>
            </ScrollReveal>
          </div>

          {/* Right 7 Cols: 4 Calm, Uniform-Height Suite Cards */}
          <ScrollStagger className="space-y-3.5 sm:space-y-4 lg:col-span-7">
            {INDUSTRY_SUITES.map((suite, idx) => {
              const isHighlighted = idx === activeIndex;
              return (
                <ScrollStaggerItem key={suite.id}>
                  <button
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => onNavigate(`/suites/${suite.id}`)}
                  aria-label={`Explore ${suite.name}`}
                  className={`group block w-full rounded-2xl border p-5 sm:p-7 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26] ${
                    isHighlighted
                      ? 'border-[#FF5A26]/40 bg-[radial-gradient(circle_at_95%_10%,rgba(255,90,38,0.11),#151515_56%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]'
                      : 'border-white/[0.08] bg-[#131313] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-white/[0.18] hover:bg-[#161616]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5 sm:mb-3">
                    <div className="flex items-center gap-1.5 sm:gap-2 text-[clamp(10px,2.7vw,12px)] leading-snug min-w-0">
                      <span className="font-semibold text-[#FF5A26] tabular-nums shrink-0">
                        {suite.index}
                      </span>
                      <span aria-hidden="true" className="text-white/25 shrink-0">
                        ·
                      </span>
                      <span className="truncate text-[#949499]">{suite.tagline}</span>
                    </div>

                    <FlexIcon
                      name="arrow-up-right"
                      className={`mt-0.5 h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isHighlighted ? 'text-[#FF5A26]' : 'text-[#6E6E73] group-hover:text-white'
                      }`}
                    />
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-white mb-2">
                    {suite.name}
                  </h3>

                  <p className="max-w-2xl text-[12.5px] sm:text-sm leading-[1.55] sm:leading-[1.65] text-[#949499]">
                    {suite.executiveSummary}
                  </p>

                  <div className="mt-4 sm:mt-5 grid grid-cols-3 gap-1.5 sm:gap-4 border-t border-white/[0.06] pt-3.5 sm:pt-4">
                    {suite.targetOutcomes.map((outcome, oIdx) => (
                      <div key={outcome.metric} className="min-w-0">
                        <span
                          className={`block text-[clamp(7.5px,2.25vw,10.5px)] sm:text-sm font-semibold leading-tight tracking-[-0.015em] sm:tracking-[-0.01em] tabular-nums whitespace-nowrap ${
                            oIdx === 0 && isHighlighted ? 'text-[#FF5A26]' : 'text-white'
                          }`}
                        >
                          {outcome.metric}
                        </span>
                      </div>
                    ))}
                  </div>
                </button>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStagger>
        </div>
      </div>
    </section>
  );
}
