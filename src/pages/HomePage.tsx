import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import {
  COMPANY,
  COMPONENT_FORMATS,
  HOME_HIGHLIGHTS,
  PageRoute,
} from '../data/company';
import { usePrefersReducedMotion } from '../hooks/useIsDesktopFinePointer';
import { FlipHeadline, RollingNumber } from '../components/AnimatedText';
import { CircularReveal } from '../components/CircularReveal';
import { GlassCard } from '../components/GlassCard';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollReveal, StaggerGroup, StaggerItem } from '../components/ScrollReveal';
import { CapabilityMarquee } from '../components/CapabilityMarquee';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <div className="relative z-10">
      {/* 1. FULL-BLEED CINEMATIC HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-32 sm:pb-12"
      >
        <motion.div
          aria-hidden="true"
          style={reducedMotion ? undefined : { y: bgY }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src={COMPANY.heroBgPath}
            alt=""
            className="h-full w-full object-cover object-[74%_center] sm:object-center opacity-90"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(11, 18, 21, 0.94) 0%, rgba(12, 21, 25, 0.76) 44%, rgba(12, 22, 26, 0.28) 76%, rgba(11, 18, 21, 0.48) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, #0c1215 0%, rgba(12, 18, 21, 0.42) 22%, transparent 56%, rgba(12, 18, 21, 0.56) 100%)',
            }}
          />
        </motion.div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 sm:px-8">
          <div className="max-w-2xl">
            <motion.p
              initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]"
            >
              Industrial Component Manufacturing · Chennai
            </motion.p>

            <FlipHeadline
              lines={['Precision components.', 'Built to your drawing.']}
              delayStart={0.04}
              className="text-[clamp(2.5rem,5.4vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white"
            />

            <motion.p
              initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-6 max-w-xl text-[15.5px] sm:text-[17px] leading-relaxed text-[#c6d3d0]"
            >
              {COMPANY.description}
            </motion.p>

            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton variant="primary" size="lg" onClick={() => onNavigate('products')}>
                <span>Explore Products &amp; Capabilities</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton variant="glass" size="lg" onClick={() => onNavigate('contact')}>
                <span>Request an Enquiry</span>
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        {/* Hero Bottom Scale Strip (3 Confirmed Metrics) with Circular Reveal */}
        <div className="relative z-10 mx-auto mt-12 w-full max-w-[1320px] px-5 sm:px-8">
          <CircularReveal
            label="Reveal custom manufacturing note"
            className="glass-panel rounded-2xl"
            revealedContent={
              <div className="flex h-full w-full flex-col justify-center gap-1 bg-gradient-to-r from-[#13322c]/95 to-[#162a2e]/95 px-7 py-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-medium text-[#effaf6]">
                  Manufacturing industrial components strictly to customer drawings &amp; requirements.
                </p>
                <span className="text-xs text-[#6ae0bb] whitespace-nowrap">
                  Tirumudivakkam, Chennai
                </span>
              </div>
            }
          >
            <div className="grid grid-cols-1 divide-y divide-white/[0.1] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-5 sm:px-8 sm:py-6">
                <RollingNumber
                  value={COMPANY.experienceYears}
                  suffix="+"
                  delay={0.45}
                  className="text-3xl sm:text-4xl font-semibold text-white"
                />
                <p className="mt-1.5 text-xs text-[#98a9a5]">Years of Experience</p>
              </div>
              <div className="p-5 sm:px-8 sm:py-6">
                <RollingNumber
                  value={COMPANY.employeesCount}
                  suffix="+"
                  delay={0.55}
                  className="text-3xl sm:text-4xl font-semibold text-white"
                />
                <p className="mt-1.5 text-xs text-[#98a9a5]">Employees</p>
              </div>
              <div className="p-5 sm:px-8 sm:py-6">
                <RollingNumber
                  value={8}
                  delay={0.62}
                  className="text-3xl sm:text-4xl font-semibold text-white"
                />
                <p className="mt-1.5 text-xs text-[#98a9a5]">Tooling &amp; Component Disciplines</p>
              </div>
            </div>
          </CircularReveal>
        </div>
      </section>

      {/* 2. CAPABILITY MARQUEE */}
      <CapabilityMarquee />

      {/* 3. HOME-EXCLUSIVE EDITORIAL MANIFESTO — Why Engineering Teams Rely on Precision */}
      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <ScrollReveal className="lg:col-span-5">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
              Engineering Approach
            </p>
            <h2
              className="text-[clamp(1.95rem,3.6vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Built for fit, repeatability, and demanding assemblies.
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-[#b2c2be]">
              Industrial buyers need parts that match drawings cleanly the first time — and on every run that follows. By uniting tooling know-how with plastic, Bakelite, and metal production, we help teams reduce sourcing friction and keep schedules moving.
            </p>
          </ScrollReveal>

          <StaggerGroup className="lg:col-span-7 space-y-4">
            {HOME_HIGHLIGHTS.map((item) => (
              <StaggerItem key={item.index}>
                <GlassCard innerClassName="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                  <span className="text-sm font-semibold text-[#32c99c] tabular-nums shrink-0 mt-0.5">
                    {item.index}
                  </span>
                  <div>
                    <h3
                      className="text-lg sm:text-xl font-semibold text-white"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#a3b4b0]">
                      {item.description}
                    </p>
                  </div>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 4. COMPONENT FORMATS & GEOMETRIES — Home-Exclusive Visual Overview */}
      <section className="band-elevated py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
                  Manufacturing Range
                </p>
                <h2
                  className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold tracking-[-0.02em] text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Component Geometries We Support
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#9eb0ac]">
                  From stamped plates and drawn shells to CNC machined collars and moulded insulating parts — produced exclusively against your technical drawings.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#d8e5e2] hover:text-[#6ae0bb] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open Products &amp; Gallery</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </ScrollReveal>

          <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPONENT_FORMATS.map((fmt, idx) => (
              <StaggerItem key={fmt.title}>
                <GlassCard
                  onClick={() => onNavigate('products')}
                  className="h-full"
                  innerClassName="p-6 sm:p-7 h-full flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#32c99c] tabular-nums">0{idx + 1}</span>
                      <span className="text-[#8ea19d]">{fmt.tag}</span>
                    </div>
                    <h3
                      className="mt-4 text-lg font-semibold leading-snug text-white"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {fmt.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9eb0ac]">
                      {fmt.note}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#d5e2df] group-hover:text-[#6ae0bb] transition-colors">
                    <span>Explore capabilities</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. CLOSING INDUSTRIAL ENQUIRY BANNER */}
      <section className="mx-auto max-w-[1320px] px-5 pt-20 pb-6 sm:px-8">
        <ScrollReveal>
          <div className="glass-panel rounded-2xl p-8 sm:p-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
                Ready to Discuss a Drawing?
              </p>
              <h2
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Speak directly with our manufacturing team in Chennai.
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#a3b4b0]">
                Send your requirement through WhatsApp, call us directly, or write to our official email for prompt coordination.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <MagneticButton variant="primary" size="lg" onClick={() => onNavigate('contact')}>
                <span>Send Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton variant="glass" size="lg" href={`tel:${COMPANY.phones[0].tel}`}>
                <Phone className="h-4 w-4 text-[#32c99c]" />
                <span className="tabular-nums">{COMPANY.phones[0].display}</span>
              </MagneticButton>
              <MagneticButton variant="ghost" size="lg" href={`mailto:${COMPANY.email}`}>
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </MagneticButton>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
