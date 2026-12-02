import { lazy, Suspense, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ScrollAmbientLight } from './components/layout/ScrollAmbientLight';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { scrollToSectionId } from './utils/navigation';

const Checkout = lazy(() => import('./pages/Checkout').then((module) => ({ default: module.Checkout })));
const Confirmation = lazy(() => import('./pages/Confirmation').then((module) => ({ default: module.Confirmation })));
const FitnessDisclaimer = lazy(() => import('./pages/FitnessDisclaimer').then((module) => ({ default: module.FitnessDisclaimer })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then((module) => ({ default: module.PrivacyPolicy })));
const ProgramDetails = lazy(() => import('./pages/ProgramDetails').then((module) => ({ default: module.ProgramDetails })));
const RefundPolicy = lazy(() => import('./pages/RefundPolicy').then((module) => ({ default: module.RefundPolicy })));
const Support = lazy(() => import('./pages/Support').then((module) => ({ default: module.Support })));
const Terms = lazy(() => import('./pages/Terms').then((module) => ({ default: module.Terms })));

function PageLoadingFallback() {
  return (
    <main className="flex min-h-[50vh] items-center justify-center bg-[#0D0D0D] px-6 text-sm uppercase tracking-[0.16em] text-[#A3A3A3]">
      Loading WALKER PERFORMANCE…
    </main>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      const timer = window.setTimeout(() => {
        scrollToSectionId(targetId);
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <ScrollAmbientLight />
        <div className="relative z-10">
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/programs/:programId" element={<ProgramDetails />} />
              <Route path="/checkout/:programId" element={<Checkout />} />
              <Route path="/confirmation/:programId" element={<Confirmation />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/fitness-disclaimer" element={<FitnessDisclaimer />} />
              <Route path="/support" element={<Support />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
