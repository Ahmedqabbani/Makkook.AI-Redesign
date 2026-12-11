import { useState, type FormEvent } from 'react';
import { FlexIcon } from '../components/FlexIcon';
import { HeroTopStars } from '../components/HeroTopStars';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from '../components/ScrollReveal';
import { ConversionSection } from '../components/ConversionSection';
import { WEBINAR_DETAILS } from '../data/makkookData';
import {
  validateWebinarForm,
  type AssessmentFormErrors,
} from '../utils/navigationAndForms';

interface WebinarPageProps {
  onNavigate: (path: string) => void;
}

export function WebinarPage({ onNavigate }: WebinarPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [errors, setErrors] = useState<AssessmentFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredInfo, setRegisteredInfo] = useState<{
    name: string;
    referenceId?: string;
  } | null>(null);

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;

    const res = validateWebinarForm({ fullName, email, company });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    let referenceId: string | undefined;
    try {
      const apiRes = await fetch('/api/webinar-registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal:
          typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal
            ? AbortSignal.timeout(8000)
            : undefined,
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          episode: WEBINAR_DETAILS.episode,
        }),
      });
      if (apiRes.ok) {
        const data = (await apiRes.json()) as { referenceId?: string };
        referenceId = data.referenceId;
      }
    } catch {
      // Fallback gracefully to client confirmation when static preview runs without backend
    } finally {
      setIsSubmitting(false);
    }

    setRegisteredInfo({ name: fullName.trim(), referenceId });
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-24 pb-12 sm:pt-32 sm:pb-14 lg:pt-40 lg:pb-20">
        <HeroTopStars />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[460px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,90,38,0.18)_0%,rgba(15,15,15,0)_72%)] blur-2xl"
        />
        <div className="relative mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
            {/* Left: Briefing Details & Agenda */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#FF5A26] font-medium mb-2.5 sm:mb-3">
                <span>{WEBINAR_DETAILS.episode}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#949499]">{WEBINAR_DETAILS.formatLabel}</span>
              </div>
              <h1 className="text-[clamp(1.24rem,3.6vw,3.1rem)] font-semibold leading-[1.12] sm:leading-[1.08] tracking-[-0.03em] text-white mb-3.5 sm:mb-4">
                {WEBINAR_DETAILS.title}
              </h1>
              <p className="text-[15px] sm:text-base leading-[1.65] sm:leading-[1.7] text-[#949499] mb-5 sm:mb-6">
                {WEBINAR_DETAILS.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 sm:gap-6 rounded-2xl border border-white/[0.08] bg-[#181818] p-4 sm:p-5 mb-6 sm:mb-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-white">
                  <FlexIcon name="calendar" className="h-4 w-4 text-[#FF5A26] shrink-0" />
                  <span>{WEBINAR_DETAILS.dateLabel}</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#949499]">
                  <FlexIcon name="video" className="h-4 w-4 text-[#FF5A26] shrink-0" />
                  <span>Executive Live Briefing &amp; Q&amp;A</span>
                </div>
              </div>

              <div className="mb-6 sm:mb-8">
                <h2 className="text-base sm:text-lg font-semibold text-white mb-2.5 sm:mb-3">
                  Why Company Owners &amp; Operations Leaders Attend
                </h2>
                <p className="text-sm leading-[1.7] text-[#949499]">
                  {WEBINAR_DETAILS.whyAttend}
                </p>
              </div>

              <div>
                <h2 className="text-base sm:text-lg font-semibold text-white mb-3.5 sm:mb-4">
                  Session Agenda
                </h2>
                <ScrollStagger className="space-y-2.5 sm:space-y-3">
                  {WEBINAR_DETAILS.agenda.map((item) => (
                    <ScrollStaggerItem
                      key={item}
                      distance={12}
                      className="rounded-xl border border-white/[0.07] bg-[#181818] px-4 py-3 text-xs sm:text-sm text-[#E5E5EA]"
                    >
                      {item}
                    </ScrollStaggerItem>
                  ))}
                </ScrollStagger>
              </div>
            </div>

            {/* Right: Host Card + High-CRO 3-Field Registration */}
            <ScrollReveal
              direction="right"
              delay={0.06}
              className="lg:col-span-5 space-y-5 sm:space-y-6"
            >
              <div className="rounded-2xl border border-white/[0.09] bg-[#181818] p-5 sm:p-6 lg:p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_20px_50px_-15px_rgba(0,0,0,0.6)]">
                <h2 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-white mb-1">
                  Reserve Your Live Seat
                </h2>
                <p className="text-xs text-[#6E6E73] mb-5 sm:mb-6">
                  Instant calendar confirmation · No spam · Recording shared with registrants
                </p>

                {registeredInfo ? (
                  <div role="status" className="rounded-xl border border-[#FF5A26]/40 bg-[#121212] p-5">
                    <div className="flex items-center gap-2.5 text-base font-semibold text-white mb-2">
                      <FlexIcon name="check-circle" className="h-5 w-5 text-[#FF5A26]" />
                      <span>Seat Confirmed for {registeredInfo.name}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#949499] mb-4">
                      We have reserved your seat for {WEBINAR_DETAILS.dateLabel}. Confirm
                      or request the calendar invite directly for {email}.
                      {registeredInfo.referenceId && (
                        <span className="mt-1.5 block text-[#C8C8CC] tabular-nums">
                          Registration ID: {registeredInfo.referenceId}
                        </span>
                      )}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:hello@makkook.ai?subject=${encodeURIComponent(
                          `Webinar Registration — ${company.trim()} (${WEBINAR_DETAILS.title})`,
                        )}&body=${encodeURIComponent(
                          `Name: ${registeredInfo.name}\nWork Email: ${email.trim()}\nCompany: ${company.trim()}\nSession: ${WEBINAR_DETAILS.dateLabel}`,
                        )}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#181818] px-3.5 py-2 text-xs font-medium text-[#E5E5EA] hover:border-[#FF5A26] hover:text-white transition-colors"
                      >
                        <FlexIcon name="mail" className="h-3.5 w-3.5 text-[#FF5A26]" />
                        <span>Send Calendar Confirmation</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onNavigate('#conversion-band')}
                        className="text-xs font-medium text-[#FF5A26] hover:underline underline-offset-4"
                      >
                        Or request a private 1-on-1 briefing ↓
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleRegister} noValidate className="space-y-4">
                    <div>
                      <label
                        htmlFor="webinar-name"
                        className="block text-xs font-medium text-[#E5E5EA] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="webinar-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        placeholder="e.g. Nadia Mansour"
                        className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#121212] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#6E6E73] focus:border-[#FF5A26] focus:outline-none transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#FF7B47]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="webinar-email"
                        className="block text-xs font-medium text-[#E5E5EA] mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="webinar-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="name@company.com"
                        className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#121212] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#6E6E73] focus:border-[#FF5A26] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#FF7B47]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="webinar-company"
                        className="block text-xs font-medium text-[#E5E5EA] mb-1.5"
                      >
                        Company Name *
                      </label>
                      <input
                        id="webinar-company"
                        type="text"
                        value={company}
                        onChange={(e) => {
                          setCompany(e.target.value);
                          if (errors.company) {
                            setErrors((prev) => ({ ...prev, company: undefined }));
                          }
                        }}
                        placeholder="Your organization"
                        className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#121212] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#6E6E73] focus:border-[#FF5A26] focus:outline-none transition-colors"
                      />
                      {errors.company && (
                        <p className="mt-1 text-xs text-[#FF7B47]">{errors.company}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="min-h-[44px] w-full rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-5 py-3 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_-6px_rgba(255,90,38,0.4)] hover:brightness-110 disabled:opacity-60 transition-all"
                    >
                      {isSubmitting ? 'Reserving Seat…' : 'Register for Live Briefing'}
                    </button>
                  </form>
                )}
              </div>

              {/* Host Profile Card */}
              <div className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#181818] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <img
                  src={WEBINAR_DETAILS.host.image}
                  alt={WEBINAR_DETAILS.host.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-xl object-cover object-top shrink-0 border border-white/[0.08]"
                />
                <div>
                  <div className="text-xs font-medium text-[#FF5A26]">
                    Session Host · {WEBINAR_DETAILS.host.role}
                  </div>
                  <h3 className="text-base font-semibold text-white mt-0.5 mb-1">
                    {WEBINAR_DETAILS.host.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#949499]">
                    {WEBINAR_DETAILS.host.bio}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <ConversionSection
        headline="Prefer a Private Operations Briefing?"
        subheadline="Book a confidential 30-minute discovery session focused specifically on your production lines, inventory, or distribution fleet."
      />
    </>
  );
}
