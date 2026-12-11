import { FlexIcon, type FlexIconName } from '../components/FlexIcon';
import { HeroTopStars } from '../components/HeroTopStars';
import { ScrollReveal } from '../components/ScrollReveal';
import { CaseStudyImage } from '../components/CaseStudiesShowcase';
import { ConversionSection } from '../components/ConversionSection';
import { CASE_STUDIES, INDUSTRY_SUITES, type SuiteId } from '../data/makkookData';

interface SuitesPageProps {
  activeSlug?: SuiteId;
  onNavigate: (path: string) => void;
}

const SUITE_META: Record<
  SuiteId,
  { bottleneck: string; icon: FlexIconName }
> = {
  manufacturing: {
    bottleneck: 'Plant & Line Sequencing',
    icon: 'cpu',
  },
  'supply-chain': {
    bottleneck: 'Inventory & Capital Turns',
    icon: 'database',
  },
  logistics: {
    bottleneck: 'Fleet & Delivery Dispatch',
    icon: 'map-pin',
  },
  retail: {
    bottleneck: 'Store Margin & Shelf Sync',
    icon: 'building',
  },
};

const ENGINE_DETAILS: Record<string, { stage: string; summary: string }> = {
  'Demand & Capacity Scenario Engine': {
    stage: 'Ingest & Scope',
    summary: 'Translates sales demand into capacity-feasible horizons across shared assets.',
  },
  'Multi-Horizon Production Planning Optimizer': {
    stage: 'Plan Balance',
    summary: 'Synchronizes quarterly, monthly, weekly, and daily plant schedules together.',
  },
  'Changeover-Aware Sequencing Engine': {
    stage: 'Optimize Sequence',
    summary: 'Sequences batches and crews across shared lines and furnaces to cut downtime.',
  },
  'Execution-Aware Replanning Engine': {
    stage: 'Closed Loop',
    summary: 'Re-optimizes live run-lists automatically when floor scrap or downtime hits.',
  },
  'Multi-Echelon Inventory Optimizer': {
    stage: 'Ingest & Scope',
    summary: 'Balances safety stock and replenishment targets across depots and locations.',
  },
  'Supplier Allocation & Procurement Engine': {
    stage: 'Plan Balance',
    summary: 'Weighs supplier MOQs, lead-time variance, and bulk discount trade-offs.',
  },
  'Perishability & Markdown Synchronization': {
    stage: 'Optimize Sequence',
    summary: 'Aligns shelf-life timelines and cold-chain pallet limits to eliminate waste.',
  },
  'Scenario Stress-Testing Engine': {
    stage: 'Closed Loop',
    summary: 'Tests network shifts and supply shocks before committing working capital.',
  },
  'Fleet Dispatch & Route Optimizer': {
    stage: 'Ingest & Scope',
    summary: 'Matches vehicles, routes, loads, and drivers to strict delivery windows.',
  },
  'Project & Shipment Delay Prediction Engine': {
    stage: 'Plan Balance',
    summary: 'Detects critical-path bottlenecks early before inbound delays cascade.',
  },
  'Depot Capacity Synchronization Engine': {
    stage: 'Optimize Sequence',
    summary: 'Coordinates warehouse dock slots, staging capacity, and multi-stop loads.',
  },
  'Driver & Shift Compliance Scheduler': {
    stage: 'Closed Loop',
    summary: 'Rebalances compliant driver and crew rosters as live route status shifts.',
  },
  'SKU-Store Replenishment Optimizer': {
    stage: 'Ingest & Scope',
    summary: 'Automates daily SKU replenishment across stores without safety-buffer bloat.',
  },
  'Dynamic Pricing & Markdown Engine': {
    stage: 'Plan Balance',
    summary: 'Calibrates shelf prices and clearance markdowns to protect gross margin.',
  },
  'Store Workforce Shift Scheduler': {
    stage: 'Optimize Sequence',
    summary: 'Aligns hourly store shift rosters directly to forecasted customer footfall.',
  },
  'Promo & Margin Trade-off Engine': {
    stage: 'Closed Loop',
    summary: 'Resolves promotional targets against stock limits in real time every day.',
  },
};

export function SuitesPage({ activeSlug, onNavigate }: SuitesPageProps) {
  const isOverview = !activeSlug;
  const activeSuite =
    INDUSTRY_SUITES.find((s) => s.id === activeSlug) ?? INDUSTRY_SUITES[0];
  const relatedCase =
    CASE_STUDIES.find((c) => c.slug === activeSuite.featuredCaseSlug) ?? CASE_STUDIES[0];

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-24 pb-12 sm:pt-32 sm:pb-14 lg:pt-40 lg:pb-20">
        <HeroTopStars />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[460px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,90,38,0.18)_0%,rgba(15,15,15,0)_72%)] blur-2xl"
        />
        <div className="relative mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
            Industry Suites · Domain-Specific Optimization
          </p>
          <h1 className="text-[clamp(1.18rem,3.6vw,3.25rem)] font-semibold leading-[1.12] sm:leading-[1.08] tracking-[-0.03em] text-white mb-3.5 sm:mb-4">
            {isOverview ? 'Compare All Four Industry Suites' : activeSuite.name}
          </h1>
          <p className="max-w-4xl text-[15px] sm:text-base leading-[1.65] text-[#949499] mb-6 sm:mb-8">
            {isOverview
              ? 'Four purpose-built DIOS configurations sharing one real-time solver core. Compare which suite fits your primary operational bottleneck—or combine them across your value chain.'
              : activeSuite.executiveSummary}
          </p>

          {/* Suite Switcher Tabs updating URL */}
          <div
            role="tablist"
            aria-label="Select Industry Suite or Compare All"
            className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/[0.08] bg-[#161616] p-1.5 sm:grid-cols-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
          >
            <button
              role="tab"
              type="button"
              aria-selected={isOverview}
              onClick={() => onNavigate('/suites')}
              className={`col-span-2 sm:col-span-1 flex min-h-[44px] items-center justify-between gap-2 rounded-lg px-3 sm:px-4 py-2.5 text-left text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF5A26] ${
                isOverview
                  ? 'bg-gradient-to-b from-[#FF6836] to-[#EE4914] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                  : 'text-[#949499] hover:bg-[#1E1E1E] hover:text-white'
              }`}
            >
              <span className="truncate">Compare All</span>
              <span
                className={`text-xs tabular-nums ${
                  isOverview ? 'text-white/85' : 'text-[#6E6E73]'
                }`}
              >
                04
              </span>
            </button>

            {INDUSTRY_SUITES.map((suite) => {
              const selected = !isOverview && suite.id === activeSuite.id;
              return (
                <button
                  key={suite.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => onNavigate(`/suites/${suite.id}`)}
                  className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg px-3 sm:px-4 py-2.5 text-left text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF5A26] ${
                    selected
                      ? 'bg-gradient-to-b from-[#FF6836] to-[#EE4914] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                      : 'text-[#949499] hover:bg-[#1E1E1E] hover:text-white'
                  }`}
                >
                  <span className="truncate">{suite.shortName}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      selected ? 'text-white/85' : 'text-[#6E6E73]'
                    }`}
                  >
                    {suite.index}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {isOverview ? (
        /* Alternating Zig-Zag Suite Timeline Comparison */
        <section className="border-b border-white/[0.06] py-10 sm:py-14 lg:py-20">
          <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
            <div className="relative space-y-10 lg:space-y-12">
              {INDUSTRY_SUITES.map((suite, idx) => {
                const meta = SUITE_META[suite.id];
                const primaryOutcome = suite.targetOutcomes[0];
                const secondaryOutcome = suite.targetOutcomes[1];
                const isCardLeft = idx % 2 === 0;
                const isFirst = idx === 0;
                const isLast = idx === INDUSTRY_SUITES.length - 1;

                const suiteCard = (
                  <button
                    type="button"
                    onClick={() => onNavigate(`/suites/${suite.id}`)}
                    className="group flex w-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141414] p-5 sm:p-7 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_20px_48px_-24px_rgba(0,0,0,0.85)] transition-all duration-200 hover:border-[#FF5A26]/45 hover:bg-[radial-gradient(circle_at_95%_5%,rgba(255,90,38,0.10),#141414_58%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs min-w-0">
                        <span className="lg:hidden font-semibold text-[#FF5A26] tabular-nums shrink-0">
                          {suite.index} ·
                        </span>
                        <span className="font-medium text-[#6E6E73] truncate">
                          {meta.bottleneck}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5E5EA] transition-colors group-hover:text-white whitespace-nowrap shrink-0">
                        <span>Explore {suite.shortName}</span>
                        <FlexIcon
                          name="arrow-right"
                          className="h-3.5 w-3.5 text-[#FF5A26] transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-lg sm:text-[21px] font-semibold tracking-[-0.02em] text-white">
                      {suite.name}
                    </h2>
                    <p className="mt-2 text-xs sm:text-[13px] leading-[1.6] text-[#949499]">
                      {suite.executiveSummary}
                    </p>
                  </button>
                );

                const outcomesBlock = (
                  <div
                    className={`flex flex-col px-1 ${
                      isCardLeft
                        ? 'items-start text-left lg:pl-2'
                        : 'items-start text-left lg:items-end lg:text-right lg:pr-2'
                    }`}
                  >
                    <div className="text-[22px] sm:text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-white tabular-nums">
                      {primaryOutcome.metric}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">
                      {primaryOutcome.detail}
                    </p>
                    <div className="my-3.5 h-px w-full max-w-[340px] bg-white/[0.08]" />
                    <div className="text-xs leading-relaxed">
                      <span className="font-medium text-[#FF5A26] tabular-nums">
                        {secondaryOutcome.metric}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-[#6E6E73]">
                        ·
                      </span>
                      <span className="text-[#6E6E73]">
                        {secondaryOutcome.detail}
                      </span>
                    </div>
                  </div>
                );

                return (
                  <ScrollReveal
                    key={suite.id}
                    delay={idx * 0.04}
                    className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_76px_1fr] lg:items-center lg:gap-0"
                  >
                    {/* Left Slot */}
                    <div className={isCardLeft ? 'order-1' : 'order-2 lg:order-1'}>
                      {isCardLeft ? suiteCard : outcomesBlock}
                    </div>

                    {/* Center Vertical Spine & Square Node */}
                    <div className="hidden lg:flex lg:order-2 relative h-full min-h-[120px] items-center justify-center">
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-1/2 w-px -translate-x-1/2 bg-[#222222] ${
                          isFirst
                            ? 'top-1/2 -bottom-7'
                            : isLast
                              ? '-top-7 bottom-1/2'
                              : '-top-7 -bottom-7'
                        }`}
                      />
                      <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF5A26]/25 bg-[#191210] text-xs font-semibold text-[#FF5A26] tabular-nums shadow-[0_0_0_6px_#0F0F0F]">
                        {suite.index}
                      </span>
                    </div>

                    {/* Right Slot */}
                    <div className={isCardLeft ? 'order-2 lg:order-3' : 'order-1 lg:order-3'}>
                      {isCardLeft ? outcomesBlock : suiteCard}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <div className="mt-10 sm:mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
              <p className="text-sm text-[#949499]">
                Deploy any suite standalone or synchronize all four on one shared{' '}
                <strong className="font-medium text-white">DIOS</strong> core.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/dios')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E5E5EA] hover:text-[#FF5A26] transition-colors whitespace-nowrap shrink-0"
              >
                <span>See Shared DIOS Engine</span>
                <FlexIcon name="arrow-right" className="h-4 w-4 text-[#FF5A26]" />
              </button>
            </div>
          </div>
        </section>
      ) : (
        /* Single Suite Deep Dive */
        <section className="border-b border-white/[0.06] py-10 sm:py-14 lg:py-20">
          <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
            <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4 sm:pb-5">
              <button
                type="button"
                onClick={() => onNavigate('/suites')}
                className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 text-xs font-medium text-[#949499] hover:text-[#FF5A26] transition-colors"
              >
                <FlexIcon name="arrow-left" className="h-4 w-4" />
                <span>Compare All 4 Suites Side-by-Side</span>
              </button>
              <span className="text-[clamp(9.5px,2.55vw,12px)] text-[#949499] tabular-nums whitespace-nowrap">
                Suite {activeSuite.index} · {activeSuite.tagline}
              </span>
            </div>

            <div
              key={activeSuite.id}
              className="grid grid-cols-1 items-stretch gap-7 sm:gap-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left 7 Cols: Executive Question, Unboxed Decisions Checklist & Outcomes Strip */}
              <ScrollReveal
                direction="left"
                className="lg:col-span-7 flex flex-col justify-between gap-7 sm:gap-8"
              >
                {/* Executive Question Anchor */}
                <div className="rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_0%_0%,rgba(255,90,38,0.10),#141414_64%)] p-5 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
                    Do Any of These Decisions Slow Down Your Team?
                  </p>
                  <blockquote className="text-[clamp(1.15rem,2vw,1.5rem)] font-medium leading-[1.4] tracking-[-0.015em] text-white">
                    “{activeSuite.ownerQuestion}”
                  </blockquote>
                  <p className="mt-3.5 sm:mt-4 text-sm leading-[1.65] text-[#949499]">
                    {activeSuite.executiveSummary}
                  </p>
                </div>

                {/* 01 · Unboxed Hairline Decisions List */}
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <h2 className="text-[13px] sm:text-sm font-semibold text-white whitespace-nowrap">
                      <span className="text-[#FF5A26] tabular-nums mr-2">01 ·</span>
                      Operational Decisions Automated
                    </h2>
                    <span className="text-[10.5px] sm:text-xs text-[#6E6E73] whitespace-nowrap">
                      Executed directly above your stack
                    </span>
                  </div>
                  <ul className="grid grid-cols-1 gap-x-8 gap-y-4 border-y border-white/[0.08] py-5 sm:grid-cols-2">
                    {activeSuite.decisionsSolved.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-[1.6] text-[#C8C8CC]"
                      >
                        <FlexIcon
                          name="check"
                          className="mt-1 h-4 w-4 text-[#FF5A26] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 02 · Verified Target Outcomes 3-Column Strip */}
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-4">
                    <h2 className="text-[13px] sm:text-sm font-semibold text-white whitespace-nowrap">
                      <span className="text-[#FF5A26] tabular-nums mr-2">02 ·</span>
                      Verified Target Outcomes
                    </h2>
                    <span className="text-[11px] sm:text-xs text-[#6E6E73] whitespace-nowrap">
                      {activeSuite.shortName} KPIs
                    </span>
                  </div>
                  <div className="grid grid-cols-1 divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
                    {activeSuite.targetOutcomes.map((o, idx) => (
                      <div key={o.metric} className="p-5">
                        <div
                          className={`text-lg sm:text-xl font-semibold tracking-[-0.02em] tabular-nums ${
                            idx === 0 ? 'text-[#FF5A26]' : 'text-white'
                          }`}
                        >
                          {o.metric}
                        </div>
                        <div className="mt-1.5 text-xs leading-relaxed text-[#949499]">
                          {o.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Right 5 Cols: Full-Height Featured Case Proof */}
              <ScrollReveal
                direction="right"
                delay={0.06}
                className="lg:col-span-5 flex"
              >
                <div className="flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                  <div>
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-[#101010]">
                      <CaseStudyImage
                        src={relatedCase.image}
                        alt={relatedCase.imageAlt}
                        sector={relatedCase.sector}
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/25 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 px-4 pb-3 sm:px-6 sm:pb-3.5 text-xs font-medium text-[#FF5A26]">
                        03 · Featured {relatedCase.sector} Proof
                      </div>
                    </div>
                    <div className="p-5 sm:p-6">
                      <h3 className="text-[15.5px] sm:text-xl font-semibold leading-snug tracking-[-0.015em] text-white mb-2.5">
                        {relatedCase.title}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#949499]">
                        {relatedCase.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                    <div className="grid grid-cols-3 divide-x divide-white/[0.07] border-y border-white/[0.07] py-4 mb-5">
                      {relatedCase.headlineStats.map((stat, statIdx) => (
                        <div
                          key={stat.label}
                          className={`min-w-0 ${
                            statIdx === 0
                              ? 'pr-1.5 sm:pr-2.5'
                              : statIdx === 1
                                ? 'px-1.5 sm:px-2.5'
                                : 'pl-1.5 sm:pl-2.5'
                          }`}
                        >
                          <div className="text-[clamp(11px,3.2vw,13px)] sm:text-base font-semibold leading-tight text-white tabular-nums whitespace-nowrap">
                            {stat.value}
                          </div>
                          <div className="mt-1 text-[clamp(7.5px,2.2vw,10px)] sm:text-[11px] leading-tight tracking-[-0.01em] sm:tracking-normal text-[#949499] whitespace-nowrap">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigate(`/cases/${relatedCase.slug}`)}
                      className="inline-flex min-h-[44px] sm:min-h-[42px] w-full items-center justify-between rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#E5E5EA] hover:border-[#FF5A26] hover:text-white transition-colors"
                    >
                      <span>Read Full Case Study</span>
                      <FlexIcon
                        name="arrow-up-right"
                        className="h-4 w-4 text-[#FF5A26]"
                      />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Full-Width Lower Band: Open 2x2 Hairline Blueprint Matrix + Stack Row */}
            <div className="mt-12 sm:mt-16 border-t border-white/[0.08] pt-8 sm:pt-12">
              <ScrollReveal className="mb-7 sm:mb-9 grid grid-cols-1 items-end gap-4 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2">
                    04 · Core Optimization Architecture
                  </p>
                  <h2 className="text-[19px] sm:text-[28px] font-semibold leading-[1.18] tracking-[-0.025em] text-white text-balance">
                    Pre-Modeled Engines &amp; Live System Sync
                  </h2>
                </div>
                <p className="lg:col-span-5 text-xs sm:text-sm leading-[1.6] text-[#949499] lg:text-right">
                  {activeSuite.engines.length} domain-calibrated modules running in sequence above your
                  existing stack—deployed in weeks with zero rip-and-replace.
                </p>
              </ScrollReveal>

              {/* Open 2x2 Hairline Crosshair Grid (Zero Card Clutter) */}
              <ScrollReveal key={`${activeSuite.id}-engines`} delay={0.04}>
                <div className="grid grid-cols-1 border-y border-white/[0.08] md:grid-cols-2">
                  {activeSuite.engines.map((engine, i) => {
                    const isLast = i === activeSuite.engines.length - 1;
                    const info = ENGINE_DETAILS[engine] ?? {
                      stage: isLast ? 'Closed Loop' : 'Solver Stage',
                      summary:
                        'Pre-modeled optimization module synchronized directly with live operational constraints.',
                    };

                    const borderClasses =
                      i === 0
                        ? 'border-b border-white/[0.08] md:border-r'
                        : i === 1
                          ? 'border-b border-white/[0.08]'
                          : i === 2
                            ? 'border-b border-white/[0.08] md:border-b-0 md:border-r'
                            : '';

                    const paddingClasses =
                      i % 2 === 0
                        ? 'py-6 sm:py-8 md:pr-8 lg:pr-10'
                        : 'py-6 sm:py-8 md:pl-8 lg:pl-10';

                    return (
                      <div
                        key={engine}
                        className={`flex flex-col justify-between ${borderClasses} ${paddingClasses}`}
                      >
                        <div className="flex items-center justify-between gap-4 mb-4 sm:mb-5">
                          <span className="text-2xl sm:text-[28px] font-normal leading-none tracking-[-0.03em] text-[#FF5A26] tabular-nums">
                            0{i + 1}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6E73]">
                            <span>{info.stage}</span>
                            <FlexIcon
                              name={isLast ? 'refresh' : 'arrow-right'}
                              className="h-3.5 w-3.5 text-[#949499]"
                            />
                          </span>
                        </div>

                        <div>
                          <h3 className="text-base sm:text-lg font-semibold leading-snug tracking-[-0.015em] text-white">
                            {engine}
                          </h3>
                          <p className="mt-2 max-w-xl text-xs sm:text-sm leading-[1.6] text-[#949499]">
                            {info.summary}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>

              {/* Open 4-Column Bidirectional System Stack Row */}
              <div className="grid grid-cols-1 gap-5 pt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:pt-8">
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <span className="text-[#FF5A26]">↕</span>
                    <span>Bidirectional Sync</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#949499]">
                    Cloud, hybrid VPC, or on-premise OT containers connected live above your stack.
                  </p>
                </div>

                {activeSuite.integrations.map((integration, idx) => {
                  const stackIcons: FlexIconName[] = ['database', 'layers', 'cpu'];
                  const iconName = stackIcons[idx % stackIcons.length];
                  return (
                    <div
                      key={integration}
                      className="flex items-start gap-3.5 lg:border-l lg:border-white/[0.08] lg:pl-6"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#141414] text-[#C8C8CC]">
                        <FlexIcon name={iconName} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium text-[#6E6E73] tabular-nums">
                          Layer 0{idx + 1} · Read &amp; Write
                        </div>
                        <div className="mt-0.5 text-sm font-medium text-[#E5E5EA] leading-snug">
                          {integration}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      <ConversionSection
        defaultSuite={activeSuite.id}
        headline={
          isOverview
            ? 'Scope the Right DIOS Suite for Your Operation'
            : `Deploy ${activeSuite.name} in Weeks`
        }
        subheadline={
          isOverview
            ? 'Request a 30-minute operations assessment to map your highest-yield constraints across manufacturing, supply chain, logistics, or retail.'
            : `Request a focused 30-minute discovery session to map your ${activeSuite.shortName.toLowerCase()} constraints and live data feeds.`
        }
        ctaLabel={
          isOverview
            ? 'Request Operations Assessment'
            : `Book ${activeSuite.shortName} Assessment`
        }
      />
    </>
  );
}
