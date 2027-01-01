import { useState } from 'react';
import { ArrowRight, CheckCircle2, Pause, Play } from 'lucide-react';
import {
  CUSTOMER_COMMITMENTS,
  CUSTOMERS,
  PageRoute,
  SUPPLY_STANDARDS,
} from '../data/company';
import { usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';
import { FlipHeadline } from '../components/AnimatedText';
import { GlassCard } from '../components/GlassCard';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollReveal, StaggerGroup, StaggerItem } from '../components/ScrollReveal';

interface CustomersPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function CustomersPage({ onNavigate }: CustomersPageProps) {
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const marqueeNames = [...CUSTOMERS, ...CUSTOMERS];

  return (
    <div className="relative z-10 mx-auto max-w-[1320px] px-5 pt-32 pb-8 sm:px-8 sm:pt-40">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
            Our Customers &amp; Supply Reach
          </p>
          <FlipHeadline
            lines={['Companies we supply', 'components to.']}
            className="text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white"
          />
          <p className="mt-5 max-w-2xl text-[15.5px] sm:text-[17px] leading-relaxed text-[#b2c2be]">
            We supply custom industrial components in plastics, Bakelite, metal press parts, CNC components, and deep drawn assemblies to industrial organisations. The customer names below represent companies we have supplied — the list may not be exhaustive.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume customer marquee' : 'Pause customer marquee'}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-white/16 bg-white/[0.04] px-3.5 text-xs font-medium text-[#e0ece9] hover:border-[#32c99c]/60 hover:text-white cursor-pointer"
        >
          {paused ? <Play className="h-3 w-3 text-[#32c99c]" /> : <Pause className="h-3 w-3 text-[#32c99c]" />}
          <span>{paused ? 'Resume' : 'Pause'}</span>
        </button>
      </div>

      {/* Typography Marquee */}
      <ScrollReveal className="mt-14 band-elevated py-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          className={`flex w-max items-center gap-14 sm:gap-20 pr-14 sm:pr-20 ${
            reducedMotion ? 'flex-wrap w-full gap-y-6 px-6' : 'animate-marquee-track'
          }`}
          style={
            reducedMotion ? undefined : { animationPlayState: paused ? 'paused' : 'running' }
          }
        >
          {marqueeNames.map((name, i) => (
            <div key={`${name}-${i}`} className="flex items-center gap-14 sm:gap-20 shrink-0">
              <span
                className="text-3xl sm:text-5xl font-semibold tracking-[0.08em] text-[#eff5f4] whitespace-nowrap"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {name}
              </span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#32c99c]" />
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Text-Only Sculptural Grid */}
      <StaggerGroup className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CUSTOMERS.map((name, idx) => (
          <StaggerItem key={name}>
            <GlassCard maxTilt={3.5} innerClassName="flex min-h-[172px] flex-col items-center justify-center p-8 text-center">
              <span className="mb-2.5 text-xs font-medium text-[#32c99c] tabular-nums">
                0{idx + 1} · Supplied Customer
              </span>
              <h2
                className="text-2xl sm:text-3xl font-semibold tracking-[0.09em] text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {name}
              </h2>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <p className="mt-6 text-center text-xs text-[#8ea19d]">
        Displayed as text only. This list may not be exhaustive.
      </p>

      {/* Detailed Supply Standards Section */}
      <section className="mt-20">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
              Supply Standards
            </p>
            <h2
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              What Companies Rely On When Sourcing From Us
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.12] bg-white/[0.1] sm:grid-cols-2">
          {SUPPLY_STANDARDS.map((item) => (
            <div key={item.index} className="bg-[#121c20] p-7 sm:p-8">
              <span className="text-xs font-medium text-[#32c99c] tabular-nums">
                {item.index}
              </span>
              <h3
                className="mt-3 text-lg font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a3b4b0]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Working Together — 3 Supporting Commitments */}
      <section className="mt-20">
        <ScrollReveal>
          <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
            Customer Support
          </p>
          <h2
            className="mb-8 text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Built for Long-Term Supply Relationships
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CUSTOMER_COMMITMENTS.map((item) => (
            <GlassCard key={item.title} className="h-full" innerClassName="p-7 h-full">
              <CheckCircle2 className="h-5 w-5 text-[#32c99c] mb-4" />
              <h3
                className="text-lg font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#a3b4b0]">
                {item.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Supply Enquiry CTA */}
      <ScrollReveal className="mt-14">
        <div className="glass-panel flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3
              className="text-xl sm:text-2xl font-semibold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Looking for a reliable component manufacturing supplier?
            </h3>
            <p className="mt-1.5 text-sm text-[#9eb0ac]">
              Connect with our team via phone, email, or our WhatsApp enquiry form.
            </p>
          </div>
          <MagneticButton variant="primary" size="lg" onClick={() => onNavigate('contact')}>
            <span>Start Supply Enquiry</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </ScrollReveal>
    </div>
  );
}
