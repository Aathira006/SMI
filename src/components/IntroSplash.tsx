import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY } from '../data/company';
import { usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';

interface IntroSplashProps {
  visible: boolean;
  onComplete: () => void;
}

export function IntroSplash({ visible, onComplete }: IntroSplashProps) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onComplete, reducedMotion ? 450 : 1400);
    return () => window.clearTimeout(timer);
  }, [visible, reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Sri Mugambigai Industries introduction"
          onClick={onComplete}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[150] flex cursor-pointer flex-col items-center justify-center bg-[#0c1418]"
        >
          <div className="flex flex-col items-center px-6 text-center">
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, scale: 0.86, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 h-20 w-20 sm:h-24 sm:w-24"
            >
              <img
                src={COMPANY.logoPath}
                alt={COMPANY.name}
                className="logo-crisp h-full w-full object-contain"
              />
            </motion.div>

            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 h-px w-28 bg-gradient-to-r from-transparent via-[#2cc295] to-transparent"
            />

            <motion.p
              initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base font-medium tracking-[0.22em] text-[#eef2f1]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {COMPANY.name}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
