import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AAMonogram } from './AAMonogram';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const SESSION_KEY = 'aa-intro-seen';

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem(SESSION_KEY) !== '1';
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    if (reducedMotion) {
      sessionStorage.setItem(SESSION_KEY, '1');
      setVisible(false);
      onComplete();
      return;
    }

    let cancelled = false;
    const minTimer = new Promise((resolve) => setTimeout(resolve, 680));
    const fontsReady =
      typeof document !== 'undefined' && document.fonts
        ? Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 900))])
        : Promise.resolve();

    Promise.all([minTimer, fontsReady]).then(() => {
      if (cancelled) return;
      sessionStorage.setItem(SESSION_KEY, '1');
      setVisible(false);
      onComplete();
    });

    return () => {
      cancelled = true;
    };
  }, [visible, reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -18,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-bg text-fg"
        >
          <div className="flex flex-col items-center gap-6">
            <AAMonogram size={76} animated={false} drawOnMount />
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-sm tracking-[0.28em] uppercase text-fg-muted"
              >
                Aryan Acharya
              </motion.p>
            </div>
            <div className="h-[2px] w-36 overflow-hidden rounded-full bg-line">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-accent to-accent-secondary"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
