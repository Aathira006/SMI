import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = COMPANY.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer className="relative z-10 mt-20 border-t border-white/[0.1] bg-[#0d1518]/92 backdrop-blur-md">
      <div className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact & Addresses */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <img
                  src={COMPANY.logoPath}
                  alt={COMPANY.name}
                  className="logo-crisp h-7 w-7 object-contain"
                />
                <span
                  className="text-sm font-semibold text-[#f4f6f5]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {COMPANY.shortName}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                  {COMPANY.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="inline-flex items-center gap-1.5 text-[#d4dddb] tabular-nums hover:text-[#2cc295] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#2cc295]" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="inline-flex items-center gap-1.5 break-all text-[#d4dddb] hover:text-[#2cc295] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#2cc295]" />
                    <span>{COMPANY.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-md border border-white/12 px-2 py-0.5 text-[11px] font-medium text-[#c5d0cd] hover:border-[#2cc295]/50 hover:text-white cursor-pointer"
                  >
                    {copied ? <Check className="h-3 w-3 text-[#2cc295]" /> : <Copy className="h-3 w-3" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-xs font-medium text-[#8c9895] mb-1">Office Address</p>
                <p className="leading-relaxed text-[#cfd7d5]">{COMPANY.officeAddress}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#8c9895] mb-1">Company Address</p>
                <p className="leading-relaxed text-[#cfd7d5]">{COMPANY.companyAddress}</p>
              </div>
            </div>
          </div>

          {/* Google Maps — Company Address Only */}
          <div className="lg:col-span-5">
            <div className="mb-2.5 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#d4dddb]">
                <MapPin className="h-3.5 w-3.5 text-[#2cc295]" />
                <span>Company Location</span>
              </span>
              <a
                href={COMPANY.companyMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#8c9895] hover:text-[#2cc295] transition-colors"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#121618]">
              <iframe
                title="Sri Mugambigai Industries Company Location"
                src={COMPANY.companyMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-muted h-[150px] w-full border-0"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.07] pt-6 text-center text-xs text-[#7c8885] sm:flex-row sm:text-left">
          <p>© 2027 {COMPANY.footerCopyrightName}. All rights reserved.</p>
          <p>
            Developed by <span className="font-semibold tracking-wider text-[#dfe5e4]">{COMPANY.developerCredit}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
