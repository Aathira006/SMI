import { ArrowRight, Layers, Wrench } from 'lucide-react';
import { CAPABILITIES, PageRoute } from '../data/company';
import { FlipHeadline } from '../components/AnimatedText';
import { GlassCard } from '../components/GlassCard';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollReveal, StaggerGroup, StaggerItem } from '../components/ScrollReveal';
import { ProductGallery } from '../components/ProductGallery';

interface ProductsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  return (
    <div className="relative z-10 mx-auto max-w-[1320px] px-5 pt-32 pb-8 sm:px-8 sm:pt-40">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
          Products &amp; Capabilities
        </p>
        <FlipHeadline
          lines={['What we build &', 'what we produce.']}
          className="text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white"
        />
        <p className="mt-6 max-w-2xl text-[15.5px] sm:text-[17px] leading-relaxed text-[#b2c2be]">
          Every tool and component is manufactured strictly according to customer drawings and requirements — including complex industrial specifications across plastics, Bakelite, and metal.
        </p>
      </div>

      {/* Tool Making — 4 Detailed Cards */}
      <section className="mt-16">
        <ScrollReveal>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end border-b border-white/[0.1] pb-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#32c99c]/30 bg-[#32c99c]/12 text-[#6ae0bb]">
                <Wrench className="h-5 w-5" />
              </div>
              <h2
                className="text-2xl sm:text-3xl font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {CAPABILITIES.toolMaking.title}
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#9eb0ac]">
              {CAPABILITIES.toolMaking.note}
            </p>
          </div>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.toolMaking.items.map((item, i) => (
            <StaggerItem key={item.name}>
              <GlassCard className="h-full" innerClassName="p-6 sm:p-7 h-full flex flex-col justify-between gap-5">
                <div>
                  <span className="text-xs font-medium text-[#32c99c] tabular-nums">
                    0{i + 1}
                  </span>
                  <h3
                    className="mt-3 text-lg font-semibold text-white leading-snug"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a3b4b0]">
                    {item.detail}
                  </p>
                </div>
                <p className="text-[11px] font-medium text-[#7e938e] border-t border-white/[0.1] pt-3">
                  Built to customer drawing
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Precision Components — 4 Detailed Cards */}
      <section className="mt-16 sm:mt-20">
        <ScrollReveal>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end border-b border-white/[0.1] pb-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/18 bg-white/[0.08] text-white">
                <Layers className="h-5 w-5" />
              </div>
              <h2
                className="text-2xl sm:text-3xl font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {CAPABILITIES.precisionComponents.title}
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#9eb0ac]">
              {CAPABILITIES.precisionComponents.note}
            </p>
          </div>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.precisionComponents.items.map((item, i) => (
            <StaggerItem key={item.name}>
              <GlassCard className="h-full" innerClassName="p-6 sm:p-7 h-full flex flex-col justify-between gap-5">
                <div>
                  <span className="text-xs font-medium text-[#98a9a5] tabular-nums">
                    0{i + 1}
                  </span>
                  <h3
                    className="mt-3 text-lg font-semibold text-white leading-snug"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a3b4b0]">
                    {item.detail}
                  </p>
                </div>
                <p className="text-[11px] font-medium text-[#7e938e] border-t border-white/[0.1] pt-3">
                  Custom manufacturing
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Interactive 10-Plate Product Gallery */}
      <section className="mt-20 border-t border-white/[0.1] pt-16">
        <ScrollReveal>
          <div className="mb-6 max-w-2xl">
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
              Supplied Catalogue
            </p>
            <h2
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Product Photographs
            </h2>
            <p className="mt-2 text-sm text-[#9eb0ac]">
              Actual photographs from our supplied 10-page product catalogue. Switch between the diagonal carousel and scroll stack, jump via the filmstrip, or click any photograph to inspect full size.
            </p>
          </div>
        </ScrollReveal>

        <ProductGallery />
      </section>

      {/* Closing CTA */}
      <ScrollReveal className="mt-16">
        <div className="glass-panel flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3
              className="text-xl sm:text-2xl font-semibold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Need components or tooling built to your drawing?
            </h3>
            <p className="mt-1.5 text-sm text-[#9eb0ac]">
              Share your requirement directly through our WhatsApp enquiry form.
            </p>
          </div>
          <MagneticButton variant="primary" size="lg" onClick={() => onNavigate('contact')}>
            <span>Request Quote / Enquiry</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </ScrollReveal>
    </div>
  );
}
