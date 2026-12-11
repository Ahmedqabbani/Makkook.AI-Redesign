import { useEffect, useState } from 'react';
import { FlexIcon } from './FlexIcon';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from './ScrollReveal';
import { CASE_STUDIES, type CaseStudy } from '../data/makkookData';

interface CaseStudiesShowcaseProps {
  onNavigate: (path: string) => void;
}

const DEPLOYMENT_META: Record<string, { scope: string; stackNote: string }> = {
  'inventory-optimization-for-high-scale-hypermarket-retail': {
    scope: '60 Stores · 17,500 SKUs · 4-Month Live Test',
    stackNote: '2.47M automated SKU decisions · ERP, WMS & POS',
  },
  'multi-horizon-production-planning-for-high-complexity-glass-manufacturing': {
    scope: 'Shared Furnaces · Quarterly to Daily Sync',
    stackNote: 'MILP / CP-SAT · On-Premise OT',
  },
  'predicting-delays-before-they-disrupt-operations': {
    scope: 'Multi-Site Production & Fleet Timelines',
    stackNote: 'ERP, WMS & Project APIs',
  },
  'identifying-churn-risk-before-customers-leave': {
    scope: 'Subscription & Omnichannel Retail',
    stackNote: 'CRM, POS & E-Commerce Telemetry',
  },
  'from-static-prices-to-continuous-price-optimization': {
    scope: 'Online & Physical Store Channels',
    stackNote: 'ERP Pricing, POS & Storefronts',
  },
  'transforming-customer-feedback-into-operational-intelligence': {
    scope: 'Bilingual Arabic & English NLP',
    stackNote: 'CRM Tickets, Reviews & Ops BI',
  },
  'cutting-energy-costs-through-intelligent-load-optimization': {
    scope: 'Multi-Zone Industrial Facilities',
    stackNote: 'SCADA / BMS & Sub-Meter Feeds',
  },
  'aligning-workforce-capacity-with-real-operational-demand': {
    scope: 'Distributed Field Technicians',
    stackNote: 'FSM, Shift Rosters & GPS Dispatch',
  },
};

export function getCaseDeploymentMeta(study: CaseStudy) {
  return (
    DEPLOYMENT_META[study.slug] ?? {
      scope: `${study.sector} · Verified Deployment`,
      stackNote: 'Bidirectional ERP / WMS Sync',
    }
  );
}

export function CaseStudyImage({
  src,
  alt,
  sector,
  className,
}: {
  src: string;
  alt: string;
  sector: string;
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_50%_30%,rgba(255,90,38,0.16),#121212_72%)] p-6 text-center">
        <FlexIcon name="layers" className="h-6 w-6 text-[#FF5A26]" />
        <span className="text-xs font-medium text-[#E5E5EA]">{sector} Case Study</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function FlagshipCaseCard({
  study,
  caseNumber = '01',
  onNavigate,
  className = '',
}: {
  study: CaseStudy;
  caseNumber?: string;
  onNavigate: (path: string) => void;
  className?: string;
}) {
  const meta = getCaseDeploymentMeta(study);

  return (
    <article
      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[radial-gradient(circle_at_100%_0%,rgba(255,90,38,0.12),#141414_58%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_24px_48px_-20px_rgba(0,0,0,0.75)] transition-colors duration-200 hover:border-[#FF5A26]/40 ${className}`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-[#101010]">
        <CaseStudyImage
          src={study.image}
          alt={study.imageAlt}
          sector={study.sector}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/30 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 px-4 pb-3 sm:px-8 sm:pb-4">
          <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs whitespace-nowrap">
            <span className="font-semibold text-[#FF5A26] tabular-nums">{caseNumber}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="font-medium text-white">{study.sector}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="text-[#D4D4D8]">Flagship Deployment</span>
          </div>
          <span className="hidden sm:inline text-xs text-[#C8C8CC] tabular-nums">
            {meta.scope}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
        <div>
          <h3 className="text-[clamp(1.05rem,4.5vw,1.65rem)] font-semibold leading-[1.22] tracking-[-0.02em] text-white mb-2.5 sm:mb-3">
            {study.title}
          </h3>
          <p className="text-[12.5px] sm:text-[15px] leading-[1.55] sm:leading-[1.65] text-[#949499] mb-5 sm:mb-6">
            {study.summary}
          </p>
        </div>

        <div>
          <div className="grid grid-cols-3 divide-x divide-white/[0.08] border-y border-white/[0.08] py-4 sm:py-5 mb-5 sm:mb-6">
            {study.headlineStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`min-w-0 ${
                  idx === 0
                    ? 'pr-2 sm:pr-5'
                    : idx === 1
                      ? 'px-2 sm:px-5'
                      : 'pl-2 sm:pl-5'
                }`}
              >
                <div
                  className={`text-[clamp(13px,3.8vw,16px)] sm:text-2xl lg:text-[1.85rem] font-semibold leading-none tracking-[-0.025em] tabular-nums whitespace-nowrap ${
                    idx === 0 ? 'text-[#FF5A26]' : 'text-white'
                  }`}
                >
                  {stat.value}
                </div>
                <div className="mt-1.5 sm:mt-2 text-[clamp(7.5px,2.25vw,10px)] sm:text-xs leading-tight tracking-[-0.01em] sm:tracking-normal text-[#949499] whitespace-nowrap">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3.5 sm:gap-4">
            <span className="text-[clamp(9.5px,2.55vw,12px)] text-[#949499] tabular-nums whitespace-nowrap">{meta.stackNote}</span>
            <button
              type="button"
              onClick={() => onNavigate(`/cases/${study.slug}`)}
              aria-label={`Read case study: ${study.title}`}
              className="inline-flex min-h-[44px] sm:min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-6px_rgba(255,90,38,0.4)] hover:brightness-110 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Read Full Case Study</span>
              <FlexIcon name="arrow-up-right" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function OperationalProofCard({
  study,
  caseNumber,
  onNavigate,
  className = '',
}: {
  study: CaseStudy;
  caseNumber: string;
  onNavigate: (path: string) => void;
  className?: string;
}) {
  const meta = getCaseDeploymentMeta(study);

  return (
    <article
      className={`group flex flex-1 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141414] p-5 sm:p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_20px_40px_-20px_rgba(0,0,0,0.7)] transition-colors duration-200 hover:border-white/[0.16] ${className}`}
    >
      {/* Top Split: 4:3 Thumbnail + Editorial Title & Summary */}
      <div className="flex flex-col gap-4 sm:gap-5 sm:flex-row sm:items-start">
        <div className="aspect-[16/10] sm:aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-[#101010] sm:w-44">
          <CaseStudyImage
            src={study.image}
            alt={study.imageAlt}
            sector={study.sector}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 sm:gap-2 text-[10.5px] sm:text-xs text-[#949499] whitespace-nowrap mb-2">
            <span className="font-semibold text-[#FF5A26] tabular-nums">
              {caseNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-white">{study.sector}</span>
            <span aria-hidden="true">·</span>
            <span>
              {study.proofType === 'quantified' ? 'Verified Impact' : 'Deployment Scope'}
            </span>
          </div>
          <h3 className="text-[15px] sm:text-lg font-semibold leading-snug tracking-[-0.015em] text-white mb-2">
            {study.title}
          </h3>
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#949499] line-clamp-3">
            {study.summary}
          </p>
        </div>
      </div>

      {/* Bottom Ledger: 3 Tabular Metrics + Action Link */}
      <div className="mt-5 border-t border-white/[0.07] pt-4">
        <div className="grid grid-cols-3 divide-x divide-white/[0.07] pb-4">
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

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 border-t border-white/[0.07] pt-4">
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
    </article>
  );
}

export function CaseStudiesShowcase({ onNavigate }: CaseStudiesShowcaseProps) {
  const featuredCases = CASE_STUDIES.slice(0, 3);
  const [flagshipCase, ...secondaryCases] = featuredCases;

  return (
    <section
      id="case-studies"
      className="scroll-mt-16 border-b border-white/[0.06] py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
        {/* Section Header */}
        <ScrollReveal className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-5 sm:gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2">
              04 · Verified Case Studies
            </p>
            <h2 className="text-[clamp(1.22rem,2.6vw,2.25rem)] font-semibold tracking-[-0.025em] text-white mb-2">
              Discover the ROI of Precision
            </h2>
            <p className="text-[12.5px] sm:text-base text-[#949499]">
              Real financial impact and operational cycle compression across retail,
              manufacturing, and logistics.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/cases')}
            className="inline-flex min-h-[44px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2 text-sm font-medium text-[#E5E5EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-white/[0.22] hover:bg-[#1E1E1E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
          >
            <span>View All {CASE_STUDIES.length} Case Studies</span>
            <FlexIcon name="arrow-right" className="h-4 w-4" />
          </button>
        </ScrollReveal>

        {/* Asymmetric 7 / 5 Bento Showcase: 1 Flagship Spotlight + 2 Stacked Operational Proofs */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
          {flagshipCase && (
            <ScrollReveal direction="left" className="lg:col-span-7 flex">
              <FlagshipCaseCard
                study={flagshipCase}
                caseNumber="01"
                onNavigate={onNavigate}
                className="w-full"
              />
            </ScrollReveal>
          )}

          <ScrollStagger className="flex flex-col gap-6 lg:col-span-5">
            {secondaryCases.map((study, index) => (
              <ScrollStaggerItem key={study.slug} className="flex flex-1">
                <OperationalProofCard
                  study={study}
                  caseNumber={`0${index + 2}`}
                  onNavigate={onNavigate}
                  className="w-full"
                />
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>
        </div>
      </div>
    </section>
  );
}
