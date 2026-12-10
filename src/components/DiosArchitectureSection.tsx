import { FlexIcon, type FlexIconName } from './FlexIcon';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from './ScrollReveal';

interface DiosArchitectureSectionProps {
  onNavigate?: (path: string) => void;
}

interface ArchitecturePillar {
  step: string;
  title: string;
  description: string;
  icon: FlexIconName;
}

const ARCHITECTURE_PILLARS: ArchitecturePillar[] = [
  {
    step: '01',
    title: 'Encode Enterprise',
    description:
      'Connects above ERP, MES, CRM, SCADA, and WMS feeds with zero rip-and-replace—unifying orders and plant state live.',
    icon: 'database',
  },
  {
    step: '02',
    title: 'Define Guardrails',
    description:
      'Operations teams lock margin floors, shift limits, changeover rules, and customer SLAs directly without writing code.',
    icon: 'shield',
  },
  {
    step: '03',
    title: 'Compute Optimum',
    description:
      'Exact MILP and CP-SAT solvers evaluate billions of production and fleet trade-offs together—never in silos.',
    icon: 'cpu',
  },
  {
    step: '04',
    title: 'Execute Live',
    description:
      'Writes optimal schedules back across cloud, hybrid, or on-premise OT environments and adapts continuously in real time.',
    icon: 'refresh',
  },
];

export function DiosArchitectureSection({ onNavigate }: DiosArchitectureSectionProps) {
  return (
    <section
      id="dios-architecture"
      className="scroll-mt-16 border-b border-white/[0.06] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
        {/* Clean Top-Left Editorial Statement + Optional Action */}
        <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-3">
              02 · The DIOS Architecture
            </p>
            <h2 className="text-[clamp(1.38rem,3.1vw,2.7rem)] font-semibold leading-[1.12] tracking-[-0.028em] text-white text-balance mb-3.5 sm:mb-4">
              From Telemetry to Executed Decisions
            </h2>
            <p className="text-[13px] sm:text-base leading-[1.6] text-[#949499]">
              Buried plant and supply-chain data costs millions. DIOS connects above your
              existing software—fast, reliable, enterprise-grade.
            </p>
          </div>

          {onNavigate && (
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/dios')}
                className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4.5 py-2 text-xs sm:text-sm font-medium text-[#E5E5EA] hover:border-[#FF5A26]/60 hover:bg-[#1E1E1E] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
              >
                <span>Explore DIOS</span>
                <FlexIcon name="arrow-right" className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </ScrollReveal>

        {/* Open Architectural Breathing Room + Clean Hairline-Divided Columns */}
        <ScrollStagger className="mt-14 sm:mt-20 lg:mt-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTURE_PILLARS.map((pillar, idx) => {
            const borderAndSpacing =
              idx === 0
                ? 'pb-8 sm:pr-7 lg:pb-0 lg:pr-8'
                : idx === 1
                  ? 'border-t border-white/[0.08] py-8 sm:border-t-0 sm:border-l sm:pt-0 sm:pb-8 sm:pl-7 lg:py-0 lg:px-8'
                  : idx === 2
                    ? 'border-t border-white/[0.08] py-8 sm:pt-8 sm:pb-0 sm:pr-7 lg:border-t-0 lg:border-l lg:py-0 lg:px-8'
                    : 'border-t border-white/[0.08] pt-8 sm:border-l sm:pl-7 lg:border-t-0 lg:pt-0 lg:pl-8';

            return (
              <ScrollStaggerItem key={pillar.step} className={borderAndSpacing}>
                <div className="mb-7 sm:mb-8">
                  <FlexIcon
                    name={pillar.icon}
                    className="h-6 w-6 sm:h-7 sm:w-7 text-[#FF5A26]"
                  />
                </div>

                <h3 className="text-[17px] sm:text-[18px] font-medium tracking-[-0.015em] text-white mb-2.5">
                  {pillar.title}
                </h3>

                <p className="text-[13px] sm:text-[14px] leading-[1.6] text-[#949499]">
                  {pillar.description}
                </p>
              </ScrollStaggerItem>
            );
          })}
        </ScrollStagger>
      </div>
    </section>
  );
}
