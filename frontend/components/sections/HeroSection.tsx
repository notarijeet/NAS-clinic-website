"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SecondaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { CLINIC_CONFIG } from "@/config/clinic";
import { THEME_CONFIG } from "@/config/theme";
import { useReducedMotion } from "@/hooks/useReducedMotion";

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

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const portraitX = useSpring(rawMouseX, { stiffness: 120, damping: 24 });
  const portraitY = useSpring(rawMouseY, { stiffness: 120, damping: 24 });
  const glowX = useTransform(portraitX, (v) => -v * 0.7);
  const glowY = useTransform(portraitY, (v) => -v * 0.7);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const desktopQuery = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    if (!desktopQuery.matches) return;

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    function handleMouseMove(e: MouseEvent) {
      if (!sectionEl) return;
      const rect = sectionEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      rawMouseX.set(nx * 10);
      rawMouseY.set(ny * 8);
    }

    function handleMouseLeave() {
      rawMouseX.set(0);
      rawMouseY.set(0);
    }

    sectionEl.addEventListener("mousemove", handleMouseMove, { passive: true });
    sectionEl.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      sectionEl.removeEventListener("mousemove", handleMouseMove);
      sectionEl.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion, rawMouseX, rawMouseY]);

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
            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay} inView={false}>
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

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2} inView={false}>
              <p className="mb-8 max-w-xl text-[17px] leading-[1.65] text-[var(--color-muted)] sm:text-[18px]">
                Discover personalised homoeopathy consultations, modern aesthetic
                treatments and holistic wellness care at NAS Clinic.
              </p>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 3} inView={false}>
              <div className="flex flex-wrap items-center gap-4">
                <SecondaryButton
                  href={ENQUIRY_WHATSAPP_URL}
                  external
                  size="lg"
                  leftIcon={
                    <WhatsAppIcon
                      aria-hidden="true"
                      gradient
                      className="h-5 w-5"
                    />
                  }
                >
                  WhatsApp Us
                </SecondaryButton>
              </div>
            </AnimatedReveal>
          </div>

          {/* Right Editorial Imagery Column — Doctor Mockup */}
          <div className="relative lg:col-span-5">
            <AnimatedReveal
              delay={THEME_CONFIG.motion.staggerDelay * 1.5}
              yOffset={22}
              inView={false}
            >
              <div className="relative mx-auto max-w-[460px] lg:max-w-none">
                {/* Soft teal glow behind the figure with ambient breathing pulse */}
                <motion.div
                  aria-hidden="true"
                  style={prefersReducedMotion ? undefined : { x: glowX, y: glowY }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[85%] rounded-[40%_40%_0_0] bg-gradient-to-t from-[var(--color-clinical-blue)]/80 to-[var(--color-teal)]/25 blur-3xl will-change-transform"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          scale: [1, 1.08, 1],
                          opacity: [0.55, 0.8, 0.55],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                />

                <motion.div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { x: portraitX, y: imageY }
                  }
                  className="relative w-full"
                >
                  <motion.div
                    style={prefersReducedMotion ? undefined : { y: portraitY }}
                  >
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              y: [0, -6, 0],
                            }
                      }
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : {
                              duration: 5,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                      }
                    >
                      <Image
                        src="/images/dr-alfia-mockup.png"
                        alt={`${CLINIC_CONFIG.doctor.name} — ${CLINIC_CONFIG.doctor.role} at NAS Homoeopathy & Aesthetic Clinic, Coimbatore`}
                        width={780}
                        height={960}
                        priority
                        sizes="(max-width: 1024px) 90vw, 42vw"
                        className="relative z-10 w-full drop-shadow-[0_24px_48px_rgba(10,37,64,0.14)]"
                      />
                    </motion.div>
                  </motion.div>
                </motion.div>


              </div>
            </AnimatedReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
