import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgressRail } from './components/ScrollReveal';
import { StarDropBackground } from './components/StarDropBackground';
import { HomePage } from './pages/HomePage';
import { parseRoute } from './utils/navigationAndForms';
import { applyRouteSeo } from './utils/seo';

const loadAboutPage = () => import('./pages/AboutPage');
const loadDiosPage = () => import('./pages/DiosPage');
const loadSuitesPage = () => import('./pages/SuitesPage');
const loadCasesPage = () => import('./pages/CasesPage');
const loadResourcesPage = () => import('./pages/ResourcesPage');
const loadWebinarPage = () => import('./pages/WebinarPage');

const AboutPage = lazy(() => loadAboutPage().then((m) => ({ default: m.AboutPage })));
const DiosPage = lazy(() => loadDiosPage().then((m) => ({ default: m.DiosPage })));
const SuitesPage = lazy(() => loadSuitesPage().then((m) => ({ default: m.SuitesPage })));
const CasesPage = lazy(() => loadCasesPage().then((m) => ({ default: m.CasesPage })));
const ResourcesPage = lazy(() =>
  loadResourcesPage().then((m) => ({ default: m.ResourcesPage })),
);
const WebinarPage = lazy(() =>
  loadWebinarPage().then((m) => ({ default: m.WebinarPage })),
);

const ROUTE_PRELOADERS: Record<string, () => Promise<unknown>> = {
  '/about-us': loadAboutPage,
  '/dios': loadDiosPage,
  '/suites': loadSuitesPage,
  '/cases': loadCasesPage,
  '/resources': loadResourcesPage,
  '/events/webinar': loadWebinarPage,
};

export function prefetchRoute(path: string): void {
  const basePath =
    path.startsWith('/suites/')
      ? '/suites'
      : path.startsWith('/cases/')
        ? '/cases'
        : path;
  const loader = ROUTE_PRELOADERS[basePath];
  if (loader) {
    void loader();
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const pendingScrollIdRef = useRef<string | null>(null);

  const route = useMemo(() => parseRoute(pathname), [pathname]);

  useEffect(() => {
    applyRouteSeo(route);
  }, [route]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash;
    if (hash === '#conversion-band' || hash === '#faq') {
      const targetId = hash.slice(1);
      requestAnimationFrame(() => {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, []);

  useEffect(() => {
    if (!pendingScrollIdRef.current) return;
    const targetId = pendingScrollIdRef.current;
    pendingScrollIdRef.current = null;
    requestAnimationFrame(() => {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [pathname]);

  useEffect(() => {
    function handlePopState() {
      setPathname(window.location.pathname);
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function navigate(path: string) {
    if (
      path === '#conversion-band' ||
      path === '/#conversion-band' ||
      path === '#faq' ||
      path === '/#faq'
    ) {
      const targetId = path.includes('faq') ? 'faq' : 'conversion-band';
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      pendingScrollIdRef.current = targetId;
      window.history.pushState({}, '', '/');
      setPathname('/');
      return;
    }

    if (path === pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', path);
    setPathname(path);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-[calc(100vh/0.9)] bg-[#0F0F0F] text-[#949499] flex flex-col">
          <ScrollProgressRail />
          <StarDropBackground />
          <Navbar currentPage={route.page} onNavigate={navigate} />
          <main className="relative z-10 flex-1">
            <Suspense
              fallback={
                <div className="min-h-[calc(100vh/0.9)] bg-[#0F0F0F]" aria-busy="true" />
              }
            >
              {route.page === 'home' && <HomePage onNavigate={navigate} />}
              {route.page === 'about' && <AboutPage onNavigate={navigate} />}
              {route.page === 'dios' && <DiosPage onNavigate={navigate} />}
              {route.page === 'suites' && (
                <SuitesPage activeSlug={route.suiteSlug} onNavigate={navigate} />
              )}
              {route.page === 'cases' && (
                <CasesPage caseSlug={route.caseSlug} onNavigate={navigate} />
              )}
              {route.page === 'resources' && <ResourcesPage onNavigate={navigate} />}
              {route.page === 'webinar' && <WebinarPage onNavigate={navigate} />}
            </Suspense>
          </main>
          <Footer onNavigate={navigate} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
