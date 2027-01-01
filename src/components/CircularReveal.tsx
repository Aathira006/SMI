import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useIsDesktopFinePointer, usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';

interface CircularRevealProps {
  children: React.ReactNode;
  revealedContent?: React.ReactNode;
  className?: string;
  initialRadius?: number;
  label?: string;
}

/**
 * Interactive circular clip-path reveal lens.
 * Desktop: reveals crisp glass-lit layer smoothly following cursor; click locks/expands.
 * Touch/Mobile: tap toggles full circular reveal cleanly.
 */
export function CircularReveal({
  children,
  revealedContent,
  className = '',
  label = 'Explore layer',
}: CircularRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktopFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [hovering, setHovering] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPos({
      x: Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)),
      y: Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)),
    });
  };

  const radius = expanded ? '150%' : hovering && isDesktop ? '140px' : '0px';

  return (
    <div
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerEnter={() => isDesktop && setHovering(true)}
      onPointerLeave={() => isDesktop && setHovering(false)}
      onClick={() => setExpanded((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setExpanded((prev) => !prev);
        }
      }}
      data-cursor="reveal"
      className={`relative overflow-hidden cursor-pointer select-none ${className}`}
    >
      {/* Base Layer */}
      <div className="relative z-0 h-full w-full">{children}</div>

      {/* Circular Revealed Layer */}
      {revealedContent && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-10"
          initial={false}
          animate={
            reducedMotion
              ? { opacity: expanded ? 1 : 0 }
              : {
                  clipPath: `circle(${radius} at ${pos.x}% ${pos.y}%)`,
                }
          }
          transition={{ duration: expanded ? 0.65 : 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {revealedContent}
        </motion.div>
      )}

      {/* Subtle circular lens ring indicator on desktop hover */}
      {isDesktop && hovering && !expanded && !reducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2cc295]/45 shadow-[0_0_24px_rgba(44,194,149,0.12)]"
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          transition={{ duration: 0.1 }}
        />
      )}
    </div>
  );
}
