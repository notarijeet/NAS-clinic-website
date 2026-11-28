import { Mail, MapPin, Phone } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { PrimaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    label: "Address",
    value: CLINIC_CONFIG.location.fullAddress,
    href: "https://maps.google.com/?q=RS+Puram+Coimbatore",
  },
  {
    icon: Phone,
    label: "Phone & WhatsApp",
    value: CLINIC_CONFIG.contact.phoneDisplay,
    href: CLINIC_CONFIG.contact.phoneHref,
  },
  {
    icon: Mail,
    label: "Email & Social",
    value: `${CLINIC_CONFIG.contact.email} · ${CLINIC_CONFIG.contact.instagramHandle}`,
    href: CLINIC_CONFIG.contact.emailHref,
  },
];

export function ContactSection() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="w-full bg-[var(--color-surface-ivory)] py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Contact Info Card */}
          <AnimatedReveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-border-hairline)] bg-white p-8 shadow-sm lg:p-10">
              <div>
                <SectionLabel className="mb-3">Find Us</SectionLabel>
                <EditorialHeading as="h2" id="contact-heading" className="mb-7">
                  Our Coimbatore{" "}
                  <span className="italic font-normal">Sanctuary.</span>
                </EditorialHeading>

                <div className="space-y-6">
                  {CONTACT_ITEMS.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <item.icon
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-teal)]"
                      />
                      <div>
                        <h3 className="font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-navy)]">
                          {item.label}
                        </h3>
                        <p className="mt-0.5 text-[14px] leading-relaxed text-[var(--color-muted)]">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}

                  {/* Hours placeholder */}
                  <div className="rounded-lg bg-[var(--color-surface-low)] p-4">
                    <p className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                      Clinic Hours (to be confirmed)
                    </p>
                    <p className="mt-1.5 text-[13px] text-[var(--color-muted)]">
                      Monday – Saturday · In-Clinic &amp; Online Consultations
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--color-border-hairline)] pt-7">
                <PrimaryButton
                  href="https://maps.google.com/?q=RS+Puram+Coimbatore"
                  external
                  size="md"
                >
                  Get Directions
                </PrimaryButton>
              </div>
            </div>
          </AnimatedReveal>

          {/* Map Placeholder */}
          <AnimatedReveal
            delay={THEME_CONFIG.motion.staggerDelay}
            className="lg:col-span-7"
          >
            <div className="relative min-h-[400px] overflow-hidden rounded-2xl bg-[var(--color-surface-container)] shadow-sm lg:h-full">
              <div className="flex h-full min-h-[400px] w-full items-center justify-center bg-gradient-to-br from-[var(--color-clinical-blue)]/30 to-[var(--color-warm-beige)]">
                <div className="text-center">
                  <MapPin
                    aria-hidden="true"
                    className="mx-auto mb-3 h-10 w-10 text-[var(--color-teal)]"
                  />
                  <p className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                    Google Maps embed placeholder
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--color-muted)]">
                    NAS Clinic · R.S. Puram, Coimbatore
                  </p>
                </div>
              </div>

              {/* Map Location Badge */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-[var(--color-border-hairline)] bg-white/95 p-4 shadow-[var(--shadow-whisper)] backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-teal)] text-white">
                    <MapPin aria-hidden="true" className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-manrope)] text-[13px] font-bold text-[var(--color-navy)]">
                      NAS Clinic, R.S. Puram
                    </p>
                    <p className="text-[12px] text-[var(--color-muted)]">
                      {CLINIC_CONFIG.location.consultationModes}
                    </p>
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?q=RS+Puram+Coimbatore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden font-[family-name:var(--font-manrope)] text-[12px] font-bold text-[var(--color-teal)] hover:underline sm:inline"
                >
                  View Map
                </a>
              </div>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  );
}
