import { useState, type FormEvent } from 'react';
import { FlexIcon, type FlexIconName } from './FlexIcon';
import { ScrollReveal } from './ScrollReveal';
import { INDUSTRY_SUITES, type SuiteId } from '../data/makkookData';
import {
  validateAssessmentForm,
  type AssessmentFormErrors,
} from '../utils/navigationAndForms';

interface ConversionSectionProps {
  defaultSuite?: SuiteId;
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  ctaLabel?: string;
  showGlow?: boolean;
}

const VALUE_PILLARS = [
  {
    index: '01',
    title: 'Works Above Existing ERP & MES',
    detail:
      'Connects to SAP, Oracle, Dynamics, Odoo, WMS, or SCADA with zero core system disruption.',
  },
  {
    index: '02',
    title: 'Live in Weeks for Your Team',
    detail:
      'Pre-modeled industry engines mean your planners run the system—no data science hiring required.',
  },
  {
    index: '03',
    title: 'Validated Financial Yield',
    detail:
      '$7.7M 4-month impact in Hypermarket Retail · On-premise OT compliant for heavy manufacturing.',
  },
];

type HostingOption = 'talk-first' | 'on-premise' | 'cloud';

const HOSTING_OPTIONS: {
  id: HostingOption;
  label: string;
  icon: FlexIconName;
}[] = [
  {
    id: 'talk-first',
    label: 'Need to Talk First',
    icon: 'calendar',
  },
  {
    id: 'on-premise',
    label: 'On-Premise',
    icon: 'building',
  },
  {
    id: 'cloud',
    label: 'Cloud',
    icon: 'globe',
  },
];

const SUITE_PLACEHOLDERS: Record<SuiteId, string> = {
  manufacturing:
    'e.g. Furnace changeover losses, shared line sequencing, or unplanned downtime replanning',
  'supply-chain':
    'e.g. Excess safety stock, supplier MOQ trade-offs, or cold-chain perishability waste',
  logistics:
    'e.g. Multi-stop fleet routing, critical-path shipment delays, or depot dock congestion',
  retail:
    'e.g. Daily store SKU replenishment, shrink leakage, or hourly shift alignment',
};

export function ConversionSection({
  defaultSuite = 'manufacturing',
  eyebrow = 'Executive Discovery · Zero Rip-and-Replace',
  headline = 'Command Your Operational Chaos Now',
  subheadline = 'Book a 30-minute operations assessment with Makkook’s engineering leads to see how DIOS integrates above your existing ERP, MES, or WMS.',
  ctaLabel = 'Request Operations Assessment',
  showGlow = true,
}: ConversionSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [hosting, setHosting] = useState<HostingOption>('talk-first');
  const [bottleneck, setBottleneck] = useState('');
  const [errors, setErrors] = useState<AssessmentFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    fullName: string;
    email: string;
    company: string;
    hostingLabel: string;
    suiteLabel: string;
    bottleneck: string;
    referenceId?: string;
  } | null>(null);

  const suiteLabel =
    INDUSTRY_SUITES.find((s) => s.id === defaultSuite)?.name ?? 'Manufacturing Suite';
  const hostingLabel =
    HOSTING_OPTIONS.find((h) => h.id === hosting)?.label ?? 'Need to Talk First';
  const bottleneckPlaceholder =
    SUITE_PLACEHOLDERS[defaultSuite] ??
    'e.g. Multi-site scheduling, dispatch prioritization, or constraint optimization';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;

    const res = validateAssessmentForm({
      fullName,
      email,
      company,
      suite: defaultSuite,
      bottleneck,
    });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    let referenceId: string | undefined;
    try {
      const apiRes = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          suite: defaultSuite,
          bottleneck: bottleneck.trim(),
          sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/',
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

    setSubmitted({
      fullName: fullName.trim(),
      email: email.trim(),
      company: company.trim(),
      hostingLabel,
      suiteLabel,
      bottleneck: bottleneck.trim(),
      referenceId,
    });
  }

  const submittedMailtoHref = submitted
    ? `mailto:hello@makkook.ai?subject=${encodeURIComponent(
        `Operations Assessment — ${submitted.company} (${submitted.hostingLabel})`,
      )}&body=${encodeURIComponent(
        `Name: ${submitted.fullName}\nWork Email: ${submitted.email}\nCompany: ${submitted.company}\nDomain: ${submitted.suiteLabel}\nHosting Option: ${submitted.hostingLabel}\nOperational Bottleneck: ${submitted.bottleneck || 'To be scoped on call'}`,
      )}`
    : '';

  return (
    <section
      id="conversion-band"
      className="relative scroll-mt-20 overflow-hidden border-b border-white/[0.06] py-12 sm:py-16 lg:py-24"
    >
      {showGlow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,90,38,0.16)_0%,rgba(210,68,22,0.06)_45%,rgba(15,15,15,0)_72%)] blur-2xl"
        />
      )}
      <div className="relative mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
        {/* Centered Executive Discovery Header */}
        <ScrollReveal className="mx-auto max-w-3xl text-center mb-8 sm:mb-10 lg:mb-12">
          <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
            {eyebrow}
          </p>
          <h2 className="text-[clamp(1.18rem,3.4vw,2.85rem)] font-semibold leading-[1.14] sm:leading-[1.08] tracking-[-0.03em] text-white mb-3 sm:mb-4">
            {headline}
          </h2>
          <p className="mx-auto max-w-2xl text-[12px] sm:text-base leading-[1.55] sm:leading-[1.65] text-[#949499]">
            {subheadline}
          </p>

          <div className="mt-5 flex flex-col items-center justify-center gap-y-1.5 text-xs text-[#949499] sm:flex-row sm:gap-x-3">
            <a
              href="mailto:hello@makkook.ai"
              className="font-medium text-white hover:text-[#FF5A26] transition-colors"
            >
              hello@makkook.ai
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-white/25">
              ·
            </span>
            <span>Response within 1 business day</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/25">
              ·
            </span>
            <a
              href="https://cal.com/makkook.ai/ai-consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#FF5A26] hover:underline"
            >
              <span>Schedule directly on Cal.com</span>
              <FlexIcon name="external-link" className="h-3 w-3" />
            </a>
          </div>
        </ScrollReveal>

        {/* Centerpiece Assessment Intake Console */}
        <ScrollReveal
          delay={0.07}
          className="w-full rounded-2xl border border-white/[0.09] bg-[#141416] p-5 sm:p-8 lg:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_28px_64px_-24px_rgba(0,0,0,0.85)]"
        >
          {submitted ? (
            <div
              role="status"
              className="mx-auto flex max-w-lg flex-col items-center justify-center py-6 sm:py-8 text-center"
            >
              <div className="inline-flex items-center justify-center gap-2.5 text-lg font-semibold text-white mb-2">
                <FlexIcon name="check-circle" className="h-5 w-5 text-[#FF5A26]" />
                <span>Operations Assessment Requested</span>
              </div>
              <p className="text-sm leading-relaxed text-[#949499] mb-6">
                Thank you, <strong className="text-white">{submitted.fullName}</strong>.
                Our senior optimization team is preparing a tailored{' '}
                <strong className="text-white">{submitted.hostingLabel}</strong>{' '}
                deployment briefing for{' '}
                <strong className="text-white">{submitted.company}</strong>.
                {submitted.referenceId && (
                  <span className="mt-2 block text-xs text-[#C8C8CC] tabular-nums">
                    Reference ID: {submitted.referenceId}
                  </span>
                )}
              </p>
              <div className="flex w-full sm:w-auto flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
                <a
                  href="https://cal.com/makkook.ai/ai-consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                >
                  <FlexIcon name="calendar" className="h-4 w-4" />
                  Choose Immediate Time Slot
                  <FlexIcon name="external-link" className="h-3.5 w-3.5" />
                </a>
                <a
                  href={submittedMailtoHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2.5 text-sm font-medium text-[#E5E5EA] hover:border-[#FF5A26] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <FlexIcon name="mail" className="h-4 w-4 text-[#FF5A26]" />
                  Send via Email
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setFullName('');
                    setEmail('');
                    setCompany('');
                    setBottleneck('');
                  }}
                  className="min-h-[44px] rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2.5 text-sm font-medium text-[#C8C8CC] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Send Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Console Header */}
              <div className="flex flex-wrap items-baseline justify-between gap-1.5 sm:gap-2 border-b border-white/[0.07] pb-4">
                <h3 className="text-[clamp(12.5px,3.6vw,18px)] font-semibold tracking-[-0.015em] text-white whitespace-nowrap">
                  Scope Your 30-Minute Operations Assessment
                </h3>
                <span className="text-[11px] sm:text-xs text-[#949499] whitespace-nowrap">
                  Cloud, hybrid, or on-premise OT
                </span>
              </div>

              {/* Hosting Options Segmented Selector */}
              <div>
                <span
                  id="cro-hosting-label"
                  className="block text-xs font-medium text-[#E5E5EA] mb-2.5"
                >
                  Hosting Options
                </span>
                <div
                  role="radiogroup"
                  aria-labelledby="cro-hosting-label"
                  className="grid grid-cols-[1.28fr_1fr_0.78fr] sm:grid-cols-3 gap-1 sm:gap-1.5 rounded-xl border border-white/[0.08] bg-[#0B0B0D] p-1"
                >
                  {HOSTING_OPTIONS.map((option) => {
                    const isSelected = hosting === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setHosting(option.id)}
                        className={`inline-flex min-h-[44px] sm:min-h-[42px] items-center justify-center gap-1 sm:gap-2 rounded-lg px-1.5 sm:px-3 py-2 text-[clamp(9.5px,2.55vw,12px)] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26] ${
                          isSelected
                            ? 'bg-[#221A17] text-white shadow-[inset_0_1px_0_rgba(255,90,38,0.35)] border border-[#FF5A26]/45'
                            : 'border border-transparent text-[#949499] hover:text-white'
                        }`}
                      >
                        <FlexIcon
                          name={option.icon}
                          className={`h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 ${
                            isSelected ? 'text-[#FF5A26]' : 'text-[#787880]'
                          }`}
                        />
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contact Row: Full Name, Work Email, Company */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="cro-full-name"
                    className="block text-xs font-medium text-[#E5E5EA] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="cro-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="e.g. Tarek El-Masry"
                    className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#787880] hover:border-white/[0.18] focus:border-[#FF5A26] focus:bg-[#0F0F12] focus:outline-none transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#FF7B47]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cro-work-email"
                    className="block text-xs font-medium text-[#E5E5EA] mb-2"
                  >
                    Work Email *
                  </label>
                  <input
                    id="cro-work-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="name@company.com"
                    className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#787880] hover:border-white/[0.18] focus:border-[#FF5A26] focus:bg-[#0F0F12] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#FF7B47]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cro-company"
                    className="block text-xs font-medium text-[#E5E5EA] mb-2"
                  >
                    Company Name *
                  </label>
                  <input
                    id="cro-company"
                    type="text"
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      if (errors.company) {
                        setErrors((prev) => ({ ...prev, company: undefined }));
                      }
                    }}
                    placeholder="Your company"
                    className="min-h-[44px] w-full rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#787880] hover:border-white/[0.18] focus:border-[#FF5A26] focus:bg-[#0F0F12] focus:outline-none transition-colors"
                  />
                  {errors.company && (
                    <p className="mt-1.5 text-xs text-[#FF7B47]">{errors.company}</p>
                  )}
                </div>
              </div>

              {/* Bottleneck Context */}
              <div>
                <label
                  htmlFor="cro-bottleneck"
                  className="block text-xs font-medium text-[#E5E5EA] mb-2"
                >
                  Biggest Operational Decision Bottleneck (Optional)
                </label>
                <textarea
                  id="cro-bottleneck"
                  rows={3}
                  value={bottleneck}
                  onChange={(e) => setBottleneck(e.target.value)}
                  placeholder={bottleneckPlaceholder}
                  className="w-full resize-none rounded-lg border border-white/[0.1] bg-[#0B0B0D] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-[#787880] hover:border-white/[0.18] focus:border-[#FF5A26] focus:bg-[#0F0F12] focus:outline-none transition-colors"
                />
              </div>

              {/* Submit & Direct Booking Bar */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 sm:gap-4 border-t border-white/[0.07] pt-5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#FF6836] to-[#EE4914] px-6 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_-6px_rgba(255,90,38,0.4)] hover:brightness-110 disabled:opacity-60 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{isSubmitting ? 'Submitting…' : ctaLabel}</span>
                  <FlexIcon name="arrow-right" className="h-4 w-4" />
                </button>

                <a
                  href="https://cal.com/makkook.ai/ai-consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] sm:min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-[#181818] px-4 py-2 text-xs sm:text-sm font-medium text-[#E5E5EA] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-[#FF5A26] hover:text-[#FF5A26] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26]"
                >
                  <FlexIcon name="calendar" className="h-3.5 w-3.5 text-[#FF5A26]" />
                  <span>Skip form &amp; book on Cal.com</span>
                  <FlexIcon name="external-link" className="h-3 w-3" />
                </a>
              </div>
            </form>
          )}
        </ScrollReveal>

        {/* 3-Column Bottom Executive Assurance Strip */}
        <ScrollReveal
          delay={0.12}
          className="mt-5 sm:mt-6 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
        >
          <div className="grid grid-cols-1 divide-y divide-white/[0.07] md:grid-cols-3 md:divide-y-0 md:divide-x">
            {VALUE_PILLARS.map((pillar) => (
              <div key={pillar.index} className="p-5 sm:p-6">
                <div className="text-xs font-semibold text-[#FF5A26] tabular-nums mb-2">
                  {pillar.index}
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#949499]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
