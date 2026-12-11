import { useEffect, useRef, useState } from 'react';
import { FlexIcon } from '../components/FlexIcon';
import { HeroTopStars } from '../components/HeroTopStars';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from '../components/ScrollReveal';
import { ConversionSection } from '../components/ConversionSection';
import {
  RESOURCE_ARTICLES,
  WEBINAR_DETAILS,
  type ResourceArticle,
} from '../data/makkookData';

interface ResourcesPageProps {
  onNavigate: (path: string) => void;
}

type CategoryFilter = 'All' | 'Articles' | 'Partnerships' | 'Media & Events';

export function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [activeArticle, setActiveArticle] = useState<ResourceArticle | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeArticle && !dialog.open) {
      dialog.showModal();
    } else if (!activeArticle && dialog.open) {
      dialog.close();
    }
  }, [activeArticle]);

  const filteredArticles =
    filter === 'All'
      ? RESOURCE_ARTICLES
      : RESOURCE_ARTICLES.filter((article) => article.category === filter);

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-24 pb-12 sm:pt-32 sm:pb-14 lg:pt-40 lg:pb-20">
        <HeroTopStars />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[460px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,90,38,0.18)_0%,rgba(15,15,15,0)_72%)] blur-2xl"
        />
        <div className="relative mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <div className="flex flex-wrap items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2">
                Resources · Insights &amp; Announcements
              </p>
              <h1 className="text-[clamp(1.28rem,3.6vw,3.25rem)] font-semibold leading-[1.12] sm:leading-[1.08] tracking-[-0.03em] text-white mb-2.5 sm:mb-3">
                Perspectives on Decision Intelligence
              </h1>
              <p className="text-[12.5px] sm:text-base text-[#949499]">
                Executive briefs, mathematical manufacturing insights, and strategic alliance
                updates from Makkook.AI.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter resources by category"
              className="flex w-full sm:w-auto flex-nowrap items-center gap-0.5 sm:gap-1 rounded-xl border border-white/[0.08] bg-[#161616] p-1"
            >
              {(['All', 'Articles', 'Partnerships', 'Media & Events'] as CategoryFilter[]).map(
                (category) => {
                  const active = filter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setFilter(category)}
                      className={`min-h-[38px] sm:min-h-[40px] flex-auto sm:flex-initial rounded-lg px-2 sm:px-3.5 py-2 text-center text-[clamp(9.5px,2.7vw,12px)] sm:text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-gradient-to-b from-[#FF6836] to-[#EE4914] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                          : 'text-[#949499] hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                },
              )}
            </div>
          </div>

          {/* Upcoming Executive Webinar Highlight (shown in All & Media & Events) */}
          {(filter === 'All' || filter === 'Media & Events') && (
            <ScrollReveal className="mb-8 sm:mb-12 grid grid-cols-1 items-center gap-5 sm:gap-8 overflow-hidden rounded-2xl border border-[#FF5A26]/40 bg-[#181818] p-4 sm:p-6 lg:grid-cols-12 lg:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="min-w-0 lg:col-span-8">
                <div className="flex items-center gap-1 sm:gap-2 text-[clamp(7.8px,2.2vw,11.5px)] sm:text-xs text-[#FF5A26] font-medium mb-2 whitespace-nowrap">
                  <FlexIcon name="calendar" className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                  <span>Upcoming Live Webinar</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-white">
                    Saturday, December 12 · 8:00 PM
                    <span className="hidden sm:inline"> Cairo (GMT+2)</span>
                  </span>
                </div>
                <h2 className="text-[17px] sm:text-2xl font-semibold tracking-[-0.02em] text-white mb-2">
                  {WEBINAR_DETAILS.title}
                </h2>
                <p className="text-[12.5px] sm:text-sm leading-relaxed text-[#949499]">
                  {WEBINAR_DETAILS.subtitle}
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onNavigate('/events/webinar')}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-5 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_-6px_rgba(255,90,38,0.4)] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  Reserve Webinar Seat
                  <FlexIcon name="arrow-right" className="h-4 w-4" />
                </button>
              </div>
            </ScrollReveal>
          )}

          {/* Articles & Press Grid */}
          <ScrollStagger
            key={filter}
            className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredArticles.map((article) => (
              <ScrollStaggerItem key={article.slug} className="flex">
                <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#181818] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors hover:border-white/[0.15]">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#101010] border-b border-white/[0.06]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6E6E73] mb-2.5">
                      <span className="font-medium text-[#FF5A26]">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="text-lg font-semibold leading-snug tracking-[-0.015em] text-white mb-2.5 sm:mb-3">
                      {article.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#949499] mb-5 sm:mb-6">
                      {article.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-lg border border-white/[0.1] bg-[#131313] px-4 py-2.5 text-sm font-medium text-[#E5E5EA] hover:border-[#FF5A26] hover:text-[#FF5A26] transition-colors"
                  >
                    <span>Read Full Article</span>
                    <FlexIcon name="book-open" className="h-4 w-4" />
                  </button>
                </div>
              </article>
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>
        </div>
      </section>

      <ConversionSection />

      <dialog
        ref={dialogRef}
        onCancel={() => setActiveArticle(null)}
        onClose={() => setActiveArticle(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveArticle(null);
        }}
        aria-labelledby="resource-article-title"
        className="m-auto max-h-[92vh] w-[calc(100vw-24px)] sm:w-[90vw] max-w-none overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131313] p-2 sm:p-3 text-[#949499] backdrop:bg-black/85"
      >
        {activeArticle && (
          <div className="max-h-[calc(92vh-16px)] sm:max-h-[calc(90vh-24px)] overflow-y-auto rounded-xl border border-white/[0.07] bg-[#181818]">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#181818]/95 px-4 py-3.5 sm:px-10 sm:py-5 lg:px-12 backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#949499]">
                <span className="font-medium text-[#FF5A26]">
                  {activeArticle.category}
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>{activeArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article reader"
                className="inline-flex h-10 w-10 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] text-white hover:border-[#FF5A26] transition-colors"
              >
                <FlexIcon name="close" className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 sm:p-10 lg:p-12 space-y-7 sm:space-y-10">
              {/* Top Editorial Split: Headline & Excerpt Left + Visual Right */}
              <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <h2
                    id="resource-article-title"
                    className="text-xl sm:text-3xl lg:text-[2.15rem] font-semibold leading-[1.16] sm:leading-[1.14] tracking-[-0.025em] text-white text-balance mb-3 sm:mb-4"
                  >
                    {activeArticle.title}
                  </h2>
                  <p className="max-w-xl text-sm sm:text-base leading-[1.65] sm:leading-[1.7] text-[#B8B8C2]">
                    {activeArticle.excerpt}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#121212]">
                    <img
                      src={activeArticle.image}
                      alt={activeArticle.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Article Body Band */}
              <div className="grid grid-cols-1 gap-6 sm:gap-8 border-t border-white/[0.08] pt-6 sm:pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-10">
                <div className="lg:col-span-4">
                  <div className="border-t border-white/[0.1] pt-3.5 sm:pt-4">
                    <div className="text-xs font-medium text-[#FF5A26]">
                      Makkook.AI · Editorial Brief
                    </div>
                    <div className="mt-1.5 sm:mt-2 text-sm font-medium text-white">
                      {activeArticle.category}
                    </div>
                    <div className="mt-1 text-xs text-[#949499]">
                      {activeArticle.readTime}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 sm:space-y-5 text-sm sm:text-base leading-[1.7] sm:leading-[1.75] text-[#B8B8C2] lg:col-span-8">
                  {activeArticle.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="border-t border-white/[0.08] pt-5 sm:pt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3.5 sm:gap-4">
                <p className="text-xs sm:text-sm text-[#949499]">
                  Want to inspect how DIOS applies to your own operations?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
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
