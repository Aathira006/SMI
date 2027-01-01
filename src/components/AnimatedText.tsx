import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';

interface FlipHeadlineProps {
  lines: string[];
  className?: string;
  delayStart?: number;
  as?: 'h1' | 'h2' | 'h3';
}

/**
 * Crisp 3D flip-letter headline using pure compositor properties (transform + opacity)
 * for smooth 60fps performance without blur filters.
 */
export function FlipHeadline({
  lines,
  className = '',
  delayStart = 0.05,
  as = 'h1',
}: FlipHeadlineProps) {
  const reducedMotion = usePrefersReducedMotion();
  const Tag = as;
  let runningIndex = 0;

  return (
    <Tag className={`[perspective:900px] ${className}`} aria-label={lines.join(' ')}>
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');
        return (
          <span key={lineIdx} className="block" aria-hidden="true">
            {words.map((word, wordIdx) => (
              <span
                key={wordIdx}
                className="inline-block whitespace-nowrap mr-[0.25em] last:mr-0"
              >
                {Array.from(word).map((char, charIdx) => {
                  const idx = runningIndex++;
                  const delay = Math.min(delayStart + idx * 0.018, 0.52);
                  if (reducedMotion) {
                    return (
                      <span key={charIdx} className="inline-block">
                        {char}
                      </span>
                    );
                  }
                  return (
                    <motion.span
                      key={charIdx}
                      className="inline-block origin-bottom"
                      initial={{ opacity: 0, rotateX: -75, y: 14 }}
                      animate={{ opacity: 1, rotateX: 0, y: 0 }}
                      transition={{
                        duration: 0.48,
                        delay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </span>
        );
      })}
    </Tag>
  );
}

interface RollingNumberProps {
  value: number;
  suffix?: string;
  className?: string;
  delay?: number;
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function RollingNumber({
  value,
  suffix = '',
  className = '',
  delay = 0.12,
}: RollingNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const reducedMotion = usePrefersReducedMotion();
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    if (inView) setTriggered(true);
  }, [inView]);

  const chars = String(value).split('');

  return (
    <span
      ref={ref}
      className={`inline-flex items-baseline tabular-nums leading-none ${className}`}
      aria-label={`${value}${suffix}`}
    >
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      {chars.map((ch, idx) => {
        const target = parseInt(ch, 10);
        if (Number.isNaN(target) || reducedMotion) {
          return (
            <span key={idx} aria-hidden="true" className="inline-block">
              {ch}
            </span>
          );
        }
        return (
          <span
            key={idx}
            aria-hidden="true"
            className="relative inline-block h-[1em] w-[0.62em] overflow-hidden align-baseline"
          >
            <motion.span
              className="absolute inset-x-0 top-0 flex flex-col items-center"
              initial={{ y: '0%' }}
              animate={{ y: triggered ? `-${target * 10}%` : '0%' }}
              transition={{
                duration: 1.05 + idx * 0.16,
                delay: delay + idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1em] leading-[1em]">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
      {suffix && (
        <motion.span
          aria-hidden="true"
          className="ml-0.5 inline-block text-[#2cc295]"
          initial={reducedMotion ? undefined : { opacity: 0, y: 6 }}
          animate={triggered || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ duration: 0.4, delay: delay + 0.65 }}
        >
          {suffix}
        </motion.span>
      )}
    </span>
  );
}
