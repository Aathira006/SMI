interface DotWaveLoaderProps {
  cols?: number;
  rows?: number;
  label?: string;
  className?: string;
}

/**
 * Branded dot-grid wave loading animation (no spinning circles).
 * Displayed only when actual loading occurs (e.g., lazy image decode).
 */
export function DotWaveLoader({
  cols = 5,
  rows = 3,
  label = 'Loading',
  className = '',
}: DotWaveLoaderProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={`inline-flex flex-col items-center justify-center gap-3 ${className}`}
    >
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: rows * cols }).map((_, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const delay = (c * 0.11 + r * 0.09).toFixed(2);
          return (
            <span
              key={i}
              className="dot-wave-item h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#6fe7c4] to-[#27b796] shadow-[0_0_8px_rgba(52,211,168,0.55)]"
              style={{ animationDelay: `${delay}s` }}
            />
          );
        })}
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
