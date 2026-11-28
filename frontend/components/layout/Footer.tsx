import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/ui/Container";
import { CLINIC_CONFIG } from "@/config/clinic";
import {
  FOOTER_LEGAL_LINKS,
  FOOTER_TREATMENT_LINKS,
  FOOTER_WELLNESS_LINKS,
} from "@/config/navigation";

const CURRENT_YEAR = 2025;

export function Footer() {
  const currentYear = CURRENT_YEAR;

  return (
    <footer className="w-full bg-[var(--color-navy)] pb-7 pt-16 text-white">
      <Container>
        <div className="grid grid-cols-1 gap-y-12 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8">
          {/* Brand & Doctor Summary */}
          <div className="flex flex-col items-start lg:col-span-4 lg:pr-8">
            <BrandMark variant="light" className="mb-4" />
            <p className="mb-5 font-[family-name:var(--font-playfair)] text-[19px] italic leading-snug text-[var(--color-clinical-blue)]">
              {CLINIC_CONFIG.brand.tagline}
            </p>

            <div className="mb-6 w-full rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-clinical-blue)]">
                {CLINIC_CONFIG.doctor.name}
              </p>
              <p className="mt-0.5 text-[13px] text-white/80">
                {CLINIC_CONFIG.doctor.credentials}
              </p>
              <p className="mt-2 font-[family-name:var(--font-manrope)] text-[11px] font-semibold uppercase tracking-[0.08em] text-white/65">
                {CLINIC_CONFIG.doctor.role}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={CLINIC_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${CLINIC_CONFIG.contact.instagramHandle} on Instagram`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[var(--color-clinical-blue)] transition-colors hover:bg-[var(--color-teal)] hover:text-white"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={CLINIC_CONFIG.contact.emailHref}
                aria-label={`Email ${CLINIC_CONFIG.contact.email}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[var(--color-clinical-blue)] transition-colors hover:bg-[var(--color-teal)] hover:text-white"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href={CLINIC_CONFIG.contact.phoneHref}
                aria-label={`Call ${CLINIC_CONFIG.contact.phoneDisplay}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[var(--color-clinical-blue)] transition-colors hover:bg-[var(--color-teal)] hover:text-white"
              >
                <Phone aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Treatments Column */}
          <div className="flex flex-col lg:col-span-2">
            <h3 className="mb-5 font-[family-name:var(--font-manrope)] text-[16px] font-semibold text-white">
              Treatments
            </h3>
            <ul className="space-y-3 text-[13px] text-white/75">
              {FOOTER_TREATMENT_LINKS.map((item) => (
                <li key={item.label}>
                  {item.isImplemented ? (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[var(--color-clinical-blue)]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      aria-disabled="true"
                      title="Planned for Phase 2"
                      className="cursor-not-allowed text-white/55"
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Wellness & Resources Column */}
          <div className="flex flex-col lg:col-span-2">
            <h3 className="mb-5 font-[family-name:var(--font-manrope)] text-[16px] font-semibold text-white">
              Wellness &amp; Care
            </h3>
            <ul className="space-y-3 text-[13px] text-white/75">
              {FOOTER_WELLNESS_LINKS.map((item) => (
                <li key={item.label}>
                  {item.isImplemented ? (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[var(--color-clinical-blue)]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      aria-disabled="true"
                      title="Planned for Phase 2"
                      className="cursor-not-allowed text-white/55"
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Contact & Location Column */}
          <div className="flex flex-col lg:col-span-4">
            <h3 className="mb-5 font-[family-name:var(--font-manrope)] text-[16px] font-semibold text-white">
              Clinic &amp; Contact
            </h3>
            <div className="space-y-4 text-[13px] text-white/80">
              <div className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-clinical-blue)]"
                />
                <div>
                  <span>{CLINIC_CONFIG.location.fullAddress}</span>
                  <span className="mt-0.5 block text-white/55">
                    {CLINIC_CONFIG.location.landmark}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--color-clinical-blue)]"
                />
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {CLINIC_CONFIG.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--color-clinical-blue)]"
                />
                <a
                  href={CLINIC_CONFIG.contact.emailHref}
                  className="transition-colors hover:text-white"
                >
                  {CLINIC_CONFIG.contact.email}
                </a>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-3.5 text-[12px] text-white/75">
                <p className="font-[family-name:var(--font-manrope)] font-semibold text-[var(--color-clinical-blue)]">
                  {CLINIC_CONFIG.location.consultationModes}
                </p>
                <div className="mt-2 space-y-1 text-white/65">
                  <p>{CLINIC_CONFIG.hours.weekdaysDisplay}</p>
                  <p>{CLINIC_CONFIG.hours.sundayDisplay}</p>
                  <p className="mt-1.5 italic opacity-75">
                    {CLINIC_CONFIG.hours.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[12px] text-white/65 md:flex-row">
          <p>
            © {currentYear} {CLINIC_CONFIG.brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 font-[family-name:var(--font-manrope)] font-medium">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <span
                key={item.label}
                aria-disabled="true"
                title="Planned for Phase 2"
                className="cursor-not-allowed text-white/55"
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
