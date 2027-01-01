import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layers, Maximize2, MoveUpRight, X } from 'lucide-react';
import { PRODUCT_PLATES, ProductPlate } from '../data/company';
import { useIsDesktopFinePointer, usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';
import { GlassCard } from './GlassCard';
import { DotWaveLoader } from './DotWaveLoader';

function PlateFrame({ plate, className = '' }: { plate: ProductPlate; className?: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`specimen-stage relative flex items-center justify-center overflow-hidden rounded-xl p-5 sm:p-7 ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0f1315]">
          <DotWaveLoader cols={4} rows={2} label={`Loading photograph ${plate.plateNumber}`} />
        </div>
      )}
      <img
        src={plate.src}
        alt={plate.alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        referrerPolicy="no-referrer"
        className={`h-full w-full object-contain transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

function StackPlate({
  plate,
  index,
  total,
  onInspect,
}: {
  plate: ProductPlate;
  index: number;
  total: number;
  onInspect: (p: ProductPlate) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.94, 1, 0.96]);
  const rotateX = useTransform(scrollYProgress, [0, 0.45, 1], [6, 0, -4]);

  return (
    <div
      ref={ref}
      style={{
        perspective: 1100,
        top: `clamp(88px, ${88 + index * 8}px, 152px)`,
      }}
      className="sticky mx-auto mb-8 w-full max-w-[740px]"
    >
      <motion.div style={reducedMotion ? undefined : { scale, rotateX }}>
        <GlassCard onClick={() => onInspect(plate)} innerClassName="p-3.5 sm:p-5">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <PlateFrame plate={plate} className="aspect-[4/3] w-full sm:w-[68%] shrink-0" />
            <div className="flex flex-1 flex-col justify-between gap-4 px-2 py-1">
              <div>
                <p className="text-xs font-medium text-[#2cc295] tabular-nums">
                  {plate.plateNumber} / {String(total).padStart(2, '0')}
                </p>
                <h3
                  className="mt-1.5 text-xl font-semibold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Photograph {plate.plateNumber}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#a3afac]">
                <Maximize2 className="h-3.5 w-3.5 text-[#2cc295]" />
                <span>View full size</span>
              </span>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

export function ProductGallery() {
  const [viewMode, setViewMode] = useState<'diagonal' | 'stack'>('diagonal');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightbox, setLightbox] = useState<ProductPlate | null>(null);
  const isDesktop = useIsDesktopFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const total = PRODUCT_PLATES.length;
  const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const goNext = () => setActiveIndex((i) => (i + 1) % total);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox) {
        if (e.key === 'Escape') setLightbox(null);
        const idx = PRODUCT_PLATES.findIndex((p) => p.id === lightbox.id);
        if (e.key === 'ArrowRight') setLightbox(PRODUCT_PLATES[(idx + 1) % total]);
        if (e.key === 'ArrowLeft') setLightbox(PRODUCT_PLATES[(idx - 1 + total) % total]);
        return;
      }
      if (viewMode === 'diagonal') {
        if (e.key === 'ArrowRight') goNext();
        if (e.key === 'ArrowLeft') goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, viewMode, total]);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div className="w-full">
      {/* Minimal Header & View Mode Switch */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-[#8c9895] tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} supplied catalogue photographs
        </p>

        <div
          role="tablist"
          aria-label="Gallery view"
          className="inline-flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[#0f1315] p-1"
        >
          <button
            role="tab"
            type="button"
            aria-selected={viewMode === 'diagonal'}
            onClick={() => setViewMode('diagonal')}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'diagonal'
                ? 'bg-white/10 text-white'
                : 'text-[#8c9895] hover:text-white'
            }`}
          >
            <MoveUpRight className="h-3.5 w-3.5" />
            <span>Diagonal</span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={viewMode === 'stack'}
            onClick={() => setViewMode('stack')}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'stack'
                ? 'bg-white/10 text-white'
                : 'text-[#8c9895] hover:text-white'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Scroll Stack</span>
          </button>
        </div>
      </div>

      {viewMode === 'diagonal' ? (
        <div
          className="relative overflow-hidden py-4"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (delta > 45) goPrev();
            if (delta < -45) goNext();
            touchStartX.current = null;
          }}
        >
          <div
            style={{ perspective: 1300 }}
            className="relative mx-auto flex h-[390px] sm:h-[450px] lg:h-[480px] w-full max-w-[1200px] items-center justify-center"
          >
            {PRODUCT_PLATES.map((plate, idx) => {
              const offset = getOffset(idx);
              const absOffset = Math.abs(offset);
              if (absOffset > 2) return null;

              const isCenter = offset === 0;
              return (
                <motion.div
                  key={plate.id}
                  initial={false}
                  animate={{
                    x: offset * (isDesktop ? 265 : 155),
                    y: offset * (isDesktop ? -38 : -20),
                    scale: isCenter ? 1 : absOffset === 1 ? 0.8 : 0.65,
                    opacity: isCenter ? 1 : absOffset === 1 ? 0.55 : 0.22,
                    rotateY: reducedMotion ? 0 : offset * -14,
                    zIndex: 20 - absOffset * 5,
                  }}
                  transition={{ type: 'spring', stiffness: 250, damping: 28, mass: 0.65 }}
                  className="absolute w-[270px] sm:w-[350px] lg:w-[400px]"
                >
                  <GlassCard
                    maxTilt={isCenter ? 5 : 2}
                    onClick={() => (isCenter ? setLightbox(plate) : setActiveIndex(idx))}
                    innerClassName="p-3"
                  >
                    <PlateFrame plate={plate} className="aspect-[4/3] w-full" />
                    <div className="mt-3 flex items-center justify-between px-1.5 pb-0.5">
                      <span className="text-sm font-medium text-[#f2f5f4] tabular-nums">
                        Photograph {plate.plateNumber}
                      </span>
                      <Maximize2 className="h-3.5 w-3.5 text-[#8c9895]" />
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>

          {/* Clean Index Controls — no redundant duplicate card grid */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#f2f5f4] transition-colors hover:border-[#2cc295]/55 hover:text-[#2cc295] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Select photograph">
              {PRODUCT_PLATES.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Photograph ${p.plateNumber}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-7 bg-[#2cc295]' : 'w-1.5 bg-white/20 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#f2f5f4] transition-colors hover:border-[#2cc295]/55 hover:text-[#2cc295] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Compact filmstrip selector for instant jump to any of the 10 photographs */}
          <div className="mt-8 grid grid-cols-5 gap-2 sm:grid-cols-10 sm:gap-2.5 max-w-[920px] mx-auto">
            {PRODUCT_PLATES.map((plate, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Jump to photograph ${plate.plateNumber}`}
                  className={`specimen-stage relative aspect-square overflow-hidden rounded-lg p-1.5 transition-all cursor-pointer ${
                    active
                      ? 'ring-2 ring-[#2cc295] opacity-100 scale-[1.04]'
                      : 'opacity-50 hover:opacity-90'
                  }`}
                >
                  <img
                    src={plate.src}
                    alt={plate.alt}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="relative py-4">
          {PRODUCT_PLATES.map((plate, index) => (
            <StackPlate
              key={plate.id}
              plate={plate}
              index={index}
              total={total}
              onInspect={setLightbox}
            />
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photograph ${lightbox.plateNumber} enlarged view`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-black/86 p-4 sm:p-8 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-deep w-full max-w-[780px] rounded-2xl p-4 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-medium text-white tabular-nums">
                  Photograph {lightbox.plateNumber}
                </p>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close enlarged view"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-white hover:border-white/35 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <PlateFrame plate={lightbox} className="aspect-[4/3] max-h-[65vh] w-full" />

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    const idx = PRODUCT_PLATES.findIndex((p) => p.id === lightbox.id);
                    setLightbox(PRODUCT_PLATES[(idx - 1 + total) % total]);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/12 px-3.5 text-xs font-medium text-[#e4e9e8] hover:border-white/30 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>
                <span className="text-xs text-[#8c9895] tabular-nums">
                  {lightbox.plateNumber} / {String(total).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const idx = PRODUCT_PLATES.findIndex((p) => p.id === lightbox.id);
                    setLightbox(PRODUCT_PLATES[(idx + 1) % total]);
                  }}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/12 px-3.5 text-xs font-medium text-[#e4e9e8] hover:border-white/30 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
