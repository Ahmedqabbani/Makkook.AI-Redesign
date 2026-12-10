import type { SuiteId } from '../data/makkookData';

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'dios' }
  | { page: 'suites'; suiteSlug?: SuiteId }
  | { page: 'cases'; caseSlug?: string }
  | { page: 'resources' }
  | { page: 'webinar' };

const VALID_SUITES: SuiteId[] = ['manufacturing', 'supply-chain', 'logistics', 'retail'];

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') return { page: 'home' };
  if (clean === '/about-us') return { page: 'about' };
  if (clean === '/dios') return { page: 'dios' };
  if (clean === '/suites') return { page: 'suites' };
  if (clean.startsWith('/suites/')) {
    const slug = clean.slice('/suites/'.length) as SuiteId;
    if (VALID_SUITES.includes(slug)) {
      return { page: 'suites', suiteSlug: slug };
    }
    return { page: 'suites' };
  }
  if (clean === '/cases') return { page: 'cases' };
  if (clean.startsWith('/cases/')) {
    const caseSlug = clean.slice('/cases/'.length);
    return { page: 'cases', caseSlug: caseSlug || undefined };
  }
  if (clean === '/resources') return { page: 'resources' };
  if (clean === '/events/webinar') return { page: 'webinar' };

  return { page: 'home' };
}

export interface AssessmentFormValues {
  fullName: string;
  email: string;
  company: string;
  suite: SuiteId | 'other';
  bottleneck: string;
}

export interface AssessmentFormErrors {
  fullName?: string;
  email?: string;
  company?: string;
}

export function validateAssessmentForm(values: AssessmentFormValues): {
  valid: boolean;
  errors: AssessmentFormErrors;
} {
  const errors: AssessmentFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailTrimmed = values.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
    errors.email = 'Please enter a valid work email.';
  }

  if (!values.company.trim() || values.company.trim().length < 2) {
    errors.company = 'Please enter your company name.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface WebinarFormValues {
  fullName: string;
  email: string;
  company: string;
}

export function validateWebinarForm(values: WebinarFormValues): {
  valid: boolean;
  errors: AssessmentFormErrors;
} {
  return validateAssessmentForm({
    ...values,
    suite: 'manufacturing',
    bottleneck: '',
  });
}
