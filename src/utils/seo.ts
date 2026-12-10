import { CASE_STUDIES, INDUSTRY_SUITES, WEBINAR_DETAILS } from '../data/makkookData';
import type { AppRoute } from './navigationAndForms';

interface SeoPayload {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ogType: 'website' | 'article';
  jsonLd: Record<string, unknown>;
}

const DEFAULT_OG_IMAGE = '/assets/makkook/hero-craft.webp';
const DEFAULT_OG_ALT = 'Makkook.AI DIOS industrial decision intelligence control overview';

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertRouteJsonLd(schema: Record<string, unknown>): void {
  const scriptId = 'makkook-route-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

function getSeoPayload(route: AppRoute, canonicalUrl: string): SeoPayload {
  const baseOrg = {
    '@type': 'Organization',
    name: 'Makkook.AI',
    url: typeof window !== 'undefined' ? window.location.origin : '/',
    logo: '/assets/makkook/logo.png',
  };

  switch (route.page) {
    case 'home':
      return {
        title: 'Makkook.AI | Decision Intelligence Operating System',
        description:
          'Turn operational complexity into mathematically optimal decisions in real time. Deploy Makkook.AI DIOS above your ERP, MES, and WMS with zero disruption.',
        image: DEFAULT_OG_IMAGE,
        imageAlt: DEFAULT_OG_ALT,
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Makkook.AI | Decision Intelligence Operating System',
          url: canonicalUrl,
          publisher: baseOrg,
        },
      };

    case 'about':
      return {
        title: 'About Makkook.AI | Leadership & ManuTech Alliance',
        description:
          'Meet the operations researchers and enterprise engineers behind Makkook.AI, backed by 60+ peer-reviewed papers and the ManuTech Alliance.',
        image: DEFAULT_OG_IMAGE,
        imageAlt: 'Makkook.AI leadership and research heritage',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Makkook.AI',
          url: canonicalUrl,
          mainEntity: baseOrg,
        },
      };

    case 'dios':
      return {
        title: 'DIOS Platform | Real-Time Industrial Optimization Engine',
        description:
          'Explore DIOS architecture, bidirectional ERP/MES/WMS integration, OT security, and our 4-week pilot roadmap to provable operational ROI.',
        image: '/assets/makkook/digital-brain.webp',
        imageAlt: 'DIOS real-time decision intelligence architecture',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'DIOS — Decision Intelligence Operating System',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Cloud, Hybrid VPC, On-Premise OT',
          url: canonicalUrl,
          provider: baseOrg,
        },
      };

    case 'suites': {
      const matchedSuite = route.suiteSlug
        ? INDUSTRY_SUITES.find((s) => s.id === route.suiteSlug)
        : undefined;
      if (matchedSuite) {
        return {
          title: `${matchedSuite.name} | Makkook.AI DIOS`,
          description: `${matchedSuite.tagline}. ${matchedSuite.executiveSummary}`.slice(0, 158),
          image: DEFAULT_OG_IMAGE,
          imageAlt: `${matchedSuite.name} optimization suite`,
          ogType: 'website',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: matchedSuite.name,
            description: matchedSuite.executiveSummary,
            url: canonicalUrl,
            publisher: baseOrg,
          },
        };
      }
      return {
        title: 'Industry Suites | Manufacturing, Supply Chain & Logistics',
        description:
          'Compare Makkook.AI DIOS suites across Manufacturing, Supply Chain, Logistics, and Retail—built on one mathematical optimization engine.',
        image: DEFAULT_OG_IMAGE,
        imageAlt: 'Makkook.AI Industry Suites overview',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Makkook.AI Industry Suites',
          url: canonicalUrl,
          publisher: baseOrg,
        },
      };
    }

    case 'cases': {
      const study = route.caseSlug
        ? CASE_STUDIES.find((c) => c.slug === route.caseSlug)
        : undefined;
      if (study) {
        return {
          title: `${study.title} | Makkook.AI Case Study`,
          description: study.summary.slice(0, 158),
          image: study.image || DEFAULT_OG_IMAGE,
          imageAlt: study.imageAlt,
          ogType: 'article',
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: study.title,
            description: study.summary,
            image: study.image,
            url: canonicalUrl,
            publisher: baseOrg,
          },
        };
      }
      return {
        title: 'Case Studies | Verified Industrial Optimization ROI',
        description:
          'Review quantified financial yield and operational cycle compression from Makkook.AI DIOS across retail, glass manufacturing, and logistics.',
        image: '/assets/makkook/case-manufacturing.webp',
        imageAlt: 'Makkook.AI verified enterprise case studies',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Makkook.AI Case Studies',
          url: canonicalUrl,
          publisher: baseOrg,
        },
      };
    }

    case 'resources':
      return {
        title: 'Resources & Insights | Decision Intelligence Articles',
        description:
          'Read executive insights on mathematical optimization, production planning, strategic alliances, and upcoming live briefings from Makkook.AI.',
        image: DEFAULT_OG_IMAGE,
        imageAlt: 'Makkook.AI executive insights and resources',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Makkook.AI Resources & Insights',
          url: canonicalUrl,
          publisher: baseOrg,
        },
      };

    case 'webinar':
      return {
        title: `${WEBINAR_DETAILS.title} | Live Briefing`,
        description:
          'Reserve your seat for Makkook.AI’s executive briefing on eliminating hidden operational losses across manufacturing, inventory, and dispatch.',
        image: DEFAULT_OG_IMAGE,
        imageAlt: WEBINAR_DETAILS.title,
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: WEBINAR_DETAILS.title,
          description: WEBINAR_DETAILS.subtitle,
          eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
          eventStatus: 'https://schema.org/EventScheduled',
          organizer: baseOrg,
          url: canonicalUrl,
        },
      };
  }
}

export function applyRouteSeo(route: AppRoute): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const origin = window.location.origin;
  const canonicalUrl = `${origin}${window.location.pathname}`;
  const payload = getSeoPayload(route, canonicalUrl);
  const absoluteImage = payload.image.startsWith('http')
    ? payload.image
    : `${origin}${payload.image}`;

  document.title = payload.title;

  upsertLinkTag('canonical', canonicalUrl);
  upsertMetaTag('name', 'description', payload.description);

  upsertMetaTag('property', 'og:type', payload.ogType);
  upsertMetaTag('property', 'og:site_name', 'Makkook.AI');
  upsertMetaTag('property', 'og:title', payload.title);
  upsertMetaTag('property', 'og:description', payload.description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:image', absoluteImage);
  upsertMetaTag('property', 'og:image:alt', payload.imageAlt);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', payload.title);
  upsertMetaTag('name', 'twitter:description', payload.description);
  upsertMetaTag('name', 'twitter:image', absoluteImage);

  upsertRouteJsonLd(payload.jsonLd);
}
