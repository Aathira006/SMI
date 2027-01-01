import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { COMPANY, NAV_ITEMS, PageRoute } from '../data/company';
import { useIsDesktopFinePointer, usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';
import { MagneticButton } from './MagneticButton';

interface HeaderProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const isDesktop = useIsDesktopFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<PageRoute | null>(null);
  const [reflectionX, setReflectionX] = useState<number | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || reducedMotion || !barRef.current) return;
    const rect = barRef.current.getBoundingClientRect();
    setReflectionX(((e.clientX - rect.left) / rect.width) * 100);
  };

  const go = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 border-white/[0.1] bg-[#0e161a]/82 backdrop-blur-xl">
        <div
          ref={barRef}
          onPointerMove={handleMove}
          onPointerLeave={() => {
            setReflectionX(null);
            setHoveredId(null);
          }}
          className={`relative mx-auto flex max-w-[1320px] items-center justify-between gap-4 lg:gap-8 px-4 sm:px-8 transition-all duration-300 ${
            scrolled ? 'h-16' : 'h-[72px]'
          }`}
        >
          {/* Subtle desktop cursor reflection across header */}
          {isDesktop && reflectionX !== null && !reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div
                className="absolute inset-y-0 w-72 -translate-x-1/2"
                style={{
                  left: `${reflectionX}%`,
                  background:
                    'radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.065), transparent 72%)',
                }}
              />
            </div>
          )}

          {/* Zone 1: Integrated transparent logo + clean single-line wordmark */}
          <button
            type="button"
            onClick={() => go('home')}
            className="relative z-10 flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`${COMPANY.shortName} Home`}
          >
            <img
              src={COMPANY.logoPath}
              alt={COMPANY.shortName}
              className="logo-crisp h-8 w-8 sm:h-9 sm:w-9 shrink-0 object-contain"
            />
            <span
              className="text-[15px] sm:text-base font-semibold tracking-tight text-[#f4f6f5] whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {COMPANY.shortName}
            </span>
          </button>

          {/* Zone 2: Desktop refined neon-bump nav */}
          <nav
            aria-label="Primary navigation"
            className="relative z-10 hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              const isHovered = hoveredId === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  onPointerEnter={() => isDesktop && setHoveredId(item.id)}
                  onPointerLeave={() => isDesktop && setHoveredId(null)}
                  animate={
                    isDesktop && !reducedMotion
                      ? { y: isHovered ? -2 : 0, scale: isHovered ? 1.02 : 1 }
                      : undefined
                  }
                  whileTap={{ scale: 0.96, y: 0 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                  className={`relative px-3.5 py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 rounded-lg cursor-pointer transition-colors duration-150 ${
                    isActive
                      ? 'text-white'
                      : isHovered
                      ? 'text-white'
                      : 'text-[#8c9895] hover:text-white'
                  }`}
                >
                  {isDesktop && !reducedMotion && (
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-lg border transition-opacity duration-150 ${
                        isHovered
                          ? 'opacity-100 border-[#2cc295]/35 bg-[#2cc295]/[0.07] shadow-[0_0_16px_-4px_rgba(44,194,149,0.4)]'
                          : 'opacity-0 border-transparent'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navActiveLine"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="pointer-events-none absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-[#2cc295]"
                    />
                  )}
                </motion.button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action / mobile toggle */}
          <div className="relative z-10 flex items-center gap-3 shrink-0">
            <div className="hidden lg:block">
              <MagneticButton variant="glass" size="sm" onClick={() => go('contact')}>
                Enquire
              </MagneticButton>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#f2f5f4] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Touch Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel-deep mx-3 mt-[76px] rounded-2xl p-3 sm:mx-6"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go(item.id)}
                      className={`flex min-h-[46px] w-full items-center justify-between rounded-xl px-4 text-left text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'bg-[#2cc295]/12 text-white'
                          : 'text-[#a3afac] hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#2cc295]" />}
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
