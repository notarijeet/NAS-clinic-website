"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  Calendar,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useRef } from "react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const BOOKING_WHATSAPP_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hello, I would like to book a consultation at NAS Homoeopathy & Aesthetic Clinic."
);

const ENQUIRY_WHATSAPP_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hello NAS Clinic, I have a question about your treatments and consultations."
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-[var(--color-surface-ivory)] pb-12 pt-8 sm:pt-12 lg:pb-16 lg:pt-14"
    >
      <Container>
        <div className="grid min-h-[calc(86vh-80px)] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-7 lg:pr-8">
            <AnimatedReveal delay={0}>
              <SectionLabel withDot className="mb-6">
                Personalised Care. Holistic Wellness.
              </SectionLabel>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
              <EditorialHeading
                as="h1"
                size="hero"
                className="mb-6 text-[var(--color-navy-deep)]"
              >
                <span id="hero-heading" className="block">
                  <span className="italic font-normal">Holistic Healing</span>{" "}
                  Meets
                  <br className="hidden sm:inline" />{" "}
                  <span className="italic font-normal text-[var(--color-teal-dark)]">
                    Modern Aesthetics.
                  </span>
                </span>
              </EditorialHeading>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
              <p className="mb-8 max-w-xl text-[17px] leading-[1.65] text-[var(--color-muted)] sm:text-[18px]">
                Discover personalised homoeopathy consultations, modern aesthetic
                treatments and holistic wellness care at NAS Clinic.
              </p>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 3}>
              <div className="mb-9 flex flex-wrap items-center gap-4">
                <PrimaryButton
                  href={BOOKING_WHATSAPP_URL}
                  external
                  size="lg"
                  rightIcon={<Calendar aria-hidden="true" className="h-4 w-4" />}
                >
                  Book Your Consultation
                </PrimaryButton>

                <SecondaryButton
                  href={ENQUIRY_WHATSAPP_URL}
                  external
                  size="lg"
                  leftIcon={
                    <MessageCircle
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--color-teal)]"
                    />
                  }
                >
                  WhatsApp Us
                </SecondaryButton>
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 4}>
              <div className="inline-flex max-w-fit items-center gap-2.5 rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-4 py-2.5">
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--color-teal)]"
                />
                <span className="text-[13px] font-medium text-[var(--color-muted)]">
                  {CLINIC_CONFIG.location.shortAddress} ·{" "}
                  {CLINIC_CONFIG.location.consultationModes}
                </span>
              </div>
            </AnimatedReveal>
          </div>

          {/* Right Editorial Imagery Column */}
          <div className="relative lg:col-span-5">
            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 1.5} yOffset={22}>
              <div className="relative mx-auto max-w-[480px] lg:max-w-none">
                <motion.div
                  style={prefersReducedMotion ? undefined : { y: imageY }}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-container)] shadow-[var(--shadow-whisper)]"
                >
                  <Image
                    src="/images/hero-clinic-placeholder.svg"
                    alt="Placeholder for NAS Homoeopathy & Aesthetic Clinic sanctuary photograph in R.S. Puram, Coimbatore"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    data-placeholder="true"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-navy-deep)]/20 via-transparent to-transparent"
                  />
                </motion.div>

                {/* Micro-Detail Card 1 */}
                <div className="absolute -right-3 -top-5 hidden max-w-[215px] rounded-xl border border-[var(--color-border-hairline)] bg-white/95 p-4 shadow-[var(--shadow-whisper)] backdrop-blur-md sm:block lg:-right-5">
                  <div className="mb-1.5 flex items-center gap-2">
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--color-teal)]"
                    />
                    <span className="font-[family-name:var(--font-manrope)] text-[12px] font-bold text-[var(--color-navy)]">
                      Doctor-Led
                    </span>
                  </div>
                  <p className="text-[12px] leading-snug text-[var(--color-muted)]">
                    Every protocol individually formulated by{" "}
                    {CLINIC_CONFIG.doctor.name}.
                  </p>
                </div>

                {/* Micro-Detail Card 2 */}
                <div className="absolute -bottom-6 -left-3 max-w-[240px] rounded-xl border border-[var(--color-border-hairline)] bg-white/95 p-4 shadow-[var(--shadow-whisper)] backdrop-blur-md sm:-left-6">
                  <div className="mb-1.5 flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                      <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                    </div>
                    <span className="font-[family-name:var(--font-manrope)] text-[12px] font-bold text-[var(--color-navy)]">
                      Botanical Precision
                    </span>
                  </div>
                  <p className="text-[12px] leading-snug text-[var(--color-muted)]">
                    Classical homoeopathy paired with modern clinical aesthetics.
                  </p>
                </div>
              </div>
            </AnimatedReveal>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="mt-12 flex items-center justify-center gap-2 text-[var(--color-muted)]/75 lg:mt-10">
          <ArrowDown
            aria-hidden="true"
            className="h-4 w-4 motion-safe:animate-bounce"
          />
          <span className="font-[family-name:var(--font-manrope)] text-[11px] font-semibold uppercase tracking-[0.16em]">
            Scroll to explore
          </span>
        </div>
      </Container>
    </section>
  );
}
