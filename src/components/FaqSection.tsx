import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FlexIcon } from './FlexIcon';
import { DIOS_EASE, ScrollReveal, ScrollStagger, ScrollStaggerItem } from './ScrollReveal';
import { EXECUTIVE_FAQS } from '../data/makkookData';

const FAQ_TOPICS = [
  'Time to ROI',
  'Solvers vs. BI & LLMs',
  'Human Command',
  'Stack Compatibility',
  'OT Deployment',
  'Pilot Engagement',
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-white/[0.06] py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Cols: Open Editorial Anchor */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollReveal direction="left">
              <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
                06 · Executive FAQ
              </p>
              <h2 className="text-[clamp(1.22rem,2.8vw,2.35rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-3 sm:mb-4">
                Frequently Asked Questions
              </h2>
              <p className="max-w-md text-sm sm:text-base leading-[1.65] text-[#949499] mb-6 sm:mb-8">
                Clear answers for operations, IT, and executive leaders on stack
                compatibility, ROI timelines, OT security, and human command.
              </p>

              <a
                href="https://cal.com/makkook.ai/ai-consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] sm:min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-5 py-2.5 text-sm font-medium text-[#E5E5EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-[#FF5A26] hover:text-[#FF5A26] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
              >
                <FlexIcon name="calendar" className="h-4 w-4 text-[#FF5A26]" />
                <span>Ask Our Architects Live</span>
                <FlexIcon name="external-link" className="h-3.5 w-3.5" />
              </a>
            </ScrollReveal>
          </div>

          {/* Right 7 Cols: Open Architectural Hairline Accordion (no nested boxes) */}
          <ScrollStagger className="lg:col-span-7 border-y border-white/[0.08] divide-y divide-white/[0.08]">
            {EXECUTIVE_FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              const number = String(idx + 1).padStart(2, '0');
              const topic = FAQ_TOPICS[idx] ?? 'Architecture';
              const triggerId = `faq-trigger-${idx}`;
              const panelId = `faq-panel-${idx}`;

              return (
                <ScrollStaggerItem
                  key={item.question}
                  distance={12}
                  className={`transition-colors duration-150 ${
                    isOpen ? 'bg-white/[0.025]' : 'hover:bg-white/[0.015]'
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="group flex min-h-[56px] w-full items-start justify-between gap-3 sm:gap-6 px-2 py-4 sm:px-4 sm:py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF5A26]"
                  >
                    <div className="min-w-0 flex-1 grid grid-cols-1 gap-1.5 sm:grid-cols-[176px_1fr] sm:gap-6 sm:items-baseline">
                      <div className="flex items-center gap-2 text-xs whitespace-nowrap">
                        <span
                          className={`font-semibold tabular-nums transition-colors duration-150 ${
                            isOpen ? 'text-[#FF5A26]' : 'text-[#6E6E73] group-hover:text-[#949499]'
                          }`}
                        >
                          {number}
                        </span>
                        <span aria-hidden="true" className="text-white/20">
                          ·
                        </span>
                        <span
                          className={`font-medium transition-colors duration-150 ${
                            isOpen
                              ? 'text-[#E5E5EA]'
                              : 'text-[#949499] group-hover:text-[#C8C8CC]'
                          }`}
                        >
                          {topic}
                        </span>
                      </div>

                      <span
                        className={`block text-[13.5px] sm:text-base font-medium leading-snug tracking-[-0.01em] transition-colors duration-150 ${
                          isOpen
                            ? 'text-white'
                            : 'text-[#E5E5EA] group-hover:text-white'
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-8 w-8 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-150 ${
                        isOpen
                          ? 'text-[#FF5A26]'
                          : 'text-[#6E6E73] group-hover:text-white'
                      }`}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.65"
                        strokeLinecap="round"
                      >
                        <line x1="3.5" y1="8" x2="12.5" y2="8" />
                        {!isOpen && <line x1="8" y1="3.5" x2="8" y2="12.5" />}
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: DIOS_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-2 pb-5 sm:px-4 sm:pb-7">
                          <div className="sm:pl-[200px] sm:pr-11">
                            <p className="max-w-2xl text-sm leading-[1.7] text-[#B8B8C2]">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </ScrollStaggerItem>
              );
            })}
          </ScrollStagger>
        </div>
      </div>
    </section>
  );
}
