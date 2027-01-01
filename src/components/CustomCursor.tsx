import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsDesktopFinePointer, usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';

type CursorMode = 'default' | 'interactive' | 'card-action' | 'text';

export function CustomCursor() {
  const isDesktop = useIsDesktopFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 340, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 340, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (!isDesktop || reducedMotion) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return setMode('default');
      if (target.closest('input, textarea, select')) setMode('text');
      else if (target.closest('[data-cursor="card-action"]')) setMode('card-action');
      else if (target.closest('a, button, [role="button"], [data-cursor="button"]'))
        setMode('interactive');
      else setMode('default');
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [isDesktop, reducedMotion, rawX, rawY]);

  if (!isDesktop || reducedMotion) return null;

  const size = mode === 'card-action' ? 46 : mode === 'interactive' ? 38 : mode === 'text' ? 14 : 26;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120]">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: size,
          height: size,
          opacity: visible ? (mode === 'text' ? 0.3 : 0.9) : 0,
          scale: pressed ? 0.82 : 1,
          borderColor:
            mode === 'interactive' || mode === 'card-action'
              ? 'rgba(44, 194, 149, 0.72)'
              : 'rgba(255, 255, 255, 0.35)',
          backgroundColor:
            mode === 'interactive' || mode === 'card-action'
              ? 'rgba(44, 194, 149, 0.08)'
              : 'transparent',
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border"
      />
      <motion.div
        style={{ x: rawX, y: rawY }}
        animate={{
          opacity: visible && mode !== 'text' ? 1 : 0,
          scale: pressed ? 1.4 : mode === 'interactive' ? 0.5 : 1,
        }}
        transition={{ duration: 0.1 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2cc295]"
      />
    </div>
  );
}
