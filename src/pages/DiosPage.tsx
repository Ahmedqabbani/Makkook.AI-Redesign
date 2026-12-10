import { useState } from 'react';
import { motion } from 'motion/react';
import { FlexIcon, type FlexIconName } from '../components/FlexIcon';
import { HeroTopStars } from '../components/HeroTopStars';
import {
  DIOS_EASE,
  ScrollReveal,
  ScrollStagger,
  ScrollStaggerItem,
} from '../components/ScrollReveal';
import { TypewriterText } from '../components/TypewriterText';
import { ConversionSection } from '../components/ConversionSection';
import { DiosWorkflowIllustration } from '../components/DiosWorkflowIllustrations';
import {
  DIOS_INTEGRATIONS,
  DIOS_SPEED_PILLARS,
  DIOS_SYNC_CHAIN,
  DIOS_WORKFLOW_STEPS,
} from '../data/makkookData';

const CONNECTOR_ICONS: Record<string, FlexIconName> = {
  ERP: 'database',
  MES: 'cpu',
  CRM: 'building',
  'SCADA & WMS': 'layers',
};

const VELOCITY_TAGS: Record<string, string> = {
  '01': 'Data Model',
  '02': 'Solver IP',
  '03': 'Rollout',
};

const SYNC_STAGE_ICONS: Record<string, FlexIconName> = {
  '01': 'spreadsheet',
  '02': 'layers',
  '03': 'calendar',
  '04': 'clock',
  '05': 'map-pin',
};

interface DiosPageProps {
  onNavigate: (path: string) => void;
}

const HERO_CAPABILITIES: {
  index: string;
  label: string;
  value: string;
  detail: string;
  icon: FlexIconName;
}[] = [
  {
    index: '01',
    label: 'Solver Scale',
    value: 'Billions / ms',
    detail: 'Exact MILP & CP-SAT optimization',
    icon: 'cpu',
  },
  {
    index: '02',
    label: 'Execution Loop',
    value: 'Real-Time',
    detail: 'Direct ERP, MES & WMS write-back',
    icon: 'refresh',
  },
  {
    index: '03',
    label: 'Time to Value',
    value: 'Weeks',
    detail: 'Zero rip-and-replace over live stack',
    icon: 'clock',
  },
  {
    index: '04',
    label: 'Human Governance',
    value: 'Full Control',
    detail: 'Guardrails set by your ops team',
    icon: 'shield',
  },
];

const PILOT_ROADMAP = [
  {
    week: 'Week 01',
    phase: 'Readiness',
    title: 'Data & Stack Audit',
    detail:
      'Inspect existing ERP, MES, WMS, or POS extracts in read-only mode to verify constraint completeness.',
    mode: 'Read-only telemetry sync',
    deliverable: 'Zero operational disruption',
    image: '/src/assets/images/pilot_week01_software_audit_1796917776641.jpg',
    imageAlt:
      'Two enterprise software engineers reviewing ERP schemas and data diagnostics on monitors overlooking an industrial facility at twilight',
    imagePosition: 'object-[50%_25%]',
  },
  {
    week: 'Week 02',
    phase: 'Configuration',
    title: 'Constraint Modeling',
    detail:
      'Map capacities, MOQs, changeover matrices, and P&L objectives directly with your planning leads.',
    mode: 'Plant & constraint calibration',
    deliverable: 'Live solver model calibrated',
    image: '/src/assets/images/pilot_week02_modeling_1796917322481.jpg',
    imageAlt:
      'Senior plant operations planner and industrial engineer reviewing factory line layout drawings beside glass windows',
    imagePosition: 'object-[50%_22%]',
  },
  {
    week: 'Week 03',
    phase: 'Validation',
    title: 'Shadow-Mode Run',
    detail:
      'Run DIOS side-by-side against current schedules to benchmark cycle time, waste, and margin lift.',
    mode: 'Parallel schedule benchmark',
    deliverable: 'Quantified ROI delta report',
    image: '/src/assets/images/pilot_week03_shadow_1796917322472.jpg',
    imageAlt:
      'Operations lead on an elevated plant catwalk observing automated production lines running in parallel validation',
    imagePosition: 'object-[50%_25%]',
  },
  {
    week: 'Week 04',
    phase: 'Cutover',
    title: 'Live Execution Sync',
    detail:
      'Activate approved schedule write-back into production systems with team training and audit guardrails.',
    mode: 'Approved ERP/MES write-back',
    deliverable: 'Closed-loop production live',
    image: '/src/assets/images/pilot_week04_cutover_1796917323825.jpg',
    imageAlt:
      'Synchronized warehouse and factory dispatch floor operating live with autonomous vehicles and pallet conveyors',
    imagePosition: 'object-center',
  },
];

export function DiosPage({ onNavigate }: DiosPageProps) {
  const [velocityImgError, setVelocityImgError] = useState(false);
  const [failedRoadmapImages, setFailedRoadmapImages] = useState<Record<string, boolean>>({});

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-24 pb-12 sm:pt-32 sm:pb-14 lg:pt-42 lg:pb-22">
        <HeroTopStars />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[560px] w-[1160px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,90,38,0.24)_0%,rgba(210,68,22,0.11)_44%,rgba(15,15,15,0)_76%)] blur-2xl"
        />
        <div className="relative mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          {/* Centered Editorial Hero Statement */}
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-3">
              Decision Intelligence Operating System
            </p>
            <h1 className="text-[clamp(1.18rem,4.2vw,3.75rem)] font-semibold leading-[1.1] sm:leading-[1.06] tracking-[-0.03em] text-white mb-4 sm:mb-5">
              DIOS Does Not Send Reports.
              <br />
              <TypewriterText
                text="It Executes Optimal Decisions."
                className="text-[#FF5A26]"
              />
            </h1>
            <p className="max-w-3xl text-[12px] sm:text-[17px] leading-[1.55] sm:leading-[1.65] text-[#949499] mb-6 sm:mb-8">
              DIOS encodes your operational objectives, physical constraints, labor
              variables, and market volatility into a single live decision model. It
              evaluates billions of permutations in milliseconds and writes optimal
              execution directly into your ERP, MES, WMS, CRM, and SCADA stack.
            </p>

            <div className="flex w-full sm:w-auto flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5 mb-5">
              <button
                type="button"
                onClick={() => onNavigate('#conversion-band')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_-6px_rgba(255,90,38,0.4)] hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Request DIOS Architecture Review</span>
                <FlexIcon name="arrow-right" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/suites')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-5 py-2.5 text-sm font-medium text-[#E5E5EA] hover:border-white/[0.22] hover:bg-[#1E1E1E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
              >
                <span>Explore Industry Suites</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-x-1.5 sm:gap-x-3 text-[clamp(8.5px,2.3vw,12px)] text-[#949499] whitespace-nowrap">
              <span>No passive dashboards</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>Zero satisfactory compromises</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>Cloud, Hybrid &amp; On-Premise OT</span>
            </div>
          </div>

          {/* Connected Signal Rail Flow (Horizontal Node Track on Desktop, Vertical Spine on Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.14, ease: DIOS_EASE }}
            className="mx-auto mt-12 sm:mt-16 max-w-6xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">
              {HERO_CAPABILITIES.map((spec, idx) => {
                const isLast = idx === HERO_CAPABILITIES.length - 1;

                return (
                  <div
                    key={spec.label}
                    className="group flex flex-row gap-4 lg:flex-col lg:gap-0"
                  >
                    {/* Square Node + Horizontal / Vertical Rail Segment */}
                    <div className="flex flex-col items-center lg:flex-row lg:items-center lg:gap-3">
                      <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-[#141414] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 group-hover:border-white/[0.24]">
                        <FlexIcon name={spec.icon} className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                      </div>

                      {/* Desktop horizontal connector */}
                      {!isLast ? (
                        <div
                          aria-hidden="true"
                          className="hidden lg:block h-px flex-1 -mr-5 bg-gradient-to-r from-[#FF5A26]/40 via-white/[0.14] to-white/[0.08]"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="hidden lg:block h-px flex-1 bg-gradient-to-r from-white/[0.12] to-transparent"
                        />
                      )}

                      {/* Mobile vertical connector */}
                      {!isLast && (
                        <div
                          aria-hidden="true"
                          className="lg:hidden w-px flex-1 my-1.5 bg-gradient-to-b from-[#FF5A26]/35 to-white/[0.08]"
                        />
                      )}
                    </div>

                    {/* Open Capability Copy */}
                    <div className={`${isLast ? 'pb-0' : 'pb-7'} lg:pb-0 lg:mt-6 min-w-0`}>
                      <div className="flex items-center gap-1.5 text-xs font-medium">
                        <span className="font-semibold text-[#FF5A26] tabular-nums">
                          {spec.index}
                        </span>
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                        <span className="text-[#949499] transition-colors group-hover:text-[#E5E5EA]">
                          {spec.label}
                        </span>
                      </div>

                      <div className="mt-2 text-[1.4rem] sm:text-[1.65rem] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums">
                        {spec.value}
                      </div>

                      <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#949499]">
                        {spec.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 01 · Closed-Loop Decision Execution */}
      <section className="border-b border-white/[0.06] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <ScrollReveal className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
                01 · Closed-Loop Decision Execution
              </p>
              <h2 className="text-[clamp(1.18rem,2.8vw,2.45rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-3">
                How DIOS Works Across Your Operation
              </h2>
              <p className="text-[12.5px] sm:text-base leading-[1.55] sm:leading-[1.65] text-[#949499]">
                Five continuous stages turning raw ERP and telemetry feeds into executed
                operational commands.
              </p>
            </div>
          </ScrollReveal>

          {/* Stages 01–04: Unified 4-Column Pipeline with Bespoke Isometric Illustrations */}
          <ScrollReveal
            delay={0.06}
            className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
          >
            <div className="grid grid-cols-1 divide-y divide-white/[0.07] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {DIOS_WORKFLOW_STEPS.slice(0, 4).map((item, idx) => (
                <div
                  key={item.step}
                  className={`flex flex-col justify-between p-5 sm:p-6 lg:p-7 ${
                    idx === 1 || idx === 3
                      ? 'sm:border-l sm:border-white/[0.07] lg:border-l-0'
                      : ''
                  } ${
                    idx >= 2 ? 'sm:border-t sm:border-white/[0.07] lg:border-t-0' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                    <span className="text-xs font-semibold text-[#FF5A26] tabular-nums">
                      Step {item.step}
                    </span>
                    <FlexIcon
                      name={idx === 3 ? 'refresh' : 'arrow-right'}
                      className="h-3.5 w-3.5 text-[#949499]"
                    />
                  </div>

                  <div className="my-2 mx-auto w-full max-w-[260px] sm:max-w-none flex items-center justify-center">
                    <DiosWorkflowIllustration step={item.step} />
                  </div>

                  <div className="mt-3 sm:mt-4">
                    <h3 className="text-base sm:text-lg font-semibold tracking-[-0.015em] text-white mb-1.5 sm:mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#949499]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Stage 05: Full-Chain Synchronization 2+3 Bento Tray */}
          {DIOS_WORKFLOW_STEPS[4] && (
            <div className="mt-10 sm:mt-12 border-t border-white/[0.08] pt-10 sm:pt-12">
              <ScrollReveal className="mb-6 sm:mb-8 flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2">
                    Step {DIOS_WORKFLOW_STEPS[4].step} · Full-Chain Synchronization
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white mb-2">
                    {DIOS_WORKFLOW_STEPS[4].title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-[1.65] text-[#949499]">
                    {DIOS_WORKFLOW_STEPS[4].description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/suites')}
                  className="inline-flex min-h-[44px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2 text-xs sm:text-sm font-medium text-[#E5E5EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-[#FF5A26] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
                >
                  <span>Explore Industry Suites</span>
                  <FlexIcon name="arrow-right" className="h-3.5 w-3.5 text-[#FF5A26]" />
                </button>
              </ScrollReveal>

              <ScrollReveal
                delay={0.06}
                className="flex flex-col gap-2.5 sm:gap-3 rounded-2xl border border-white/[0.08] bg-[#131313] p-2.5 sm:p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
              >
                {/* Top Row: 2 Upstream Chain Stages */}
                <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-2">
                  {DIOS_SYNC_CHAIN.slice(0, 2).map((stage) => {
                    const iconName = SYNC_STAGE_ICONS[stage.index] ?? 'layers';
                    return (
                      <button
                        key={stage.index}
                        type="button"
                        onClick={() => onNavigate(stage.suitePath)}
                        aria-label={`${stage.name}: ${stage.downstreamCommand} Explore ${stage.suiteLabel}`}
                        className="group flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#181818] p-5 sm:p-6 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors duration-150 hover:border-[#FF5A26]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-5">
                            <span className="text-xs font-medium text-[#949499]">
                              {stage.scope}
                            </span>
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#131313] text-[#C8C8CC] transition-colors group-hover:text-[#FF5A26]">
                              <FlexIcon name={iconName} className="h-4 w-4" />
                            </div>
                          </div>

                          <div className="text-3xl font-semibold leading-none tracking-[-0.03em] text-white tabular-nums transition-colors group-hover:text-[#FF5A26]">
                            {stage.index}
                          </div>
                          <h4 className="mt-3 text-lg font-semibold tracking-[-0.015em] text-white">
                            {stage.name}
                          </h4>
                          <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#949499]">
                            {stage.downstreamCommand}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 text-xs font-medium text-[#949499] transition-colors group-hover:text-white">
                          <span>{stage.suiteLabel}</span>
                          <FlexIcon
                            name="arrow-up-right"
                            className="h-3.5 w-3.5 text-[#FF5A26] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Row: 3 Execution Chain Stages */}
                <div className="grid grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-3">
                  {DIOS_SYNC_CHAIN.slice(2, 5).map((stage, idx) => {
                    const iconName = SYNC_STAGE_ICONS[stage.index] ?? 'layers';
                    const isFinal = idx === 2;
                    return (
                      <button
                        key={stage.index}
                        type="button"
                        onClick={() => onNavigate(stage.suitePath)}
                        aria-label={`${stage.name}: ${stage.downstreamCommand} Explore ${stage.suiteLabel}`}
                        className="group flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#181818] p-5 sm:p-6 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors duration-150 hover:border-[#FF5A26]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-5">
                            <span className="text-xs font-medium text-[#949499]">
                              {stage.scope}
                            </span>
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#131313] text-[#C8C8CC] transition-colors group-hover:text-[#FF5A26]">
                              <FlexIcon name={iconName} className="h-4 w-4" />
                            </div>
                          </div>

                          <div className="text-3xl font-semibold leading-none tracking-[-0.03em] text-white tabular-nums transition-colors group-hover:text-[#FF5A26]">
                            {stage.index}
                          </div>
                          <h4 className="mt-3 text-lg font-semibold tracking-[-0.015em] text-white">
                            {stage.name}
                          </h4>
                          <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#949499]">
                            {stage.downstreamCommand}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 text-xs font-medium text-[#949499] transition-colors group-hover:text-white">
                          <span>{stage.suiteLabel}</span>
                          <FlexIcon
                            name={isFinal ? 'refresh' : 'arrow-up-right'}
                            className="h-3.5 w-3.5 text-[#FF5A26] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </ScrollReveal>
            </div>
          )}
        </div>
      </section>

      {/* 02 · Deployment Velocity — Text First, Then Image */}
      <section className="border-b border-white/[0.06] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          {/* Open Editorial Text Block */}
          <ScrollReveal className="grid grid-cols-1 items-end gap-7 sm:gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
                02 · Deployment Velocity
              </p>
              <h2 className="text-[clamp(1.25rem,3vw,2.65rem)] font-semibold leading-[1.14] sm:leading-[1.1] tracking-[-0.025em] text-white text-balance mb-3 sm:mb-4">
                Live in Weeks, Not Years
              </h2>
              <p className="max-w-2xl text-sm sm:text-base leading-[1.65] sm:leading-[1.7] text-[#949499]">
                Because DIOS already encodes industrial entities and mathematical solver
                structures, deployment is configuration over your existing stack—not a
                multi-year custom R&amp;D build.
              </p>
            </div>

            <div className="grid grid-cols-2 divide-x divide-white/[0.08] border-y border-white/[0.08] py-4 lg:col-span-5">
              <div className="pr-3 sm:pr-5">
                <div className="text-[clamp(12px,3.3vw,20px)] font-semibold tracking-[-0.02em] text-[#FF5A26] whitespace-nowrap">
                  Weeks to Live
                </div>
                <div className="mt-1 text-[10px] sm:text-xs text-[#949499] whitespace-nowrap">
                  Rapid pilot-to-production
                </div>
              </div>
              <div className="pl-3 sm:pl-5">
                <div className="text-[clamp(12px,3.3vw,20px)] font-semibold tracking-[-0.02em] text-white whitespace-nowrap">
                  Zero Rip-and-Replace
                </div>
                <div className="mt-1 text-[10px] sm:text-xs text-[#949499] whitespace-nowrap">
                  Runs above current stack
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollStagger className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 sm:gap-8 border-t border-white/[0.08] pt-7 sm:pt-8 md:grid-cols-3 md:gap-10">
            {DIOS_SPEED_PILLARS.map((pillar) => (
              <ScrollStaggerItem key={pillar.index}>
                <div className="flex items-center gap-2 text-xs tabular-nums">
                  <span className="font-semibold text-[#FF5A26]">{pillar.index}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span className="font-medium text-[#949499]">
                    {VELOCITY_TAGS[pillar.index] ?? 'Architecture'}
                  </span>
                </div>
                <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.015em] text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#949499]">
                  {pillar.description}
                </p>
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>

          {/* Full-Width Visual Showcase */}
          <ScrollReveal delay={0.08} className="mt-10 lg:mt-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414]">
              {!velocityImgError ? (
                <>
                  <img
                    src="/src/assets/images/dios_deployment_velocity_1796916997987.jpg"
                    alt="Operations engineers overseeing synchronized automated production and logistics lanes configured under DIOS"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setVelocityImgError(true)}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/55 via-transparent to-black/15"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(255,90,38,0.14),#141414_65%)] p-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08] bg-[#181818] text-[#FF5A26] mb-4">
                    <FlexIcon name="layers" className="h-5 w-5" />
                  </div>
                  <p className="text-base font-semibold text-white">
                    Live DIOS Configuration Over Existing Operations
                  </p>
                  <p className="mt-1.5 max-w-md text-xs text-[#949499]">
                    Direct synchronization across ERP, MES, WMS, and automated production lanes.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[10.5px] sm:text-xs text-[#949499]">
              <span>
                Configured directly over live ERP, MES, and WMS execution floors
              </span>
              <span>Cloud · Hybrid VPC · On-Premise OT</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 03 · Enterprise Connectors & OT Security */}
      <section className="border-b border-white/[0.06] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
            {/* Left 4 Cols: Editorial Anchor Card */}
            <ScrollReveal
              direction="left"
              className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_0%_0%,rgba(255,90,38,0.12),#141414_62%)] p-5 sm:p-7 lg:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-3 sm:mb-4">
                  03 · Connectors &amp; OT Security
                </p>
                <h2 className="text-[clamp(1.18rem,2.4vw,2.15rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-3 sm:mb-4">
                  Integrates Cleanly With Strict IT &amp; OT Guardrails
                </h2>
                <p className="text-sm leading-[1.65] text-[#949499]">
                  Bidirectional APIs and containerized OT connectors read live operational
                  constraints and write approved schedules back into production—without
                  touching core ERP schemas.
                </p>
              </div>

              <div className="mt-6 sm:mt-8 border-t border-white/[0.08] pt-5 space-y-4 sm:space-y-5">
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="min-w-0">
                    <div className="text-[clamp(10.5px,3vw,12px)] sm:text-xs font-medium text-white whitespace-nowrap">
                      Cloud &amp; Hybrid VPC
                    </div>
                    <div className="mt-0.5 text-[clamp(8.5px,2.45vw,11.5px)] sm:text-xs text-[#949499] whitespace-nowrap">
                      Encrypted API sync
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[clamp(10.5px,3vw,12px)] sm:text-xs font-medium text-white whitespace-nowrap">
                      On-Premise OT
                    </div>
                    <div className="mt-0.5 text-[clamp(8.5px,2.45vw,11.5px)] sm:text-xs text-[#949499] whitespace-nowrap">
                      Air-gap container ready
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('#conversion-band')}
                  className="inline-flex min-h-[44px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2 text-xs sm:text-sm font-medium text-[#E5E5EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-[#FF5A26] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
                >
                  <span>Request Architecture Review</span>
                  <FlexIcon name="arrow-right" className="h-3.5 w-3.5 text-[#FF5A26]" />
                </button>
              </div>
            </ScrollReveal>

            {/* Right 8 Cols: Structured 2x2 Connector Card Tray */}
            <ScrollReveal
              direction="right"
              delay={0.06}
              className="lg:col-span-8 flex flex-col rounded-2xl border border-white/[0.08] bg-[#131313] p-2.5 sm:p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              <ScrollStagger className="grid flex-1 grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-2">
                {DIOS_INTEGRATIONS.map((item, idx) => {
                  const iconName = CONNECTOR_ICONS[item.system] ?? 'layers';
                  return (
                    <ScrollStaggerItem key={item.system} className="flex">
                      <div className="flex w-full flex-col justify-between rounded-xl border border-white/[0.07] bg-[#181818] p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-white/[0.15] transition-colors">
                        <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                          <span className="text-xs font-medium text-[#949499] tabular-nums">
                            0{idx + 1} · Stack Layer
                          </span>
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#131313] text-[#C8C8CC]">
                            <FlexIcon name={iconName} className="h-4 w-4" />
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold leading-tight tracking-[-0.025em] text-white">
                            {item.system}
                          </h3>
                          <div className="mt-1.5 text-[11px] sm:text-xs font-medium text-[#FF5A26]">
                            {item.examples}
                          </div>
                          <p className="mt-2 sm:mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#949499]">
                            {item.role}
                          </p>
                        </div>
                      </div>
                    </ScrollStaggerItem>
                  );
                })}
              </ScrollStagger>
            </ScrollReveal>
          </div>

          {/* CIO / OT Governance & Security Strip */}
          <ScrollReveal
            delay={0.08}
            className="mt-5 sm:mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
          >
            <div className="grid grid-cols-1 divide-y divide-white/[0.07] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {[
                {
                  index: '01',
                  title: 'Containerized OT Isolation',
                  detail:
                    'Runs inside your on-premise perimeter or private VPC with zero external data leakage.',
                },
                {
                  index: '02',
                  title: 'Read-Only Shadow First',
                  detail:
                    'Validates against live feeds in read-only mode before any write-back permission is enabled.',
                },
                {
                  index: '03',
                  title: 'Hard Business Guardrails',
                  detail:
                    'OTIF floors, safety buffers, and shift caps are enforced mathematically—never bypassed.',
                },
                {
                  index: '04',
                  title: 'Full Decision Audit Trail',
                  detail:
                    'Role-based overrides, versioned run-lists, and explainable constraint trade-offs.',
                },
              ].map((item, idx) => (
                <div
                  key={item.index}
                  className={`p-5 sm:p-6 ${
                    idx === 1 || idx === 3
                      ? 'sm:border-l sm:border-white/[0.07] lg:border-l-0'
                      : ''
                  } ${
                    idx >= 2 ? 'sm:border-t sm:border-white/[0.07] lg:border-t-0' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-semibold text-[#FF5A26] tabular-nums">
                      {item.index} · Governance
                    </span>
                    <FlexIcon name="shield" className="h-3.5 w-3.5 text-[#949499]" />
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-1.5">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-[#949499]">{item.detail}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 04 · 4-Week Pilot Deployment Roadmap */}
      <section className="border-b border-white/[0.06] py-12 sm:py-16 lg:py-22">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <ScrollReveal className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-5 sm:gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
                04 · Pilot Deployment Roadmap
              </p>
              <h2 className="text-[clamp(1.14rem,2.8vw,2.4rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-3">
                From Discovery Call to Verified Production ROI in Four Weeks
              </h2>
              <p className="text-[12.5px] sm:text-base leading-[1.55] sm:leading-[1.65] text-[#949499]">
                Designed to prove financial yield on live operational constraints without
                disrupting daily plant or warehouse execution.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('#conversion-band')}
              className="inline-flex min-h-[44px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2 text-xs sm:text-sm font-medium text-[#E5E5EA] hover:border-[#FF5A26] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Scope Your Week 1 Audit</span>
              <FlexIcon name="arrow-right" className="h-3.5 w-3.5 text-[#FF5A26]" />
            </button>
          </ScrollReveal>

          <div className="border-t border-white/[0.08] divide-y divide-white/[0.08]">
            {PILOT_ROADMAP.map((stage) => {
              const hasImgError = Boolean(failedRoadmapImages[stage.week]);
              return (
                <ScrollReveal
                  key={stage.week}
                  className="grid grid-cols-1 items-center gap-6 py-7 sm:gap-8 sm:py-9 lg:grid-cols-12 lg:gap-14 lg:py-12"
                >
                  {/* Text Column */}
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-2 text-xs tabular-nums">
                      <span className="font-semibold text-[#FF5A26]">
                        {stage.week}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span className="font-medium text-[#949499]">
                        {stage.phase}
                      </span>
                    </div>

                    <h3 className="mt-2.5 sm:mt-3 text-xl sm:text-[28px] font-semibold leading-[1.18] sm:leading-[1.15] tracking-[-0.025em] text-white text-balance">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 sm:mt-3 max-w-xl text-sm sm:text-base leading-[1.65] sm:leading-[1.7] text-[#949499]">
                      {stage.detail}
                    </p>

                    <div className="mt-5 sm:mt-6 grid max-w-lg grid-cols-2 gap-3 sm:gap-6 border-t border-white/[0.08] pt-4">
                      <div className="min-w-0">
                        <div className="text-[10px] sm:text-xs text-[#949499] whitespace-nowrap">
                          Execution Mode
                        </div>
                        <div className="mt-1 text-[clamp(8.5px,2.5vw,12px)] sm:text-xs font-medium text-[#E5E5EA] whitespace-nowrap">
                          {stage.mode}
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] sm:text-xs text-[#949499] whitespace-nowrap">
                          Phase Deliverable
                        </div>
                        <div className="mt-1 text-[clamp(8.5px,2.5vw,12px)] sm:text-xs font-medium text-white whitespace-nowrap">
                          {stage.deliverable}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Beside Image Column */}
                  <div className="lg:col-span-6">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414]">
                      {!hasImgError ? (
                        <>
                          <img
                            src={stage.image}
                            alt={stage.imageAlt}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedRoadmapImages((prev) => ({
                                ...prev,
                                [stage.week]: true,
                              }))
                            }
                            className={`h-full w-full object-cover ${stage.imagePosition}`}
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/45 via-transparent to-black/10"
                          />
                        </>
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(255,90,38,0.14),#141414_65%)] p-8 text-center">
                          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#181818] text-[#FF5A26]">
                            <FlexIcon name="layers" className="h-4 w-4" />
                          </div>
                          <p className="text-sm font-semibold text-white">
                            {stage.week} · {stage.title}
                          </p>
                          <p className="mt-1 text-xs text-[#949499]">
                            {stage.deliverable}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <ConversionSection
        headline="See DIOS Running on Your Constraints"
        subheadline="Schedule a 30-minute technical walkthrough with our optimization architects to evaluate deployment over your existing ERP/MES stack."
      />
    </>
  );
}
