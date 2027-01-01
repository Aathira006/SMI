import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsDesktopFinePointer, usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'glass' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
  href?: string;
  target?: string;
  rel?: string;
}

export function MagneticButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
  href,
  target,
  rel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isDesktop = useIsDesktopFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 360, damping: 24, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 360, damping: 24, mass: 0.35 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || reducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.12);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.16);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sizeClass =
    size === 'sm'
      ? 'px-4 py-2 text-[13px] min-h-[38px]'
      : size === 'lg'
      ? 'px-7 py-3.5 text-sm min-h-[48px]'
      : 'px-5 py-2.5 text-sm min-h-[44px]';

  const variantClass =
    variant === 'primary'
      ? 'bg-[#2cc295] text-[#04110c] font-semibold border border-[#5cd8b2]/50 hover:bg-[#3ad0a3]'
      : variant === 'ghost'
      ? 'bg-transparent text-[#d2dbd9] font-medium border border-white/12 hover:border-white/28 hover:text-white'
      : 'bg-white/[0.06] text-[#f2f6f5] font-medium border border-white/14 hover:bg-white/[0.11] hover:border-white/26';

  const sharedClasses = `relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl transition-colors duration-200 whitespace-nowrap shrink-0 select-none ${sizeClass} ${variantClass} ${
    disabled ? 'opacity-50 pointer-events-none' : 'cursor-pointer'
  } ${className}`;

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.965 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className="inline-flex"
      data-cursor="button"
    >
      {href ? (
        <a href={href} target={target} rel={rel} aria-label={ariaLabel} className={sharedClasses}>
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
