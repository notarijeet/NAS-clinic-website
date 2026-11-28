import { Calendar, MessageCircle } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";

const BOOKING_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hello, I would like to book a consultation at NAS Homoeopathy & Aesthetic Clinic."
);
const WHATSAPP_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hello NAS Clinic, I have a question about your treatments."
);

export function AppointmentCTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative w-full overflow-hidden bg-[var(--color-navy)] py-20"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_120%,rgba(15,143,141,0.18),transparent)]"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <AnimatedReveal>
            <span className="mb-5 block font-[family-name:var(--font-manrope)] text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-clinical-blue)]">
              Begin Your Healing
            </span>
          </AnimatedReveal>

          <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
            <h2
              id="cta-heading"
              className="mb-6 font-[family-name:var(--font-playfair)] text-[32px] font-normal leading-tight tracking-tight text-white sm:text-[40px] lg:text-[50px]"
            >
              Your Journey to{" "}
              <span className="italic font-normal text-[var(--color-clinical-blue)]">
                Personalised Care
              </span>{" "}
              Starts Here.
            </h2>
          </AnimatedReveal>

          <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
            <p className="mx-auto mb-10 max-w-2xl text-[17px] leading-relaxed text-white/75">
              Experience physician-guided care that honours your body&apos;s
              intrinsic intelligence. Schedule your consultation at our
              Coimbatore sanctuary or connect online.
            </p>
          </AnimatedReveal>

          <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 3}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <PrimaryButton
                href={BOOKING_URL}
                external
                size="lg"
                rightIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                className="bg-[var(--color-teal)] hover:bg-[var(--color-teal-dark)] shadow-[0_4px_24px_rgba(15,143,141,0.4)]"
              >
                Book Your Consultation
              </PrimaryButton>

              <SecondaryButton
                href={WHATSAPP_URL}
                external
                size="lg"
                leftIcon={
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                }
                className="border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                WhatsApp Us
              </SecondaryButton>
            </div>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  );
}
