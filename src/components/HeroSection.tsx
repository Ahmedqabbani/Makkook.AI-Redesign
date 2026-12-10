import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { FlexIcon } from './FlexIcon';
import { HeroTopStars } from './HeroTopStars';
import { DIOS_EASE, ScrollReveal } from './ScrollReveal';
import { TypewriterText } from './TypewriterText';
import { PARTNER_LOGOS } from '../data/makkookData';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
}

const HERO_VIDEO_ID = 'RYUfn1B1uyM';
const HERO_POSTER_PRIMARY = `https://i.ytimg.com/vi/${HERO_VIDEO_ID}/maxresdefault.jpg`;
const HERO_POSTER_FALLBACK = `https://i.ytimg.com/vi/${HERO_VIDEO_ID}/hqdefault.jpg`;

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [posterSrc, setPosterSrc] = useState(HERO_POSTER_PRIMARY);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const spotlightY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const spotlightOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-24"
    >
      <HeroTopStars />
      {/* Centered volumetric burnt-orange spotlight spanning behind top navbar, hero copy & widescreen video */}
      <motion.div
        aria-hidden="true"
        style={{ y: spotlightY, opacity: spotlightOpacity }}
        className="pointer-events-none absolute -top-24 left-1/2 h-[680px] w-[1320px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,94,38,0.28)_0%,rgba(210,68,22,0.14)_44%,rgba(15,15,15,0)_78%)] blur-2xl"
      />

      <div className="relative mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
        {/* Centered Editorial Copy + Dual CTAs */}
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-medium text-[#C8C8CC] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] mb-4 sm:mb-5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A26]" aria-hidden="true" />
            <span>Decision Intelligence Operating System</span>
          </div>

          <h1 className="text-[clamp(1.45rem,4.6vw,4.15rem)] font-semibold leading-[1.08] sm:leading-[1.06] tracking-[-0.03em] text-white mb-4 sm:mb-5">
            Optimal Decisions.
            <br />
            <TypewriterText text="Executed Instantly." className="text-[#FF5A26]" />
          </h1>

          <p className="max-w-4xl text-[clamp(11.5px,3.1vw,17px)] leading-[1.5] sm:leading-[1.65] text-[#949499] mb-6 sm:mb-7">
            Shift from guesswork and spreadsheets in your industrial operations to the
            mathematically optimal decision—calculated and executed in real time with
            your own operations team in full control.
          </p>

          <div className="flex w-full sm:w-auto flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 mb-3.5">
            <a
              href="#conversion-band"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#conversion-band');
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_28px_-6px_rgba(255,90,38,0.45)] hover:brightness-110 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book Discovery Call
              <FlexIcon name="arrow-right" className="h-3.5 w-3.5" />
            </a>
            <a
              href="/dios"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/dios');
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4.5 py-2.5 text-sm font-medium text-[#E5E5EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-white/[0.22] hover:bg-[#1E1E1E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
            >
              <FlexIcon name="play" className="h-3.5 w-3.5 text-[#FF5A26]" />
              See DIOS in Action
            </a>
          </div>

          <p className="text-[clamp(8.8px,2.4vw,12px)] leading-relaxed text-[#6E6E73] whitespace-nowrap">
            Live in weeks · Connects above ERP, MES &amp; WMS · Zero rip-and-replace
          </p>
        </div>

        {/* Full-Width Widescreen Video Stage with Custom Play Facade */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.82, delay: 0.1, ease: DIOS_EASE }}
          className="relative mt-8 sm:mt-10 w-full"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-10 h-44 rounded-full bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,90,38,0.22)_0%,rgba(255,90,38,0.06)_45%,transparent_75%)] blur-2xl"
          />
          <div className="relative aspect-video w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/[0.11] bg-[#111111] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_90px_-18px_rgba(0,0,0,0.9)]">
            {isPlaying ? (
              <iframe
                src={`https://www.youtube.com/embed/${HERO_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                title="DIOS Decision Intelligence Operating System Overview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label="Play DIOS overview video"
                className="group relative block h-full w-full cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
              >
                <img
                  src={posterSrc}
                  alt="DIOS Decision Intelligence Operating System overview video preview"
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (posterSrc !== HERO_POSTER_FALLBACK) {
                      setPosterSrc(HERO_POSTER_FALLBACK);
                    }
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
                {/* Soft edge vignette without YouTube overlays */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,15,15,0.04)_0%,rgba(15,15,15,0.24)_75%,rgba(10,10,12,0.45)_100%)] transition-opacity duration-200 group-hover:opacity-85"
                />

                {/* Custom Makkook Center Play Button */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div className="relative flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(255,90,38,0.42)_0%,rgba(255,90,38,0.08)_55%,transparent_75%)] opacity-80 blur-xl transition-all duration-300 group-hover:scale-110 group-hover:opacity-100"
                    />
                    <div className="relative rounded-xl border border-white/20 bg-[#141414]/88 p-1.5 backdrop-blur-md shadow-[0_18px_44px_-10px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.16)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
                      <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_28px_-4px_rgba(255,90,38,0.55)]">
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="h-5 w-5 fill-white text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]"
                        >
                          <path d="M7.4 6.1a.85.85 0 0 1 1.28-.73l8.35 5.89a.85.85 0 0 1 0 1.48l-8.35 5.89a.85.85 0 0 1-1.28-.73V6.1Z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            )}
          </div>
        </motion.div>

        {/* Full-Width Enterprise Trust Marquee Strip */}
        <ScrollReveal
          distance={14}
          className="mt-9 sm:mt-12 w-full border-t border-white/[0.06] pt-6 sm:pt-8 text-center"
        >
          <p className="text-[11px] sm:text-xs font-medium text-[#949499] mb-3 sm:mb-4 whitespace-nowrap">
            Trusted by enterprise leaders across 7+ countries
          </p>

          <div className="relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_82%,transparent_100%)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#0F0F0F] via-[#0F0F0F]/80 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#0F0F0F] via-[#0F0F0F]/80 to-transparent"
            />
            <div className="animate-partner-marquee items-center">
              <div className="flex shrink-0 items-center gap-3 sm:gap-6 pr-3 sm:pr-6">
                {PARTNER_LOGOS.map((partner) => (
                  <div
                    key={`primary-${partner.name}`}
                    className="flex h-14 sm:h-20 shrink-0 items-center justify-center overflow-hidden"
                  >
                    <img
                      src={partner.src}
                      alt={partner.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-24 sm:h-32 w-auto max-w-none object-contain opacity-90 hover:opacity-100 transition-opacity"
                    />
                  </div>
                ))}
              </div>
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-3 sm:gap-6 pr-3 sm:pr-6"
              >
                {PARTNER_LOGOS.map((partner) => (
                  <div
                    key={`clone-${partner.name}`}
                    className="flex h-14 sm:h-20 shrink-0 items-center justify-center overflow-hidden"
                  >
                    <img
                      src={partner.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-24 sm:h-32 w-auto max-w-none object-contain opacity-90 hover:opacity-100 transition-opacity"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
