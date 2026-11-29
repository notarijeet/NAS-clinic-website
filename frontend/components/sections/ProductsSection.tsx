import { AnimatedReveal } from "@/components/animations/AnimatedReveal";
import { PrimaryButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { THEME_CONFIG } from "@/config/theme";

const PRODUCTS = [
  {
    slug: "restorative-barrier-cream",
    badge: "Skin Barrier",
    name: "Restorative Barrier Cream",
    description: "Calming ceramide complex and botanical extracts for sensitised skin.",
    href: "/products/restorative-barrier-cream",
  },
  {
    slug: "clarifying-botanical-serum",
    badge: "Clarifying",
    name: "Clarifying Botanical Serum",
    description: "Gentle balancing actives for blemish-prone and congested skin types.",
    href: "/products/clarifying-botanical-serum",
  },
  {
    slug: "nourishing-scalp-elixir",
    badge: "Trichology",
    name: "Nourishing Scalp Elixir",
    description: "Trichological follicle revitalization formula designed for thinning hair.",
    href: "/products/nourishing-scalp-elixir",
  },
  {
    slug: "radiance-antioxidant-essence",
    badge: "Illuminating",
    name: "Radiance Antioxidant Essence",
    description: "Daily illuminating shield combating environmental stressors.",
    href: "/products/radiance-antioxidant-essence",
  },
];

export function ProductsSection() {
  return (
    <section
      aria-labelledby="products-heading"
      className="w-full bg-[var(--color-surface-ivory)] py-20"
    >
      <Container>
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel className="mb-3">AL Beauty</SectionLabel>
            <EditorialHeading as="h2" id="products-heading">
              Your Everyday{" "}
              <span className="italic font-normal">Ritual of Care.</span>
            </EditorialHeading>
          </div>
          <PrimaryButton href="/products" size="md">
            Explore All Products
          </PrimaryButton>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product, index) => (
            <AnimatedReveal key={product.slug} delay={index * THEME_CONFIG.motion.staggerDelay}>
              <article className="group flex h-full flex-col rounded-2xl border border-[var(--color-border-hairline)] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-teal)]/30 hover:shadow-[0_12px_32px_rgba(8,38,66,0.08)]">
                {/* Product Image Placeholder */}
                <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-xl bg-[var(--color-surface-container)]">
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--color-warm-beige)] to-[var(--color-clinical-blue)]/20 transition-transform duration-500 ease-out group-hover:scale-105">
                    <p className="p-4 text-center font-[family-name:var(--font-manrope)] text-[11px] font-semibold uppercase tracking-widest text-[var(--color-outline)]">
                      Product Photo
                    </p>
                  </div>
                  <span className="absolute left-3 top-3 rounded bg-white/90 px-2.5 py-1 font-[family-name:var(--font-manrope)] text-[11px] font-bold text-[var(--color-navy)]">
                    {product.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="mb-1 font-[family-name:var(--font-playfair)] text-[18px] font-medium text-[var(--color-navy)]">
                      {product.name}
                    </h3>
                    <p className="mb-4 text-[13px] leading-5 text-[var(--color-muted)]">
                      {product.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--color-border-hairline)] pt-3">
                    <span className="font-[family-name:var(--font-manrope)] text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--color-teal-dark)]">
                      AL Beauty
                    </span>
                    <TextLink href={product.href} showArrow={false}>
                      Explore →
                    </TextLink>
                  </div>
                </div>
              </article>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
