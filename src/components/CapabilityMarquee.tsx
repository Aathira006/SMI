import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MARQUEE_CAPABILITIES } from '../data/company';
import { usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';

export function CapabilityMarquee() {
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const isStopped = paused || hoverPaused || reducedMotion;
  const items = [...MARQUEE_CAPABILITIES, ...MARQUEE_CAPABILITIES];

  return (
    <section aria-label="Manufacturing capabilities" className="band-elevated relative z-10 py-8 sm:py-10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="text-xs font-medium tracking-[0.08em] text-[#8c9895]">
            Capabilities
          </p>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume capabilities marquee' : 'Pause capabilities marquee'}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/12 px-3 text-xs font-medium text-[#d4dddb] transition-colors hover:border-[#2cc295]/50 hover:text-white cursor-pointer whitespace-nowrap"
          >
            {paused ? <Play className="h-3 w-3 text-[#2cc295]" /> : <Pause className="h-3 w-3 text-[#2cc295]" />}
            <span>{paused ? 'Resume' : 'Pause'}</span>
          </button>
        </div>

        <div
          onPointerEnter={() => setHoverPaused(true)}
          onPointerLeave={() => setHoverPaused(false)}
          className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        >
          <div
            className={`flex w-max items-center gap-10 sm:gap-14 pr-10 sm:pr-14 ${
              reducedMotion ? 'flex-wrap w-full gap-y-4' : 'animate-marquee-track'
            }`}
            style={
              reducedMotion
                ? undefined
                : { animationPlayState: isStopped ? 'paused' : 'running' }
            }
          >
            {items.map((cap, i) => (
              <div key={`${cap}-${i}`} className="flex items-center gap-10 sm:gap-14 shrink-0">
                <span
                  className="text-lg sm:text-xl md:text-2xl font-medium tracking-tight text-[#e9eeed] whitespace-nowrap"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {cap}
                </span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#2cc295]/70" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 h-[1.5px] w-full overflow-hidden rounded-full bg-white/[0.08]">
          <div
            className="animate-marquee-progress h-full w-full bg-[#2cc295]"
            style={
              reducedMotion
                ? { transform: 'scaleX(1)' }
                : { animationPlayState: isStopped ? 'paused' : 'running' }
            }
          />
        </div>
      </div>
    </section>
  );
}
