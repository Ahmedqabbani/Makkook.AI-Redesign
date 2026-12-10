import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgressRail } from './components/ScrollReveal';
import { StarDropBackground } from './components/StarDropBackground';
import { HomePage } from './pages/HomePage';
import { parseRoute } from './utils/navigationAndForms';
import { applyRouteSeo } from './utils/seo';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const DiosPage = lazy(() =>
  import('./pages/DiosPage').then((m) => ({ default: m.DiosPage })),
);
const SuitesPage = lazy(() =>
  import('./pages/SuitesPage').then((m) => ({ default: m.SuitesPage })),
);
const CasesPage = lazy(() =>
  import('./pages/CasesPage').then((m) => ({ default: m.CasesPage })),
);
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage })),
);
const WebinarPage = lazy(() =>
  import('./pages/WebinarPage').then((m) => ({ default: m.WebinarPage })),
);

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
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0F0F0F] text-[#949499] flex flex-col">
        <ScrollProgressRail />
        <StarDropBackground />
        <Navbar currentPage={route.page} onNavigate={navigate} />
        <main className="relative z-10 flex-1">
          <Suspense
            fallback={<div className="min-h-screen bg-[#0F0F0F]" aria-busy="true" />}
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
  );
}
