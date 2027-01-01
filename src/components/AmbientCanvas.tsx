interface AmbientCanvasProps {
  variant?: 'home' | 'about' | 'products' | 'customers' | 'contact';
}

/**
 * Rich architectural slate-petrol backdrop with subtle directional lighting
 * and fine precision grid layers — tactile depth without heavy runtime lag.
 */
export function AmbientCanvas({ variant = 'home' }: AmbientCanvasProps) {
  const topGlow: Record<NonNullable<AmbientCanvasProps['variant']>, string> = {
    home: 'radial-gradient(68% 52% at 72% 8%, rgba(44, 156, 134, 0.18), transparent 68%)',
    about: 'radial-gradient(66% 48% at 22% 10%, rgba(42, 132, 128, 0.20), transparent 68%)',
    products: 'radial-gradient(68% 48% at 50% 6%, rgba(48, 152, 136, 0.19), transparent 70%)',
    customers: 'radial-gradient(64% 48% at 78% 16%, rgba(42, 138, 126, 0.18), transparent 68%)',
    contact: 'radial-gradient(66% 48% at 24% 14%, rgba(46, 150, 132, 0.19), transparent 68%)',
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background:
          'linear-gradient(155deg, #0b1114 0%, #0f191d 42%, #132126 74%, #0c1316 100%)',
      }}
    >
      {/* Directional studio illumination */}
      <div className="absolute inset-0 transition-opacity duration-500" style={{ background: topGlow[variant] }} />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 48% at 14% 88%, rgba(30, 96, 102, 0.20), transparent 68%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 42% at 88% 82%, rgba(255, 255, 255, 0.045), transparent 65%)',
        }}
      />

      {/* Crisp visible architectural grid & precision dots */}
      <div className="bg-arch-lines absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black_15%,transparent_95%)]" />
      <div className="bg-arch-dots absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_22%,transparent_80%)]" />
    </div>
  );
}
