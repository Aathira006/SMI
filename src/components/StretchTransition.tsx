import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageRoute } from '../data/company';
import { useIsDesktopFinePointer, usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';

interface StretchTransitionProps {
  pageKey: PageRoute;
  isTransitioning: boolean;
  children: React.ReactNode;
}

/**
 * Crisp, snappy horizontal stretch page transition with subtle smoked-glass sweep.
 * Pure compositor transforms — zero blur filters for silky 60fps.
 */
export function StretchTransition({
  pageKey,
  isTransitioning,
  children,
}: StretchTransitionProps) {
  const isDesktop = useIsDesktopFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pageKey}
          initial={
            reducedMotion
              ? { opacity: 0 }
              : isDesktop
              ? { opacity: 0, scaleX: 1.05, x: 24 }
              : { opacity: 0, y: 12 }
          }
          animate={{ opacity: 1, scaleX: 1, x: 0, y: 0 }}
          exit={
            reducedMotion
              ? { opacity: 0 }
              : isDesktop
              ? { opacity: 0, scaleX: 1.06, x: -28 }
              : { opacity: 0, y: -10 }
          }
          transition={{
            duration: reducedMotion ? 0.14 : isDesktop ? 0.34 : 0.22,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: 'center center' }}
          className="relative z-10 w-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Subtle translucent smoked-glass sweep */}
      <AnimatePresence>
        {isTransitioning && !reducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-115%', skewX: isDesktop ? -12 : -4 }}
            animate={{ x: '130%', skewX: isDesktop ? -12 : -4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: isDesktop ? 0.48 : 0.32, ease: [0.65, 0, 0.35, 1] }}
            className="pointer-events-none fixed inset-y-0 left-0 z-[90] w-[54vw] border-x border-white/10 bg-gradient-to-r from-transparent via-[#142022]/65 to-transparent"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
