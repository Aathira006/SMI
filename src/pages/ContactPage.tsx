import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY, ENQUIRY_SUBJECTS } from '../data/company';
import { FlipHeadline } from '../components/AnimatedText';
import { GlassCard } from '../components/GlassCard';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollReveal } from '../components/ScrollReveal';

interface FormState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7)
      next.phone = 'Enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.';
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (!form.message.trim()) next.message = 'Please enter your enquiry message.';
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreparedUrl(null);
      return;
    }

    const lines = [
      'Hello Sri Mugambigai Industries,',
      '',
      `Name: ${form.name.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Subject: ${form.subject.trim()}`,
      `Message: ${form.message.trim()}`,
    ];
    const url = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    setPreparedUrl(url);

    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      const el = document.createElement('textarea');
      el.value = COMPANY.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const update = (field: keyof FormState, val: string) => {
    setForm((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const inputClass =
    'w-full rounded-xl border border-white/15 bg-[#0f191d]/90 px-4 py-3 text-sm text-white placeholder:text-[#7a8f8a] outline-none transition-colors focus:border-[#32c99c]';

  return (
    <div className="relative z-10 mx-auto max-w-[1320px] px-5 pt-32 pb-8 sm:px-8 sm:pt-40">
      <div className="max-w-3xl">
        <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#2cc295]">
          Contact Us
        </p>
        <FlipHeadline
          lines={['Discuss your tooling or', 'component requirement.']}
          className="text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-white"
        />
        <p className="mt-5 max-w-2xl text-[15.5px] sm:text-[17px] leading-relaxed text-[#a8b3b0]">
          Reach out directly by phone or email, or submit the enquiry form below to open a pre-filled message in the company WhatsApp enquiry channel.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Smoked-Glass Enquiry Form */}
        <ScrollReveal className="lg:col-span-7">
          <GlassCard maxTilt={2} innerClassName="p-6 sm:p-9">
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <h2
                  className="text-xl font-semibold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Enquiry Form
                </h2>
                <p className="mt-1 text-xs text-[#8c9895]">
                  Pre-fills your enquiry in WhatsApp so you can review before sending.
                </p>
              </div>
              <MessageCircle className="h-5 w-5 shrink-0 text-[#2cc295]" />
            </div>

            {/* Quick subject selector controls */}
            <div className="mb-6">
              <p className="mb-2.5 text-xs font-medium text-[#8c9895]">Quick topic</p>
              <div className="flex flex-wrap gap-2">
                {ENQUIRY_SUBJECTS.map((topic) => {
                  const active = form.subject === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => update('subject', topic)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[#2cc295]/60 bg-[#2cc295]/15 text-white'
                          : 'border-white/10 bg-white/[0.03] text-[#a3afac] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-2 block text-xs font-medium text-[#b5c0bd]">
                    Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Full name"
                    autoComplete="name"
                    className={`${inputClass} ${errors.name ? 'border-rose-400/70' : ''}`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-300">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="c-phone" className="mb-2 block text-xs font-medium text-[#b5c0bd]">
                    Phone Number
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="Phone number"
                    autoComplete="tel"
                    className={`${inputClass} tabular-nums ${errors.phone ? 'border-rose-400/70' : ''}`}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-rose-300">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-email" className="mb-2 block text-xs font-medium text-[#b5c0bd]">
                    Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@company.com"
                    autoComplete="email"
                    className={`${inputClass} ${errors.email ? 'border-rose-400/70' : ''}`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-300">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="c-subject" className="mb-2 block text-xs font-medium text-[#b5c0bd]">
                    Subject
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => update('subject', e.target.value)}
                    placeholder="Enquiry subject"
                    className={`${inputClass} ${errors.subject ? 'border-rose-400/70' : ''}`}
                  />
                  {errors.subject && <p className="mt-1 text-xs text-rose-300">{errors.subject}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="c-message" className="mb-2 block text-xs font-medium text-[#b5c0bd]">
                  Message
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Share your component type, drawing reference, material, or quantity details..."
                  className={`${inputClass} resize-none ${errors.message ? 'border-rose-400/70' : ''}`}
                />
                {errors.message && <p className="mt-1 text-xs text-rose-300">{errors.message}</p>}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <MagneticButton type="submit" variant="primary" size="lg">
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </MagneticButton>
                <span className="text-xs text-[#8c9895]">
                  Company WhatsApp enquiry channel
                </span>
              </div>
            </form>

            <AnimatePresence>
              {preparedUrl && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#2cc295]/35 bg-[#0f241f]/70 p-4 text-xs text-[#e5f5f0]"
                >
                  <span>Your enquiry is prepared for review in WhatsApp.</span>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#5cd8b2] hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Open WhatsApp</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </ScrollReveal>

        {/* Direct Contact + Helpful Enquiry Checklist */}
        <ScrollReveal delay={0.08} className="lg:col-span-5 space-y-5">
          <GlassCard innerClassName="p-6 sm:p-8 divide-y divide-white/[0.08]">
            <div className="pb-6">
              <p className="mb-3 text-xs font-medium text-[#8c9895]">Phone</p>
              <div className="space-y-3">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-base font-medium text-[#f2f5f4] tabular-nums hover:border-[#2cc295]/45 hover:text-[#2cc295] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-[#2cc295]" />
                      <span>{phone.display}</span>
                    </span>
                    <span className="text-xs text-[#8c9895]">Call</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="py-6">
              <p className="mb-3 text-xs font-medium text-[#8c9895]">Email</p>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2.5 break-all text-sm font-medium text-[#f2f5f4] hover:text-[#2cc295] transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#2cc295]" />
                <span>{COMPANY.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/12 px-3 text-xs font-medium text-[#d4dddb] hover:border-[#2cc295]/50 hover:text-white cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2cc295]" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-6">
              <p className="mb-3 text-xs font-medium text-[#2cc295]">
                Helpful details to include
              </p>
              <ul className="space-y-2 text-sm text-[#9aa6a3]">
                <li>01 · Whether you need tool making, components, or both</li>
                <li>02 · Preferred material (plastic, Bakelite, or metal)</li>
                <li>03 · Reference to your customer drawing or sample</li>
                <li>04 · Estimated quantity or delivery requirement</li>
              </ul>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </div>
  );
}
