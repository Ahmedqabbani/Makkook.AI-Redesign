import { useState, type FormEvent, type ReactNode } from 'react';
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

interface SystemLogoItem {
  id: string;
  subtitle: string;
  renderLogo: () => ReactNode;
}

const INTEGRATED_SYSTEMS: SystemLogoItem[] = [
  {
    id: 'sap',
    subtitle: 'Enterprise ERP',
    renderLogo: () => (
      <svg
        viewBox="0 5.8 24 12.4"
        fill="currentColor"
        className="h-[22px] w-auto text-white"
        role="img"
        aria-label="SAP"
      >
        <path d="M0 6.064v11.872h12.13L24 6.064zm3.264 2.208h.005c.863.001 1.915.245 2.676.633l-.82 1.43c-.835-.404-1.255-.442-1.73-.467-.708-.038-1.064.215-1.069.488-.007.332.669.633 1.305.838.964.306 2.19.715 2.377 1.9L7.77 8.437h2.046l2.064 5.576-.007-5.575h2.37c2.257 0 3.318.764 3.318 2.519 0 1.575-1.09 2.514-2.936 2.514h-.763l-.01 2.094-3.588-.003-.25-.908c-.37.122-.787.189-1.23.189-.456 0-.885-.071-1.263-.2l-.358.919-2 .006.09-.462c-.029.025-.057.05-.087.074-.535.43-1.208.629-2.037.644l-.213.002a5.075 5.075 0 0 1-2.581-.675l.73-1.448c.79.467 1.286.572 1.956.558.347-.007.598-.07.761-.239a.557.557 0 0 0 .156-.369c.007-.376-.53-.553-1.185-.756-.531-.164-1.135-.389-1.606-.735-.559-.41-.825-.924-.812-1.65a1.99 1.99 0 0 1 .566-1.377c.519-.537 1.357-.863 2.363-.863zm10.597 1.67v1.904h.521c.694 0 1.247-.23 1.248-.964 0-.709-.554-.94-1.248-.94zm-5.087.767l-.748 2.362c.223.085.481.133.757.133.268 0 .52-.047.742-.126l-.736-2.37z" />
      </svg>
    ),
  },
  {
    id: 'oracle',
    subtitle: 'Enterprise ERP',
    renderLogo: () => (
      <svg
        viewBox="0 0 231 30"
        fill="currentColor"
        className="h-[14px] w-auto text-white"
        role="img"
        aria-label="Oracle"
      >
        <path
          transform="translate(-0.02 0)"
          d="M99.61,19.52h15.24l-8.05-13L92,30H85.27l18-28.17a4.29,4.29,0,0,1,7-.05L128.32,30h-6.73l-3.17-5.25H103l-3.36-5.23m69.93,5.23V0.28h-5.72V27.16a2.76,2.76,0,0,0,.85,2,2.89,2.89,0,0,0,2.08.87h26l3.39-5.25H169.54M75,20.38A10,10,0,0,0,75,.28H50V30h5.71V5.54H74.65a4.81,4.81,0,0,1,0,9.62H58.54L75.6,30h8.29L72.43,20.38H75M14.88,30H32.15a14.86,14.86,0,0,0,0-29.71H14.88a14.86,14.86,0,1,0,0,29.71m16.88-5.23H15.26a9.62,9.62,0,0,1,0-19.23h16.5a9.62,9.62,0,1,1,0,19.23M140.25,30h17.63l3.34-5.23H140.64a9.62,9.62,0,1,1,0-19.23h16.75l3.38-5.25H140.25a14.86,14.86,0,1,0,0,29.71m69.87-5.23a9.62,9.62,0,0,1-9.26-7h24.42l3.36-5.24H200.86a9.61,9.61,0,0,1,9.26-7h16.76l3.35-5.25h-20.5a14.86,14.86,0,0,0,0,29.71h17.63l3.35-5.23h-20.6"
        />
      </svg>
    ),
  },
  {
    id: 'dynamics',
    subtitle: 'Microsoft ERP',
    renderLogo: () => (
      <div className="inline-flex items-center gap-2 text-white">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-[18px] w-[18px] shrink-0 text-white"
          aria-hidden="true"
        >
          <path d="M15.805 11.322v4.889a2.54 2.54 0 0 1-1.643 2.374l-1.732.652a.507.507 0 0 1-.686-.475v-5.956l-3.392 1.239a1.015 1.015 0 0 0-.664.953v7.986c0 .705.7 1.195 1.363.953l10.161-3.713a2.535 2.535 0 0 0 1.666-2.382V7.696a2.54 2.54 0 0 1-1.666 2.381zm0-.532V9.323a2.54 2.54 0 0 0-1.645-2.375l-1.728-.65a.508.508 0 0 0-.686.475v4.59c0 .701-.695 1.191-1.355.956L3.795 9.963a1.015 1.015 0 0 1-.674-.956V1.015c0-.701.695-1.191 1.356-.955l14.718 5.256A2.54 2.54 0 0 1 20.83 7.21c-.136.861-1.05 2.128-1.79 2.398z" />
        </svg>
        <span className="text-[14px] sm:text-[15px] font-semibold leading-none tracking-[-0.015em] text-white whitespace-nowrap">
          Dynamics 365
        </span>
      </div>
    ),
  },
  {
    id: 'odoo',
    subtitle: 'Modular ERP',
    renderLogo: () => (
      <svg
        viewBox="0 7.8 24 8.4"
        fill="currentColor"
        className="h-[18px] w-auto text-white"
        role="img"
        aria-label="Odoo"
      >
        <path d="M21.1002 15.7957c-1.6015 0-2.8997-1.2983-2.8997-2.8998s1.2983-2.8997 2.8997-2.8997c1.6015 0 2.8998 1.2982 2.8998 2.8997 0 1.5999-1.2979 2.8998-2.8998 2.8998zm0-1.2c.9388.0006 1.7003-.7601 1.7008-1.6989.0004-.9388-.7602-1.7003-1.699-1.7007h-.0018c-.9388.0004-1.6994.7619-1.699 1.7007.0005.9381.761 1.6985 1.699 1.699zm-6.0655 1.2c-1.6014 0-2.8997-1.2983-2.8997-2.8998s1.2983-2.8997 2.8997-2.8997c1.6015 0 2.8998 1.2982 2.8998 2.8997 0 1.5999-1.2999 2.8998-2.8998 2.8998zm0-1.2c.9389.0006 1.7003-.7601 1.7008-1.6989.0005-.9388-.7602-1.7003-1.699-1.7007h-.0018c-.9388.0004-1.6994.7619-1.699 1.7007.0005.9381.761 1.6985 1.699 1.699zM11.865 12.858c0 1.6199-1.2979 2.9378-2.8977 2.9378s-2.8998-1.314-2.8998-2.9358 1.1799-2.8597 2.8998-2.8597c.6359 0 1.2239.134 1.6998.484v-1.68a.6.6 0 0 1 1.2 0v4.0537h-.002zm-2.8977 1.7399c.9388.0005 1.7002-.7602 1.7007-1.699.0005-.9388-.7602-1.7003-1.699-1.7007h-.0017c-.9389.0004-1.6995.7619-1.699 1.7007.0004.9381.7608 1.6985 1.699 1.699zm-6.0675 1.1979C1.2983 15.7957 0 14.4974 0 12.8959s1.2983-2.8997 2.8998-2.8997 2.8997 1.2982 2.8997 2.8997c0 1.5999-1.2999 2.8998-2.8997 2.8998zm0-1.2c.9388.0006 1.7002-.7601 1.7007-1.699.0005-.9387-.7602-1.7002-1.699-1.7006h-.0017c-.9388.0004-1.6995.7619-1.699 1.7007.0004.9381.7608 1.6985 1.699 1.699z" />
      </svg>
    ),
  },
  {
    id: 'wms',
    subtitle: 'Warehouse Ops',
    renderLogo: () => (
      <div className="inline-flex items-center gap-2 text-white">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[18px] w-[18px] shrink-0 text-white"
          aria-hidden="true"
        >
          <path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" />
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8zM6 13h12M6 17h12" />
        </svg>
        <span className="text-[14px] font-semibold leading-none tracking-[0.02em] text-white">
          WMS
        </span>
      </div>
    ),
  },
  {
    id: 'scada',
    subtitle: 'Plant OT',
    renderLogo: () => (
      <div className="inline-flex items-center gap-2 text-white">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[18px] w-[18px] shrink-0 text-white"
          aria-hidden="true"
        >
          <path d="M12 16h.01M16 16h.01M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2zm5-3h.01" />
        </svg>
        <span className="text-[14px] font-semibold leading-none tracking-[0.02em] text-white">
          SCADA
        </span>
      </div>
    ),
  },
];

const PROOF_METRICS = [
  {
    title: 'Weeks',
    detail: 'Audit to live cutover',
  },
  {
    title: 'Planner-Led',
    detail: 'Zero data science hiring',
  },
  {
    title: 'On-Premise',
    detail: 'OT & air-gapped ready',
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
        signal:
          typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal
            ? AbortSignal.timeout(8000)
            : undefined,
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          suite: defaultSuite,
          hosting,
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

        {/* Bottom Integration Matrix & Deployment Proof */}
        <ScrollReveal
          delay={0.12}
          className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12"
        >
          {/* Left Column: ERP & MES Official Logo Grid */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-medium text-[#FF5A26]">
                Zero Core Rip-and-Replace
              </span>
              <span className="text-xs text-[#6E6E73]">
                Non-disruptive layer
              </span>
            </div>
            <h3 className="mt-1.5 mb-5 text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] text-white">
              Works Above Existing ERP &amp; MES
            </h3>

            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.07]">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-px">
                {INTEGRATED_SYSTEMS.map((sys) => (
                  <div
                    key={sys.id}
                    className="flex min-h-[110px] sm:min-h-[116px] flex-col items-center justify-center bg-[#121212] px-4 py-6 text-center sm:px-5"
                  >
                    <div className="flex min-h-[24px] items-center justify-center">
                      {sys.renderLogo()}
                    </div>
                    <span className="mt-2.5 text-[10.5px] sm:text-[11px] leading-none text-[#6E6E73]">
                      {sys.subtitle}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Deployment & Proof */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-medium text-[#FF5A26]">
                Deployment &amp; Proof
              </span>
              <span className="text-xs text-[#6E6E73]">
                Production ready
              </span>
            </div>
            <h3 className="mt-1.5 mb-5 text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] text-white">
              Rapid Cutover. Validated Yield.
            </h3>

            <div className="flex flex-1 flex-col justify-center">
              <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-7 sm:flex-row sm:items-center sm:gap-7">
                <div className="shrink-0 sm:border-r sm:border-white/[0.08] sm:pr-7">
                  <div className="text-[38px] sm:text-[42px] font-semibold leading-none tracking-[-0.03em] text-[#FF5A26] tabular-nums">
                    $7.7M
                  </div>
                  <div className="mt-2 text-xs font-medium text-[#C8C8CC] whitespace-nowrap">
                    4-Month Retail Impact
                  </div>
                </div>
                <p className="text-sm leading-[1.6] text-[#949499]">
                  Proven hypermarket inventory and margin lift using pre-modeled
                  industry engines—deployed fast for your existing planning team.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {PROOF_METRICS.map((metric, idx) => (
                  <div
                    key={metric.title}
                    className={
                      idx === 0
                        ? 'pb-4 sm:pb-0 sm:pr-6'
                        : idx === 1
                          ? 'py-4 sm:py-0 sm:px-6'
                          : 'pt-4 sm:pt-0 sm:pl-6'
                    }
                  >
                    <div className="text-sm font-semibold text-white">
                      {metric.title}
                    </div>
                    <div className="mt-1 text-xs text-[#6E6E73]">
                      {metric.detail}
                    </div>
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
