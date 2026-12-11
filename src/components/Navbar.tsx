import { useEffect, useState } from 'react';
import { prefetchRoute } from '../App';
import { FlexIcon } from './FlexIcon';
import type { AppRoute } from '../utils/navigationAndForms';

interface NavbarProps {
  currentPage: AppRoute['page'];
  onNavigate: (path: string) => void;
}

const NAV_ITEMS: { label: string; path: string; pageKey: AppRoute['page'] }[] = [
  { label: 'DIOS', path: '/dios', pageKey: 'dios' },
  { label: 'Suites', path: '/suites', pageKey: 'suites' },
  { label: 'Cases', path: '/cases', pageKey: 'cases' },
  { label: 'Resources', path: '/resources', pageKey: 'resources' },
  { label: 'About', path: '/about-us', pageKey: 'about' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobileOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  function handleLinkClick(e: React.MouseEvent, path: string) {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 sm:top-4 z-50 px-4 sm:px-6">
      <div className="pointer-events-auto mx-auto flex h-14 max-w-[max(1080px,75vw)] items-center justify-between gap-4 md:gap-8 rounded-2xl border border-white/[0.1] bg-[#141414]/68 px-2 pl-3.5 sm:px-2.5 sm:pl-5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_40px_-12px_rgba(0,0,0,0.55)]">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A26]"
        >
          <img
            src="/assets/makkook/logo.png"
            alt="Makkook.AI emblem"
            width={26}
            height={26}
            fetchPriority="high"
            decoding="async"
            className="h-6 w-6 sm:h-6.5 sm:w-6.5 object-contain"
          />
          <span className="text-[14px] sm:text-[14.5px] font-semibold tracking-[-0.02em] text-white">
            MAKKOOK.AI
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.pageKey;
            return (
              <a
                key={item.path}
                href={item.path}
                onMouseEnter={() => prefetchRoute(item.path)}
                onFocus={() => prefetchRoute(item.path)}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`text-[13.5px] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 decoration-[#FF5A26] rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A26] ${
                  active
                    ? 'font-medium text-white underline'
                    : 'font-normal text-[#A1A1AA] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary CRO Action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#conversion-band"
            onClick={(e) => handleLinkClick(e, '#conversion-band')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-5 py-2 text-[13px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_18px_-6px_rgba(255,90,38,0.45)] hover:brightness-110 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book Discovery Call
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.1] bg-[#181818] text-white hover:border-[#FF5A26] transition-colors md:hidden focus-visible:outline-2 focus-visible:outline-[#FF5A26]"
          >
            {mobileOpen ? (
              <FlexIcon name="close" className="h-5 w-5" />
            ) : (
              <FlexIcon name="menu" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto mx-auto mt-2.5 max-w-[max(1080px,75vw)] rounded-2xl border border-white/[0.1] bg-[#141414]/95 p-3.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_50px_-12px_rgba(0,0,0,0.85)] md:hidden"
        >
          <div className="flex flex-col gap-1">
            {[
              { label: 'Home', path: '/', pageKey: 'home' as AppRoute['page'] },
              { label: 'DIOS Platform', path: '/dios', pageKey: 'dios' as AppRoute['page'] },
              { label: 'Industry Suites', path: '/suites', pageKey: 'suites' as AppRoute['page'] },
              { label: 'Case Studies', path: '/cases', pageKey: 'cases' as AppRoute['page'] },
              { label: 'Resources', path: '/resources', pageKey: 'resources' as AppRoute['page'] },
              { label: 'Webinars', path: '/events/webinar', pageKey: 'webinar' as AppRoute['page'] },
              { label: 'About Us', path: '/about-us', pageKey: 'about' as AppRoute['page'] },
            ].map((item) => {
              const active = currentPage === item.pageKey;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-white/[0.06] text-[#FF5A26]'
                      : 'text-[#E5E5EA] hover:bg-white/[0.04] hover:text-[#FF5A26]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#conversion-band"
              onClick={(e) => handleLinkClick(e, '#conversion-band')}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-4 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
            >
              Book Discovery Call
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
