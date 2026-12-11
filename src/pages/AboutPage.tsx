import { useEffect, useRef, useState } from 'react';
import { FlexIcon } from '../components/FlexIcon';
import { HeroTopStars } from '../components/HeroTopStars';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from '../components/ScrollReveal';
import { ExecutiveScrambleText } from '../components/ExecutiveScrambleText';
import { CountUpNumber } from '../components/CountUpNumber';
import { ConversionSection } from '../components/ConversionSection';
import { LEADERSHIP_TEAM, PARTNER_LOGOS } from '../data/makkookData';

const ALLIANCE_MEMBERS: {
  index: string;
  layer: string;
  name: string;
  role: string;
  url?: string;
  highlight?: boolean;
}[] = [
  {
    index: '01',
    layer: 'Decision Intelligence',
    name: 'Makkook.AI',
    role: 'Real-time MILP & CP-SAT optimization solvers deployed above existing industrial stacks.',
    highlight: true,
  },
  {
    index: '02',
    layer: 'Institutional Launchpad',
    name: 'ITIDA EME',
    role: 'Egypt Makes Electronics (EME) initiative backing industrial & deep-tech innovation at Imhotep IDC.',
    url: 'https://itida.gov.eg/English/Programs/egyptmakeselectronics/Pages/default.aspx',
  },
  {
    index: '03',
    layer: 'Smart Factory & PLM',
    name: 'Promech Group',
    role: 'CAD/CAM, 3DEXPERIENCE PLM engineering, 3D metrology, and industrial manufacturing modernization.',
    url: 'https://promech-group.com/',
  },
  {
    index: '04',
    layer: 'Industrial Digitization',
    name: 'Fruitful Solutions',
    role: 'End-to-end industrial digitization, machine vision, cloud workflows, and smart enterprise systems.',
    url: 'https://fruitful.solutions/',
  },
];

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [allianceImgError, setAllianceImgError] = useState(false);
  const profileDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = profileDialogRef.current;
    if (!dialog) return;
    if (profileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!profileOpen && dialog.open) {
      dialog.close();
    }
  }, [profileOpen]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-24 pb-12 sm:pt-32 sm:pb-14 lg:pt-40 lg:pb-20">
        <HeroTopStars />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[460px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,90,38,0.18)_0%,rgba(15,15,15,0)_72%)] blur-2xl"
        />
        <div className="relative mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <div className="max-w-4xl">
            <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
              About Makkook.AI
            </p>
            <h1 className="text-[clamp(1.25rem,3.6vw,3.25rem)] font-semibold leading-[1.14] sm:leading-[1.08] tracking-[-0.03em] text-white mb-4 sm:mb-6">
              Optimal Decisions for Your Hyper-Complex Operations
            </h1>
            <p className="text-[15px] sm:text-base leading-[1.65] sm:leading-[1.7] text-[#949499] mb-3.5 sm:mb-4">
              Makkook AI builds the{' '}
              <strong className="font-medium text-white">
                Decision Intelligence Operating System
              </strong>{' '}
              for modern industry. While the world experiments with isolated AI tools and
              descriptive dashboards, we focus on transforming how operations actually run.
            </p>
            <p className="text-[15px] sm:text-base leading-[1.65] sm:leading-[1.7] text-[#949499] mb-6 sm:mb-8">
              By decomposing hyper-complex operations into mathematical structures, we don’t
              provide recommendations—we deliver permanent decision-intelligence architecture.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('#conversion-band')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_-6px_rgba(255,90,38,0.4)] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
              >
                Book Discovery Call
                <FlexIcon name="arrow-right" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-5 py-2.5 text-sm font-medium text-[#E5E5EA] hover:border-[#FF5A26] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Executive Profile</span>
                <FlexIcon name="book-open" className="h-4 w-4 text-[#FF5A26]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 01 · Scientific Contributions */}
      <section className="border-b border-white/[0.06] py-12 sm:py-16 lg:py-22">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
            {/* Left 5 Cols: Editorial Research Narrative Anchor */}
            <ScrollReveal
              direction="left"
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[radial-gradient(circle_at_0%_0%,rgba(255,90,38,0.12),#141414_62%)] p-5 sm:p-7 lg:p-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:col-span-5"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
                  01 · Scientific Contributions
                </p>
                <h2 className="text-[clamp(1.18rem,2.5vw,2.2rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-3.5 sm:mb-4">
                  Grounded in Global Computational Intelligence Research
                </h2>
                <p className="text-sm sm:text-[15px] leading-[1.65] sm:leading-[1.7] text-[#949499] mb-3.5 sm:mb-4">
                  Makkook AI is powered by an elite technical core of operations
                  researchers and computer scientists whose individual contributions have
                  set international benchmarks in computational intelligence.
                </p>
                <p className="text-sm sm:text-[15px] leading-[1.65] sm:leading-[1.7] text-[#949499]">
                  Rather than wrapping generic prompts, our solvers translate decades of
                  peer-reviewed optimization research directly into production-grade
                  industrial schedules.
                </p>
              </div>

              <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4 border-t border-white/[0.08] pt-5 sm:pt-6">
                <div className="min-w-0">
                  <div className="text-[clamp(10.5px,3vw,12px)] sm:text-xs font-medium text-white whitespace-nowrap">
                    Academic Core
                  </div>
                  <div className="mt-1 text-[clamp(8.5px,2.45vw,11.5px)] sm:text-xs text-[#949499] whitespace-nowrap">
                    Cairo University · EUI · MSA
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="text-[clamp(10.5px,3vw,12px)] sm:text-xs font-medium text-white whitespace-nowrap">
                    Solver Foundations
                  </div>
                  <div className="mt-1 text-[clamp(8.5px,2.45vw,11.5px)] sm:text-xs text-[#949499] whitespace-nowrap">
                    MILP · CP-SAT · Metaheuristics
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right 7 Cols: 1 + 2 Scientific Credentials Bento Tray */}
            <ScrollReveal
              direction="right"
              delay={0.06}
              className="flex flex-col gap-2.5 sm:gap-3 rounded-2xl border border-white/[0.08] bg-[#131313] p-2.5 sm:p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] lg:col-span-7"
            >
              {/* Top Wide Card: 60+ Peer-Reviewed Publications */}
              <div className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#181818] p-5 sm:p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                  <span className="text-xs font-medium text-[#949499] tabular-nums">
                    01 · Google Scholar Publications
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#131313] text-[#FF5A26]">
                    <FlexIcon name="book-open" className="h-4 w-4" />
                  </div>
                </div>

                <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-[auto_1fr] sm:gap-8">
                  <div>
                    <div className="text-4xl sm:text-5xl font-semibold leading-none tracking-[-0.03em] text-[#FF5A26] tabular-nums">
                      <CountUpNumber value="60+" />
                    </div>
                    <div className="mt-2 text-base font-semibold text-white">
                      Peer-Reviewed Papers
                    </div>
                  </div>
                  <p className="text-xs sm:text-[13px] leading-[1.65] text-[#949499]">
                    Published across international operations research and intelligent
                    systems journals—including 35 OR solver papers led by Prof. Ali Khater
                    and 16 AI and data mining papers led by Dr. Ayman El-Kilany.
                  </p>
                </div>
              </div>

              {/* Bottom 2-Column Row: IEEE Competition Wins */}
              <div className="grid flex-1 grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#181818] p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                      <span className="text-xs font-medium text-[#949499] tabular-nums">
                        02 · IEEE CEC 2021
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#131313] text-[#FF5A26]">
                        <FlexIcon name="award" className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="text-2xl sm:text-3xl font-semibold leading-none tracking-[-0.025em] text-white">
                      First-Place Win
                    </div>
                    <h3 className="mt-2 sm:mt-2.5 text-sm font-medium text-[#E5E5EA]">
                      Congress on Evolutionary Computation
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#949499]">
                    Earned #1 international benchmark placement from the IEEE for
                    mathematical optimization algorithm performance.
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#181818] p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                      <span className="text-xs font-medium text-[#949499] tabular-nums">
                        03 · IEEE WCCI 2020
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#131313] text-[#C8C8CC]">
                        <FlexIcon name="globe" className="h-4 w-4" />
                      </div>
                    </div>

                    <div className="text-2xl sm:text-3xl font-semibold leading-none tracking-[-0.025em] text-white">
                      Global Runner-Up
                    </div>
                    <h3 className="mt-2 sm:mt-2.5 text-sm font-medium text-[#E5E5EA]">
                      World Congress · Glasgow, UK
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#949499]">
                    Finished second worldwide at the 2020 IEEE World Congress on
                    Computational Intelligence competition.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="border-b border-white/[0.06] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <ScrollReveal className="max-w-3xl mb-8 sm:mb-10">
            <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2">
              02 · Leadership &amp; Scientific Core
            </p>
            <h2 className="text-[clamp(1.25rem,2.6vw,2.15rem)] font-semibold tracking-[-0.02em] text-white mb-2">
              Meet Our Leaders
            </h2>
            <p className="text-sm text-[#949499]">
              Decades of industrial execution, enterprise SaaS scaling, and operations
              research leadership.
            </p>
          </ScrollReveal>

          <div className="rounded-2xl border border-white/[0.08] bg-[#131313] p-2.5 sm:p-3">
            <ScrollStagger className="grid grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {LEADERSHIP_TEAM.map((leader) => (
                <ScrollStaggerItem key={leader.name} className="flex">
                  <article className="flex w-full flex-col overflow-hidden rounded-xl border border-white/[0.07] bg-[#181818]">
                    <div className="aspect-[4/3] sm:aspect-[4/4] w-full overflow-hidden border-b border-white/[0.06] bg-[#101010]">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 p-4 sm:p-5">
                      <div className="text-xs font-medium text-[#FF5A26] tabular-nums mb-1">
                        {leader.index} · {leader.role}
                      </div>
                      <h3 className="text-base font-semibold text-white mb-2">
                        {leader.name}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#949499]">{leader.bio}</p>
                    </div>
                  </article>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </div>
        </div>
      </section>

      {/* 03 · Industrial Sovereignty: Editorial Feature Split + 4-Column Alliance Stack */}
      <section className="border-b border-white/[0.06] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          {/* Upper Open Split: Manifesto Left + Architectural Image Right */}
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
            <ScrollReveal direction="left" className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
                03 · Industrial Sovereignty
              </p>
              <h2 className="text-[clamp(1.25rem,3.1vw,2.75rem)] font-semibold leading-[1.12] sm:leading-[1.08] tracking-[-0.025em] text-white text-balance mb-4 sm:mb-5">
                The ManuTech Alliance
              </h2>
              <p className="max-w-xl text-sm sm:text-base leading-[1.65] sm:leading-[1.7] text-[#949499] mb-6 sm:mb-7">
                Makkook AI is a founding member of the{' '}
                <strong className="font-medium text-white">ManuTech Alliance</strong>,
                the first industrial technology powerhouse in the Middle East. Launched
                at the{' '}
                <strong className="font-medium text-white">
                  Imhotep Innovation and Development Center
                </strong>{' '}
                in partnership with{' '}
                <strong className="font-medium text-white">ITIDA EME</strong>, we joined
                forces with{' '}
                <strong className="font-medium text-white">Promech Group</strong> and{' '}
                <strong className="font-medium text-white">Fruitful Solutions</strong> to
                deliver a localized, full-stack alternative to legacy international
                vendors.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('/resources')}
                  className="inline-flex min-h-[44px] sm:min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2 text-xs sm:text-sm font-medium text-[#E5E5EA] hover:border-[#FF5A26] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
                >
                  <span>Read ManuTech Declaration</span>
                  <FlexIcon name="arrow-right" className="h-3.5 w-3.5 text-[#FF5A26]" />
                </button>

                <div className="flex items-center gap-2 text-xs text-[#949499]">
                  <span>Imhotep IDC</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>Cairo, Egypt</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.06} className="lg:col-span-6">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414]">
                {!allianceImgError ? (
                  <>
                    <img
                      src="/src/assets/images/manutech_sovereignty_alliance_1796918874813.jpg"
                      alt="Industrial technology innovation campus and smart manufacturing pavilion representing the ManuTech Alliance"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setAllianceImgError(true)}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/45 via-transparent to-black/10"
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(255,90,38,0.14),#141414_65%)] p-8 text-center">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#181818] text-[#FF5A26]">
                      <FlexIcon name="building" className="h-4 w-4" />
                    </div>
                    <p className="text-sm font-semibold text-white">
                      The ManuTech Alliance
                    </p>
                    <p className="mt-1 text-xs text-[#949499]">
                      Imhotep Innovation and Development Center · Cairo, Egypt
                    </p>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Lower Asymmetric 4/8 Founding Alliance Architecture */}
          <div className="mt-10 border-t border-white/[0.08] pt-8 sm:mt-14 sm:pt-10 lg:mt-16 lg:pt-12">
            <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14">
              <ScrollReveal direction="left" className="lg:col-span-4">
                <p className="text-xs font-medium text-[#FF5A26] mb-2">
                  Founding Alliance Architecture
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold leading-[1.18] tracking-[-0.02em] text-white text-balance">
                  End-to-End Regional Industrial Powerhouse
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#949499]">
                  Four complementary institutions spanning mathematical decision
                  solvers, institutional electronics backing, smart factory PLM,
                  and industrial digitization.
                </p>
              </ScrollReveal>

              <ScrollStagger className="grid grid-cols-1 gap-x-10 gap-y-6 sm:gap-y-8 sm:grid-cols-2 lg:col-span-8">
                {ALLIANCE_MEMBERS.map((member) => {
                  const content = (
                    <>
                      <div className="flex items-baseline justify-between gap-2">
                        <h4
                          className={`inline-flex items-center gap-1.5 text-[15px] sm:text-lg font-semibold tracking-[-0.015em] whitespace-nowrap transition-colors ${
                            member.highlight
                              ? 'text-[#FF5A26]'
                              : 'text-white group-hover:text-[#FF5A26]'
                          }`}
                        >
                          <span>{member.name}</span>
                          {member.url && (
                            <FlexIcon
                              name="arrow-up-right"
                              className="h-3.5 w-3.5 text-[#949499] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF5A26]"
                            />
                          )}
                        </h4>
                        <span className="text-[10.5px] sm:text-xs text-[#949499] tabular-nums whitespace-nowrap">
                          {member.index} · {member.layer}
                        </span>
                      </div>
                      <p className="mt-2 sm:mt-2.5 text-sm leading-[1.65] text-[#949499]">
                        {member.role}
                      </p>
                    </>
                  );

                  return (
                    <ScrollStaggerItem key={member.name}>
                      {member.url ? (
                        <a
                          href={member.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block border-t border-white/[0.1] pt-4 sm:pt-5 transition-colors hover:border-[#FF5A26]/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A26]"
                        >
                          {content}
                        </a>
                      ) : (
                        <div
                          className={`border-t pt-4 sm:pt-5 ${
                            member.highlight ? 'border-[#FF5A26]/65' : 'border-white/[0.1]'
                          }`}
                        >
                          {content}
                        </div>
                      )}
                    </ScrollStaggerItem>
                  );
                })}
              </ScrollStagger>
            </div>
          </div>
        </div>
      </section>

      {/* 04 · Partner Ecosystem */}
      <section className="border-b border-white/[0.06] py-12 sm:py-16 lg:py-22">
        <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <ScrollReveal className="mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
                04 · Partner Ecosystem
              </p>
              <h2 className="text-[clamp(1.18rem,2.5vw,2.2rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-2">
                Enterprise Clients, ERP Integrators &amp; Technology Partners
              </h2>
              <p className="text-sm sm:text-base leading-[1.65] text-[#949499]">
                Trusted across multi-site enterprise deployments, industrial machinery
                OEMs, and regional ERP integration ecosystems.
              </p>
            </div>

            <div className="text-[11px] sm:text-xs text-[#949499] tabular-nums whitespace-nowrap">
              15 Ecosystem Organizations · 7+ Countries
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.06}
            className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-px lg:grid-cols-5">
              {PARTNER_LOGOS.map((partner, idx) => (
                <div
                  key={partner.name}
                  className="group relative flex h-24 sm:h-28 lg:h-32 items-center justify-center overflow-hidden bg-[#141414] px-3 sm:px-4 transition-colors duration-200 hover:bg-[#19191D]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 left-3 sm:top-3 sm:left-3.5 text-[11px] font-medium tabular-nums text-[#949499]/70 transition-colors duration-200 group-hover:text-[#FF5A26]"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <img
                    src={partner.src}
                    alt={partner.name}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-20 sm:h-24 lg:h-28 w-auto max-w-[140px] sm:max-w-none object-contain mix-blend-screen opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <ConversionSection />

      <dialog
        ref={profileDialogRef}
        onCancel={() => setProfileOpen(false)}
        onClose={() => setProfileOpen(false)}
        onClick={(e) => {
          if (e.target === profileDialogRef.current) setProfileOpen(false);
        }}
        aria-labelledby="company-profile-brief-title"
        className="m-auto max-h-[92vh] w-[calc(100vw-24px)] sm:w-[90vw] max-w-none overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131313] p-2 sm:p-3 text-[#949499] backdrop:bg-black/85"
      >
        {profileOpen && (
          <div className="max-h-[calc(92vh-16px)] sm:max-h-[calc(90vh-24px)] overflow-y-auto rounded-xl border border-white/[0.07] bg-[#181818]">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#181818]/95 px-4 py-3.5 sm:px-10 sm:py-5 lg:px-12 backdrop-blur-md">
              <div className="text-xs sm:text-sm font-medium tracking-[0.02em] text-[#FF5A26]">
                Makkook.AI · Executive Company Brief
              </div>
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                aria-label="Close company profile brief"
                className="inline-flex h-10 w-10 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] text-white hover:border-[#FF5A26] transition-colors"
              >
                <FlexIcon name="close" className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 sm:p-10 lg:p-12 space-y-7 sm:space-y-10">
              {/* Top Executive Split: Lead Thesis Left + 2x2 Key Metrics Right */}
              <div className="grid grid-cols-1 items-start gap-7 sm:gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <h2
                    id="company-profile-brief-title"
                    className="text-xl sm:text-3xl lg:text-[2.25rem] font-semibold leading-[1.14] sm:leading-[1.12] tracking-[-0.025em] text-white text-balance mb-3 sm:mb-4"
                  >
                    <ExecutiveScrambleText text="Decision Intelligence Operating System (DIOS)" />
                  </h2>
                  <p className="max-w-2xl text-sm sm:text-base leading-[1.65] sm:leading-[1.75] text-[#949499]">
                    Makkook.AI transforms hyper-complex manufacturing, supply chain,
                    logistics, and retail operations from reactive spreadsheets into
                    mathematically optimal decisions executed above your live ERP, MES,
                    WMS, and SCADA stack.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:gap-x-8 sm:gap-y-6 lg:col-span-5">
                  {[
                    { value: '$7.7M', label: '4-Month Retail Yield' },
                    { value: '60+', label: 'Peer-Reviewed Papers' },
                    { value: '70+', label: 'Enterprise AI Projects' },
                    { value: '7+', label: 'Active Markets' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="border-t border-white/[0.1] pt-3.5 sm:pt-4"
                    >
                      <div className="text-2xl sm:text-3xl font-semibold leading-none tracking-[-0.025em] text-[#FF5A26] tabular-nums">
                        <CountUpNumber value={stat.value} />
                      </div>
                      <div className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#949499]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Capabilities & Suites — Full-Width 4-Column Showcase */}
              <div className="border-t border-white/[0.08] pt-6 sm:pt-8">
                <div className="text-xs font-medium text-[#FF5A26] mb-4 sm:mb-5">
                  Core Capabilities &amp; Suites
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4 lg:gap-8">
                  {[
                    {
                      index: '01',
                      name: 'Manufacturing Suite',
                      detail: 'Multi-horizon furnace, line & shift sequencing',
                    },
                    {
                      index: '02',
                      name: 'Supply Chain Suite',
                      detail: 'Multi-echelon stock, replenishment & MOQ optimization',
                    },
                    {
                      index: '03',
                      name: 'Logistics Suite',
                      detail: 'Fleet dispatch, routing & critical-path delay alerts',
                    },
                    {
                      index: '04',
                      name: 'Retail Suite',
                      detail: '17,500+ SKU daily replenishment & margin lift',
                    },
                  ].map((suite) => (
                    <div
                      key={suite.name}
                      className="border-t border-white/[0.08] pt-4"
                    >
                      <div className="text-xs font-medium text-[#949499] tabular-nums">
                        {suite.index}
                      </div>
                      <h3 className="mt-1.5 text-base font-semibold text-white">
                        {suite.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#949499]">
                        {suite.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3.5 sm:gap-4 border-t border-white/[0.08] pt-5 sm:pt-6">
                <a
                  href="https://drive.google.com/file/d/1zYYVlQ-qEOwurSsw8tOcIU0vzLfLle6I/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] sm:min-h-0 items-center justify-center sm:justify-start gap-2 text-sm font-medium text-[#E5E5EA] hover:text-[#FF5A26] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open Full PDF Deck</span>
                  <FlexIcon name="external-link" className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onNavigate('#conversion-band');
                  }}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-6 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Book Discovery Call</span>
                  <FlexIcon name="arrow-right" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
