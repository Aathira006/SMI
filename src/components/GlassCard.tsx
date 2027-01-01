import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useIsDesktopFinePointer, usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
  onClick?: () => void;
}

/**
 * Architectural smoked-glass panel with subtle precision 3D tilt,
 * smooth snap-back, and restrained cursor spotlight on desktop.
 */
export function GlassCard({
  children,
  className = '',
  innerClassName = '',
  maxTilt = 4.5,
  onClick,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktopFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 280, damping: 24, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 280, damping: 24, mass: 0.5 });

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);

  const spotX = useTransform(smoothX, (v) => `${v * 100}%`);
  const spotY = useTransform(smoothY, (v) => `${v * 100}%`);

  const spotBackground = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(280px circle at ${x} ${y}, rgba(255, 255, 255, 0.065), rgba(44, 194, 149, 0.04) 45%, transparent 72%)`
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const interactiveProps = onClick
    ? {
        role: 'button' as const,
        tabIndex: 0,
        onClick,
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        },
      }
    : {};

  return (
    <div
      style={{ perspective: isDesktop && !reducedMotion ? 1100 : undefined }}
      className={className}
    >
      <motion.div
        ref={cardRef}
        data-cursor={onClick ? 'card-action' : 'card'}
        onPointerEnter={() => isDesktop && setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileTap={onClick ? { scale: 0.99 } : undefined}
        style={{
          rotateX: isDesktop && !reducedMotion ? rotateX : 0,
          rotateY: isDesktop && !reducedMotion ? rotateY : 0,
        }}
        animate={{
          y: isDesktop && isHovered && !reducedMotion ? -3 : 0,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className={`glass-panel group relative overflow-hidden rounded-2xl transition-colors duration-200 ${
          onClick ? 'cursor-pointer' : ''
        } ${innerClassName}`}
        {...interactiveProps}
      >
        {/* Subtle cursor spotlight */}
        {isDesktop && !reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            animate={{ opacity: isHovered ? 1 : 0 }}
            style={{ background: spotBackground }}
          />
        )}

        {/* Quiet hairline border highlight on hover */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl"
          animate={{
            boxShadow: isHovered
              ? 'inset 0 0 0 1px rgba(255, 255, 255, 0.16)'
              : 'inset 0 0 0 1px transparent',
          }}
          transition={{ duration: 0.2 }}
        />

        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}
