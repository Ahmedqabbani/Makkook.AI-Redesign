import { useState } from 'react';
import { FlexIcon } from '../components/FlexIcon';
import { HeroTopStars } from '../components/HeroTopStars';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from '../components/ScrollReveal';
import {
  CaseStudyImage,
  FlagshipCaseCard,
  OperationalProofCard,
  getCaseDeploymentMeta,
} from '../components/CaseStudiesShowcase';
import { ConversionSection } from '../components/ConversionSection';
import { CASE_STUDIES } from '../data/makkookData';

interface CasesPageProps {
  caseSlug?: string;
  onNavigate: (path: string) => void;
}

type SectorFilter = 'All' | 'Manufacturing' | 'Supply Chain' | 'Logistics' | 'Retail';

export function CasesPage({ caseSlug, onNavigate }: CasesPageProps) {
  const [sectorFilter, setSectorFilter] = useState<SectorFilter>('All');

  const selectedStudy = caseSlug
    ? CASE_STUDIES.find((c) => c.slug === caseSlug)
    : undefined;

  if (selectedStudy) {
    const related = CASE_STUDIES.filter((c) => c.slug !== selectedStudy.slug).slice(0, 3);
    return (
      <>
        <section className="relative overflow-hidden border-b border-white/[0.06] pt-24 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-16">
          <HeroTopStars />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-[460px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,90,38,0.16)_0%,rgba(15,15,15,0)_72%)] blur-2xl"
          />
          <div className="relative mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
            <button
              type="button"
              onClick={() => onNavigate('/cases')}
              className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 text-xs font-medium text-[#949499] hover:text-[#FF5A26] transition-colors mb-4 sm:mb-6"
            >
              <FlexIcon name="arrow-left" className="h-4 w-4" />
              Back to All Case Studies
            </button>

            <div className="flex items-center gap-2 text-xs text-[#949499] mb-2.5 sm:mb-3">
              <span className="font-medium text-[#FF5A26]">{selectedStudy.sector}</span>
              <span aria-hidden="true">·</span>
              <span>
                {selectedStudy.proofType === 'quantified'
                  ? 'Verified Impact'
                  : 'Deployment Scope'}
              </span>
            </div>

            <h1 className="text-[clamp(1.25rem,3.2vw,2.75rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-5 sm:mb-6">
              {selectedStudy.title}
            </h1>

            <ScrollReveal className="overflow-hidden rounded-xl sm:rounded-2xl border border-white/[0.08] bg-[#141414] mb-6 sm:mb-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <CaseStudyImage
                src={selectedStudy.image}
                alt={selectedStudy.imageAlt}
                sector={selectedStudy.sector}
                className="aspect-[16/9] w-full object-cover"
              />
            </ScrollReveal>

            <ScrollStagger className="grid grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-3 mb-8 sm:mb-10">
              {selectedStudy.headlineStats.map((stat) => (
                <ScrollStaggerItem key={stat.label} className="flex">
                  <div className="w-full rounded-xl border border-white/[0.08] bg-[#181818] p-4 sm:p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                    <div className="text-xl sm:text-2xl font-semibold text-[#FF5A26] tabular-nums">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs text-[#949499]">{stat.label}</div>
                  </div>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>

            <ScrollReveal className="space-y-6 sm:space-y-8 text-[15px] sm:text-base leading-[1.65] sm:leading-[1.7] text-[#949499]">
              <div className="border-t border-white/[0.06] pt-6">
                <h2 className="text-sm font-semibold text-white mb-2.5">
                  <span className="text-[#FF5A26] tabular-nums mr-2">01 ·</span>
                  Case Background
                </h2>
                <p>{selectedStudy.background}</p>
              </div>

              <div className="border-t border-white/[0.06] pt-6">
                <h2 className="text-sm font-semibold text-white mb-2.5">
                  <span className="text-[#FF5A26] tabular-nums mr-2">02 ·</span>
                  Business Challenge
                </h2>
                <ul className="list-disc space-y-2 pl-5">
                  {selectedStudy.challenge.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/[0.06] pt-6">
                <h2 className="text-sm font-semibold text-white mb-2.5">
                  <span className="text-[#FF5A26] tabular-nums mr-2">03 ·</span>
                  DIOS Optimization Solution
                </h2>
                <ul className="list-disc space-y-2 pl-5">
                  {selectedStudy.solution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/[0.06] pt-6">
                <h2 className="text-sm font-semibold text-white mb-2.5">
                  <span className="text-[#FF5A26] tabular-nums mr-2">04 ·</span>
                  Verified Business Impact
                </h2>
                <ul className="list-disc space-y-2 pl-5 text-[#E5E5EA]">
                  {selectedStudy.impact.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#181818] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <h2 className="text-sm font-semibold text-[#FF5A26] mb-1.5">
                  05 · Stack &amp; Integrations
                </h2>
                <p className="text-sm text-[#949499]">
                  {selectedStudy.stackIntegrations}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="border-b border-white/[0.06] py-12 sm:py-14">
          <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
            <ScrollReveal>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-white mb-5 sm:mb-6">
                More Verified Case Studies
              </h2>
            </ScrollReveal>
            <ScrollStagger className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
              {related.map((study, index) => {
                const meta = getCaseDeploymentMeta(study);
                return (
                  <ScrollStaggerItem key={study.slug} className="flex">
                    <article className="group flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_20px_40px_-20px_rgba(0,0,0,0.7)] transition-colors duration-200 hover:border-white/[0.16]">
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-[#101010]">
                      <CaseStudyImage
                        src={study.image}
                        alt={study.imageAlt}
                        sector={study.sector}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/30 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 sm:gap-2 px-4 pb-3 sm:px-6 sm:pb-3.5 text-[11px] sm:text-xs whitespace-nowrap">
                        <span className="font-semibold text-[#FF5A26] tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true" className="text-white/30">
                          ·
                        </span>
                        <span className="font-medium text-white">{study.sector}</span>
                        <span aria-hidden="true" className="text-white/30">
                          ·
                        </span>
                        <span className="text-[#D4D4D8]">
                          {study.proofType === 'quantified'
                            ? 'Verified Impact'
                            : 'Deployment Scope'}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <h3 className="text-[15px] sm:text-lg font-semibold leading-snug tracking-[-0.015em] text-white mb-2">
                          {study.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-[#949499] line-clamp-3 mb-5">
                          {study.summary}
                        </p>
                      </div>

                      <div>
                        <div className="grid grid-cols-3 divide-x divide-white/[0.07] border-y border-white/[0.07] py-4 mb-4">
                          {study.headlineStats.map((stat, statIdx) => (
                            <div
                              key={stat.label}
                              className={`min-w-0 ${
                                statIdx === 0
                                  ? 'pr-1.5 sm:pr-3'
                                  : statIdx === 1
                                    ? 'px-1.5 sm:px-3'
                                    : 'pl-1.5 sm:pl-3'
                              }`}
                            >
                              <div className="text-[clamp(11px,3.2vw,13px)] sm:text-base font-semibold leading-tight tracking-[-0.015em] text-white tabular-nums whitespace-nowrap">
                                {stat.value}
                              </div>
                              <div className="mt-1 sm:mt-1.5 text-[clamp(7.5px,2.2vw,10px)] sm:text-[11px] leading-tight tracking-[-0.01em] sm:tracking-normal text-[#949499] whitespace-nowrap">
                                {stat.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
                          <span className="text-[clamp(8.5px,2.45vw,10.5px)] sm:text-xs text-[#949499] whitespace-nowrap">{meta.stackNote}</span>
                          <button
                            type="button"
                            onClick={() => onNavigate(`/cases/${study.slug}`)}
                            aria-label={`Read case study: ${study.title}`}
                            className="inline-flex min-h-[44px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#181818] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#E5E5EA] hover:border-[#FF5A26] hover:text-[#FF5A26] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
                          >
                            <span>Read Case Study</span>
                            <FlexIcon name="arrow-up-right" className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                  </ScrollStaggerItem>
                );
              })}
            </ScrollStagger>
          </div>
        </section>

        <ConversionSection
          defaultSuite={
            selectedStudy.sector === 'Retail'
              ? 'retail'
              : selectedStudy.sector === 'Logistics'
                ? 'logistics'
                : 'manufacturing'
          }
          headline="Achieve Similar Impact in Your Operation"
          subheadline="Speak with our engineering leads to inspect how this optimization architecture applies to your SKUs, lines, or fleet."
        />
      </>
    );
  }

  const filtered =
    sectorFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.suiteDomains.includes(sectorFilter));

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-24 pb-12 sm:pt-32 sm:pb-14 lg:pt-40 lg:pb-20">
        <HeroTopStars />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[460px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,90,38,0.18)_0%,rgba(15,15,15,0)_72%)] blur-2xl"
        />
        <div className="relative mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <div className="flex flex-wrap items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2">
                Case Studies · Verified Deployments
              </p>
              <h1 className="text-[clamp(1.22rem,3.6vw,3.25rem)] font-semibold leading-[1.12] sm:leading-[1.08] tracking-[-0.03em] text-white mb-2.5 sm:mb-3">
                Discover the ROI of Precision
              </h1>
              <p className="text-[12.5px] sm:text-base text-[#949499]">
                Explore all {CASE_STUDIES.length} enterprise deployments across
                manufacturing, supply chain, logistics, and retail.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter case studies by suite domain"
              className="flex w-full sm:w-auto flex-nowrap items-center gap-0.5 sm:gap-1 rounded-xl border border-white/[0.08] bg-[#161616] p-1"
            >
              {(
                ['All', 'Manufacturing', 'Supply Chain', 'Logistics', 'Retail'] as SectorFilter[]
              ).map((sector) => {
                const active = sectorFilter === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setSectorFilter(sector)}
                    className={`min-h-[38px] sm:min-h-[40px] flex-auto sm:flex-initial rounded-lg px-1.5 sm:px-3.5 py-2 text-center text-[clamp(8.5px,2.5vw,12px)] sm:text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-gradient-to-b from-[#FF6836] to-[#EE4914] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                        : 'text-[#949499] hover:text-white'
                    }`}
                  >
                    {sector}
                  </button>
                );
              })}
            </div>
          </div>

          {filtered.length >= 3 ? (
            <>
              <div
                key={sectorFilter}
                className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-12"
              >
                <ScrollReveal direction="left" className="lg:col-span-7 flex">
                  <FlagshipCaseCard
                    study={filtered[0]}
                    caseNumber="01"
                    onNavigate={onNavigate}
                    className="w-full"
                  />
                </ScrollReveal>

                <ScrollStagger className="flex flex-col gap-6 lg:col-span-5">
                  {filtered.slice(1, 3).map((study, index) => (
                    <ScrollStaggerItem key={study.slug} className="flex flex-1">
                      <OperationalProofCard
                        study={study}
                        caseNumber={String(index + 2).padStart(2, '0')}
                        onNavigate={onNavigate}
                        className="w-full"
                      />
                    </ScrollStaggerItem>
                  ))}
                </ScrollStagger>
              </div>

              {filtered.length > 3 && (
                <ScrollStagger
                  key={`${sectorFilter}-more`}
                  className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2"
                >
                  {filtered.slice(3).map((study, index) => (
                    <ScrollStaggerItem key={study.slug} className="flex">
                      <OperationalProofCard
                        study={study}
                        caseNumber={String(index + 4).padStart(2, '0')}
                        onNavigate={onNavigate}
                        className="w-full"
                      />
                    </ScrollStaggerItem>
                  ))}
                </ScrollStagger>
              )}
            </>
          ) : (
            <ScrollStagger
              key={sectorFilter}
              className={`grid grid-cols-1 gap-6 ${filtered.length === 1 ? '' : 'lg:grid-cols-2'}`}
            >
              {filtered.map((study, index) => (
                <ScrollStaggerItem key={study.slug} className="flex">
                  <OperationalProofCard
                    study={study}
                    caseNumber={String(index + 1).padStart(2, '0')}
                    onNavigate={onNavigate}
                    className="w-full"
                  />
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          )}
        </div>
      </section>

      <ConversionSection />
    </>
  );
}
