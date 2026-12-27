import React, { Suspense, lazy, useEffect, useState, useCallback } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import Lenis from 'lenis';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/navigation/Navbar';
import { ScrollProgress } from '@/components/navigation/ScrollProgress';
import { Footer } from '@/components/layout/Footer';
import { LoadingScreen } from '@/components/common/LoadingScreen';
import { CustomCursor } from '@/components/animations/CustomCursor';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { HomePage } from '@/pages/HomePage';

const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailsPage = lazy(() =>
  import('@/pages/ProjectDetailsPage').then((m) => ({ default: m.ProjectDetailsPage }))
);
const ToolsPage = lazy(() =>
  import('@/pages/ToolsPage').then((m) => ({ default: m.ToolsPage }))
);
const WritingPage = lazy(() =>
  import('@/pages/WritingPage').then((m) => ({ default: m.WritingPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[60vh] items-center justify-center pt-24">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-line-strong border-t-accent-secondary" />
  </div>
);

const AppShell: React.FC = () => {
  const location = useLocation();
  const reduced = useReducedMotion();
  const [, setReady] = useState(false);

  const handleLoaderComplete = useCallback(() => setReady(true), []);

  // Scroll to top on route change (when no hash target)
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  // Lenis smooth scrolling on non-touch desktop when motion is allowed
  useEffect(() => {
    if (reduced) return;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (isCoarsePointer || window.innerWidth < 1024) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduced]);

  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="noise-overlay" aria-hidden="true" />
      <LoadingScreen onComplete={handleLoaderComplete} />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
              <Route path="/tools" element={<ToolsPage />} />
              <Route path="/writing" element={<WritingPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
};

export default App;
