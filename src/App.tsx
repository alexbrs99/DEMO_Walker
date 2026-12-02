import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ScrollAmbientLight } from './components/layout/ScrollAmbientLight';
import { Checkout } from './pages/Checkout';
import { Confirmation } from './pages/Confirmation';
import { FitnessDisclaimer } from './pages/FitnessDisclaimer';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { ProgramDetails } from './pages/ProgramDetails';
import { RefundPolicy } from './pages/RefundPolicy';
import { Support } from './pages/Support';
import { Terms } from './pages/Terms';
import { scrollToSectionId } from './utils/navigation';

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
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
