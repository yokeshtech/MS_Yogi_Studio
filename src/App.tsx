import { lazy, Suspense, useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { EnquiryModalProvider } from './context/EnquiryModalContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingInstagram } from './components/FloatingInstagram';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';

const ServicePage = lazy(() =>
  import('./pages/ServicePage').then((m) => ({ default: m.ServicePage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);
  return null;
}

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[var(--bg-primary)]">
      <span className="text-[11px] uppercase tracking-[0.28em] text-gold-metallic">
        Loading Frame…
      </span>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0.94, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <Suspense fallback={<PageLoader />}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </motion.div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <EnquiryModalProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] theme-surface">
              <Navbar />
              <div className="flex-1">
                <AnimatedRoutes />
              </div>
              <Footer />
              <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[35] flex flex-col items-end gap-3 pointer-events-none">
                <FloatingInstagram />
                <FloatingWhatsApp />
              </div>
            </div>
          </BrowserRouter>
        </EnquiryModalProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
