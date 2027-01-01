import { ArrowRight } from 'lucide-react';
import {
  COMPANY,
  MATERIAL_DOMAINS,
  PageRoute,
  TRUST_PILLARS,
  WORKFLOW_STEPS,
} from '../data/company';
import { FlipHeadline, RollingNumber } from '../components/AnimatedText';
import { GlassCard } from '../components/GlassCard';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollReveal, StaggerGroup, StaggerItem } from '../components/ScrollReveal';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="relative z-10 mx-auto max-w-[1320px] px-5 pt-32 pb-8 sm:px-8 sm:pt-40">
      {/* 1. Company Introduction */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-end">
        <div className="lg:col-span-8">
          <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
            About Our Company
          </p>
          <FlipHeadline
            lines={['Over 30 years of', 'how we build things right.']}
            className="text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white"
          />
          <p className="mt-6 max-w-2xl text-[15.5px] sm:text-[17px] leading-relaxed text-[#b2c2be]">
            {COMPANY.description} Operating from Chennai, Tamil Nadu, Sri Mugambigai Industries supports industrial customers through practical engineering execution, steady operations, and direct management involvement.
          </p>
        </div>

        <div className="lg:col-span-4 flex lg:justify-end">
          <div className="glass-panel inline-flex items-center gap-4 rounded-2xl px-5 py-4">
            <img
              src={COMPANY.logoPath}
              alt={COMPANY.name}
              className="logo-crisp h-12 w-12 object-contain"
            />
            <div>
              <p className="text-sm font-semibold text-white">{COMPANY.shortName}</p>
              <p className="text-xs text-[#98a9a5]">Tirumudivakkam, Chennai</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Scale Metrics */}
      <ScrollReveal className="mt-14">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <GlassCard innerClassName="p-6 sm:p-7">
            <RollingNumber
              value={COMPANY.experienceYears}
              suffix="+"
              className="text-4xl sm:text-5xl font-semibold text-white"
            />
            <p className="mt-2.5 text-sm font-medium text-[#e8f0ee]">Years of Experience</p>
            <p className="mt-1 text-xs text-[#98a9a5]">Over three decades in manufacturing.</p>
          </GlassCard>

          <GlassCard innerClassName="p-6 sm:p-7">
            <RollingNumber
              value={COMPANY.employeesCount}
              suffix="+"
              className="text-4xl sm:text-5xl font-semibold text-white"
            />
            <p className="mt-2.5 text-sm font-medium text-[#e8f0ee]">Employees</p>
            <p className="mt-1 text-xs text-[#98a9a5]">Dedicated manufacturing &amp; coordination team.</p>
          </GlassCard>

          <GlassCard innerClassName="p-6 sm:p-7">
            <RollingNumber value={4} className="text-4xl sm:text-5xl font-semibold text-white" />
            <p className="mt-2.5 text-sm font-medium text-[#e8f0ee]">Tool Making Lines</p>
            <p className="mt-1 text-xs text-[#98a9a5]">Press, plastic, Bakelite &amp; deep draw tools.</p>
          </GlassCard>

          <GlassCard innerClassName="p-6 sm:p-7">
            <RollingNumber value={4} className="text-4xl sm:text-5xl font-semibold text-white" />
            <p className="mt-2.5 text-sm font-medium text-[#e8f0ee]">Component Lines</p>
            <p className="mt-1 text-xs text-[#98a9a5]">Press, plastic, CNC &amp; deep draw parts.</p>
          </GlassCard>
        </div>
      </ScrollReveal>

      {/* 3. HOW WE DO THINGS — 4-Step Process */}
      <section className="mt-20">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
              How We Do Things
            </p>
            <h2
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              From customer drawing to finished component
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#9eb0ac]">
              Every job follows a structured, transparent sequence so drawings, tooling, and output stay closely aligned.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <GlassCard key={item.step} className="h-full" innerClassName="p-6 sm:p-7 h-full">
              <span className="text-xs font-semibold tracking-[0.08em] text-[#32c99c] tabular-nums">
                Step {item.step}
              </span>
              <h3
                className="mt-4 text-lg font-semibold text-white leading-snug"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9eb0ac]">
                {item.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 4. Materials & Scope */}
      <section className="mt-20">
        <ScrollReveal>
          <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
            Core Focus
          </p>
          <h2
            className="mb-10 text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Materials &amp; Engineering Scope
          </h2>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {MATERIAL_DOMAINS.map((domain) => (
            <StaggerItem key={domain.index}>
              <GlassCard className="h-full" innerClassName="p-7 h-full">
                <span className="text-xs font-medium text-[#32c99c] tabular-nums">
                  {domain.index}
                </span>
                <h3
                  className="mt-3 text-xl font-semibold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {domain.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a3b4b0]">
                  {domain.summary}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* 5. Working Principles */}
      <section className="mt-20">
        <ScrollReveal>
          <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
            Operational Trust
          </p>
          <h2
            className="mb-8 text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Principles That Guide Our Work
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.12] bg-white/[0.1] md:grid-cols-2">
          {TRUST_PILLARS.map((p) => (
            <div key={p.index} className="bg-[#121c20] p-7 sm:p-8">
              <span className="text-xs font-medium text-[#32c99c] tabular-nums">{p.index}</span>
              <h3
                className="mt-2.5 text-lg font-semibold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9eb0ac]">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Leadership & Stewardship */}
      <section className="mt-20">
        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#6ae0bb]">
              Leadership
            </p>
            <h2
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              People Behind the Company
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#9eb0ac]">
              Steady stewardship from founding leadership through current management keeps accountability direct.
            </p>
          </div>
        </ScrollReveal>

        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {COMPANY.management.map((person, idx) => (
            <StaggerItem key={person.role}>
              <GlassCard className="h-full" innerClassName="p-7 sm:p-8 h-full flex flex-col justify-between gap-4">
                <div>
                  <span className="text-xs font-medium text-[#32c99c] tabular-nums">
                    0{idx + 1} · {person.role}
                  </span>
                  <h3
                    className="mt-3 text-xl sm:text-2xl font-semibold text-white leading-snug"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {person.name}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#a3b4b0] border-t border-white/[0.1] pt-4">
                  {person.note}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Closing CTA */}
      <ScrollReveal className="mt-14">
        <div className="glass-panel flex flex-col items-start justify-between gap-5 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <h3
              className="text-xl font-semibold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Explore our full capabilities &amp; product photographs
            </h3>
            <p className="mt-1 text-sm text-[#9eb0ac]">
              See the tool making lines, precision components, and 10 real catalogue photographs.
            </p>
          </div>
          <MagneticButton variant="primary" onClick={() => onNavigate('products')}>
            <span>Products &amp; Capabilities</span>
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </ScrollReveal>
    </div>
  );
}
