import Image from "next/image";
import { Stethoscope, Sparkles } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";

const SPECIALTIES = [
  {
    icon: Stethoscope,
    title: "Constitutional Homoeopathy",
    description: "Uncovering subtle metabolic roots of chronic symptoms.",
  },
  {
    icon: Sparkles,
    title: "Advanced Clinical Cosmetology",
    description: "Non-invasive aesthetic interventions with zero downtime.",
  },
];

const BOOKING_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hello, I would like to book a consultation with Dr. Alfia at NAS Clinic."
);

export function DoctorSection() {
  return (
    <section
      aria-labelledby="doctor-heading"
      className="w-full bg-[var(--color-surface-low)] py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Doctor Portrait */}
          <div className="relative lg:col-span-5">
            <AnimatedReveal yOffset={22}>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-gradient-to-b from-[var(--color-warm-beige)] to-[var(--color-clinical-blue)]/40">
                <Image
                  src="/images/dr-alfia-portrait.webp"
                  alt={`${CLINIC_CONFIG.doctor.name} — ${CLINIC_CONFIG.doctor.role} at ${CLINIC_CONFIG.brand.name}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-navy-deep)]/20 via-transparent to-transparent"
                />
              </div>

              {/* Credential Badge */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-[var(--color-border-hairline)] bg-white/95 p-4 backdrop-blur-md shadow-[var(--shadow-whisper)]">
                <div>
                  <span className="block font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-teal-dark)]">
                    Registered Practitioner
                  </span>
                  <span className="block text-[13px] text-[var(--color-muted)]">
                    BHMS · PGDCC · C.Derm.
                  </span>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </AnimatedReveal>
          </div>

          {/* Biography */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <AnimatedReveal>
              <SectionLabel className="mb-3">Meet Your Doctor</SectionLabel>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
              <EditorialHeading as="h2" id="doctor-heading" className="mb-3">
                Care That Begins With{" "}
                <span className="italic font-normal">Understanding.</span>
              </EditorialHeading>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
              <div className="mb-2 flex items-center gap-3">
                <span className="font-[family-name:var(--font-playfair)] text-[22px] font-medium text-[var(--color-navy)]">
                  {CLINIC_CONFIG.doctor.name}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--color-outline)]"
                />
                <span className="font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-teal-dark)]">
                  {CLINIC_CONFIG.doctor.credentials}
                </span>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 3}>
              <div className="mb-7 mt-5 space-y-4 text-[17px] leading-relaxed text-[var(--color-muted)]">
                <p>
                  &ldquo;True clinical healing does not begin with a prescription
                  or a laser protocol — it begins with listening. Every patient
                  arrives with a unique physiological constitution, environmental
                  history, and emotional blueprint.&rdquo;
                </p>
                <p>
                  Holding dual postgraduate mastery in Clinical Cosmetology &amp;
                  Dermatology alongside classical Homoeopathic medicine, Dr. Alfia
                  uniquely resolves complex dermatological and metabolic concerns
                  from both the cellular and root-constitutional dimension.
                </p>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 4}>
              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SPECIALTIES.map((spec) => (
                  <div
                    key={spec.title}
                    className="flex items-start gap-3 rounded-xl border border-[var(--color-border-hairline)] bg-white p-4"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                      <spec.icon aria-hidden="true" className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block font-[family-name:var(--font-manrope)] text-[13px] font-semibold text-[var(--color-navy)]">
                        {spec.title}
                      </span>
                      <span className="text-[13px] text-[var(--color-muted)]">
                        {spec.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 5}>
              <div className="flex flex-wrap items-center gap-4">
                <PrimaryButton href="/doctor" size="md">
                  Meet Dr. Alfia
                </PrimaryButton>
                <SecondaryButton href={BOOKING_URL} external size="md">
                  Book a Consultation
                </SecondaryButton>
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
