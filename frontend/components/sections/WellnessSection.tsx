import { CheckCircle, Heart, Leaf } from "lucide-react";
import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { THEME_CONFIG } from "@/config/theme";

const PROGRAMS = [
  {
    icon: Leaf,
    title: "Online Thyroid Wellness Program",
    description:
      "Root-cause homoeopathic management paired with endocrine-friendly nutrition.",
  },
  {
    icon: Heart,
    title: "Women's Hormonal Consultations",
    description:
      "Holistic resolution for PCOS, irregular cycles, and perimenopause transitions.",
  },
  {
    icon: CheckCircle,
    title: "Therapeutic Yoga & Restorative Nutrition",
    description:
      "Personalised meal protocols and stress-reducing somatic movements.",
  },
];

export function WellnessSection() {
  return (
    <section
      aria-labelledby="wellness-heading"
      className="w-full bg-[var(--color-surface-container)] py-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Image Column */}
          <div className="relative lg:order-1 lg:col-span-5">
            <AnimatedReveal yOffset={22}>
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)]">
                {/* Placeholder — replace with wellness/lifestyle photograph */}
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--color-warm-beige)] to-[var(--color-clinical-blue)]/30">
                  <p className="p-8 text-center font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                    Wellness Photo Placeholder
                  </p>
                </div>
              </div>

              {/* Overlay badge */}
              <div className="absolute -bottom-5 -left-3 max-w-[240px] rounded-xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-[var(--shadow-whisper)] sm:-left-6">
                <div className="mb-1.5 flex items-center gap-2">
                  <CheckCircle
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--color-teal)]"
                  />
                  <span className="font-[family-name:var(--font-manrope)] text-[12px] font-bold text-[var(--color-navy)]">
                    Thyroid &amp; Hormonal
                  </span>
                </div>
                <p className="text-[12px] leading-snug text-[var(--color-muted)]">
                  Evidence-backed integrative protocols with guided doctor
                  reviews.
                </p>
              </div>
            </AnimatedReveal>
          </div>

          {/* Content Column */}
          <div className="flex flex-col justify-center lg:order-2 lg:col-span-7 lg:pl-6">
            <AnimatedReveal>
              <SectionLabel className="mb-3">NAS Women&apos;s Wellness</SectionLabel>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay}>
              <EditorialHeading as="h2" id="wellness-heading" className="mb-4">
                Wellness Beyond{" "}
                <span className="italic font-normal">the Surface.</span>
              </EditorialHeading>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 2}>
              <p className="mb-7 text-[17px] leading-relaxed text-[var(--color-muted)]">
                Women&apos;s physiological well-being demands nuanced, continuous
                care. From metabolic stress to thyroid irregularities and
                postpartum recovery, we offer an integrative lifestyle sanctuary
                that revitalizes balance.
              </p>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 3}>
              <div className="mb-8 space-y-4">
                {PROGRAMS.map((program) => (
                  <div
                    key={program.title}
                    className="flex items-start gap-4 rounded-xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-sm"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-clinical-blue)] text-[var(--color-teal-dark)]">
                      <program.icon aria-hidden="true" className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-manrope)] text-[14px] font-semibold text-[var(--color-navy)]">
                        {program.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] text-[var(--color-muted)]">
                        {program.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedReveal>

            <AnimatedReveal delay={THEME_CONFIG.motion.staggerDelay * 4}>
              <TextLink href="/wellness">Explore Wellness Programs</TextLink>
            </AnimatedReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
