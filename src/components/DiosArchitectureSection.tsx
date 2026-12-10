import { FlexIcon, type FlexIconName } from './FlexIcon';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from './ScrollReveal';
import { DIOS_INTEGRATIONS } from '../data/makkookData';

interface DiosArchitectureSectionProps {
  onNavigate?: (path: string) => void;
}

const INTEGRATION_ICONS: Record<string, FlexIconName> = {
  ERP: 'database',
  MES: 'cpu',
  CRM: 'building',
  'SCADA & WMS': 'layers',
};

const ARCHITECTURE_STEPS = [
  {
    step: '01',
    title: 'Encode Enterprise',
    detail: 'Ingests live ERP, MES, WMS, and SCADA signals into one operational model.',
  },
  {
    step: '02',
    title: 'Define Guardrails',
    detail: 'Teams set margin targets, shift caps, and service floors without code.',
  },
  {
    step: '03',
    title: 'Compute Optimum',
    detail: 'Exact MILP and CP-SAT solvers evaluate billions of trade-offs at once.',
  },
  {
    step: '04',
    title: 'Execute Live',
    detail: 'Writes optimal schedules back and re-optimizes as floor reality shifts.',
  },
];

export function DiosArchitectureSection({ onNavigate }: DiosArchitectureSectionProps) {
  return (
    <section
      id="dios-architecture"
      className="scroll-mt-16 border-b border-white/[0.06] py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
        {/* Top Row: 5 / 7 Architectural Narrative + Existing Stack Grid */}
        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Left 5 Cols: Design-System Editorial Anchor */}
          <ScrollReveal
            direction="left"
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_0%_0%,rgba(255,90,38,0.10),#141414_62%)] p-5 sm:p-7 lg:p-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
                02 · The DIOS Architecture
              </p>
              <h2 className="text-[clamp(1.25rem,2.7vw,2.4rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-3 sm:mb-4">
                From Telemetry to Executed Decisions
              </h2>
              <p className="text-[12.5px] sm:text-base leading-[1.55] sm:leading-[1.65] text-[#949499]">
                DIOS connects cleanly above your existing stack—synchronizing plant
                sequencing, replenishment, and fleet dispatch in one closed-loop decision
                cycle.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 sm:pt-6">
              <div className="text-xs">
                <div className="font-medium text-white">Zero Rip-and-Replace</div>
                <div className="mt-0.5 text-[#6E6E73]">
                  Cloud · Hybrid · On-Premise OT
                </div>
              </div>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('/dios')}
                  className="inline-flex min-h-[44px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2 text-xs sm:text-sm font-medium text-[#E5E5EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-white/[0.22] hover:bg-[#1E1E1E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
                >
                  <span>Explore DIOS</span>
                  <FlexIcon name="arrow-right" className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </ScrollReveal>

          {/* Right 7 Cols: 2x2 Stack Connector Cards */}
          <ScrollStagger className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
            {DIOS_INTEGRATIONS.map((item, idx) => {
              const iconName = INTEGRATION_ICONS[item.system] ?? 'layers';
              return (
                <ScrollStaggerItem key={item.system} className="flex">
                  <div className="flex w-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#181818] p-3.5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-white/[0.16] transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6">
                    <span className="text-[11px] sm:text-xs font-medium text-[#949499] tabular-nums">
                      0{idx + 1} · Stack
                    </span>
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#131313] text-[#C8C8CC] shrink-0">
                      <FlexIcon name={iconName} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[15px] sm:text-lg font-semibold tracking-[-0.015em] text-white">
                      {item.system}
                    </h3>
                    <p className="mt-1 text-[10px] sm:text-xs leading-snug text-[#949499]">
                      {item.examples}
                    </p>
                  </div>
                </div>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStagger>
        </div>

        {/* Bottom Row: Unified 4-Stage Closed-Loop Execution Strip */}
        <ScrollReveal
          delay={0.08}
          className="mt-4 sm:mt-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
        >
          <div className="grid grid-cols-1 divide-y divide-white/[0.07] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {ARCHITECTURE_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className={`p-5 sm:p-6 lg:p-7 ${
                  idx === 1 || idx === 3
                    ? 'sm:border-l sm:border-white/[0.07] lg:border-l-0'
                    : ''
                } ${
                  idx >= 2 ? 'sm:border-t sm:border-white/[0.07] lg:border-t-0' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-3">
                  <span className="text-xs font-semibold text-[#FF5A26] tabular-nums">
                    {item.step}
                  </span>
                  <FlexIcon
                    name={idx === ARCHITECTURE_STEPS.length - 1 ? 'refresh' : 'arrow-right'}
                    className="h-3.5 w-3.5 text-[#6E6E73]"
                  />
                </div>
                <h3 className="text-base font-semibold tracking-[-0.015em] text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[12px] sm:text-[13px] leading-relaxed text-[#949499]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
