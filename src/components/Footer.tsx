import type { MouseEvent } from 'react';
import { FlexIcon } from './FlexIcon';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const PLATFORM_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'DIOS Platform', path: '/dios' },
  { label: 'Case Studies', path: '/cases' },
  { label: 'Executive FAQ', path: '#faq' },
];

const SUITE_LINKS = [
  { label: 'Compare All Suites', path: '/suites' },
  { label: 'Manufacturing', path: '/suites/manufacturing' },
  { label: 'Supply Chain', path: '/suites/supply-chain' },
  { label: 'Logistics', path: '/suites/logistics' },
  { label: 'Retail', path: '/suites/retail' },
];

const COMPANY_LINKS = [
  { label: 'About Us', path: '/about-us' },
  { label: 'Resources', path: '/resources' },
  { label: 'Webinars', path: '/events/webinar' },
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/makkook-ai/' },
  { label: 'Facebook', href: 'https://www.facebook.com/MakkookAI' },
  { label: 'WhatsApp', href: 'https://wa.me/+201119200966' },
];

export function Footer({ onNavigate }: FooterProps) {
  function handleNav(e: MouseEvent, path: string) {
    e.preventDefault();
    onNavigate(path);
  }

  return (
    <footer className="relative z-10 bg-[#0F0F0F] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
        <ScrollReveal
          distance={14}
          className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
        >
          {/* Main 12-Column Footer Architecture */}
          <div className="grid grid-cols-1 divide-y divide-white/[0.07] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left 4 Cols: Brand Identity & Direct Channels */}
            <div className="flex flex-col justify-between p-5 sm:p-9 lg:col-span-4">
              <div>
                <a
                  href="/"
                  onClick={(e) => handleNav(e, '/')}
                  className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A26] mb-4"
                >
                  <img
                    src="/assets/makkook/logo.png"
                    alt="Makkook.AI"
                    width={28}
                    height={28}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-7 w-7 object-contain"
                  />
                  <span className="text-[15px] font-semibold tracking-[-0.02em] text-white">
                    MAKKOOK.AI
                  </span>
                </a>
                <p className="max-w-sm text-sm leading-[1.65] text-[#949499]">
                  Turning hyper-complex industrial operations into provably optimal
                  decisions executed in real time.
                </p>
              </div>

              <div className="mt-8 border-t border-white/[0.07] pt-5 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="mailto:hello@makkook.ai"
                  className="text-xs font-medium text-white hover:text-[#FF5A26] transition-colors"
                >
                  hello@makkook.ai
                </a>

                <div className="flex items-center gap-4 text-xs font-medium text-[#949499]">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white transition-colors"
                    >
                      <span>{item.label}</span>
                      <FlexIcon name="arrow-up-right" className="h-3 w-3 text-[#6E6E73]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Middle 5 Cols: 3 Semantic Columns (Platform · Suites · Company) */}
            <div className="grid grid-cols-2 gap-6 p-5 sm:grid-cols-3 sm:p-9 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-white mb-3 sm:mb-4">Platform</p>
                <ul className="space-y-1.5 sm:space-y-2.5 text-[13px] sm:text-sm text-[#949499]">
                  {PLATFORM_LINKS.map((item) => (
                    <li key={item.path}>
                      <a
                        href={item.path}
                        onClick={(e) => handleNav(e, item.path)}
                        className="inline-flex min-h-[36px] sm:min-h-0 items-center py-0.5 hover:text-white transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-medium text-white mb-3 sm:mb-4">Suites</p>
                <ul className="space-y-1.5 sm:space-y-2.5 text-[13px] sm:text-sm text-[#949499]">
                  {SUITE_LINKS.map((item) => (
                    <li key={item.path}>
                      <a
                        href={item.path}
                        onClick={(e) => handleNav(e, item.path)}
                        className="inline-flex min-h-[36px] sm:min-h-0 items-center py-0.5 hover:text-white transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs font-medium text-white mb-3 sm:mb-4">Company</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-1.5 sm:block sm:space-y-2.5 text-[13px] sm:text-sm text-[#949499]">
                  {COMPANY_LINKS.map((item) => (
                    <li key={item.path}>
                      <a
                        href={item.path}
                        onClick={(e) => handleNav(e, item.path)}
                        className="inline-flex min-h-[36px] sm:min-h-0 items-center py-0.5 hover:text-white transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 3 Cols: Regional Offices & Discovery CTA */}
            <div className="flex flex-col justify-between bg-[#111113]/60 p-5 sm:p-9 lg:col-span-3">
              <div>
                <p className="text-xs font-medium text-white mb-4">Regional Offices</p>
                <div className="divide-y divide-white/[0.06] text-xs">
                  <div className="pb-3.5">
                    <div className="font-medium text-[#E5E5EA]">Cairo HQ</div>
                    <p className="mt-1 leading-relaxed text-[#949499]">
                      11728, Zahraa Al Maadi, Cairo, Egypt
                    </p>
                  </div>
                  <div className="pt-3.5">
                    <div className="font-medium text-[#E5E5EA]">Manama Office</div>
                    <p className="mt-1 leading-relaxed text-[#949499]">
                      1030, 3801 Road, Alqudaybiyah, Manama, Bahrain
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <a
                  href="#conversion-band"
                  onClick={(e) => handleNav(e, '#conversion-band')}
                  className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2 text-xs font-medium text-[#E5E5EA] hover:border-[#FF5A26] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
                >
                  <span>Schedule Assessment</span>
                  <FlexIcon name="arrow-right" className="h-3.5 w-3.5 text-[#FF5A26]" />
                </a>
              </div>
            </div>
          </div>

          {/* Quiet Legal & Back-to-Top Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] bg-[#111112]/80 px-5 py-4 sm:px-9 text-[10.5px] sm:text-xs text-[#6E6E73]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>© 2026 Makkook.AI. All rights reserved.</span>
              <span aria-hidden="true">·</span>
              <span>Decision Intelligence Operating System</span>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#949499] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
            >
              <span>Back to top</span>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
