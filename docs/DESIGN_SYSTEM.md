# Design System — NAS Homoeopathy & Aesthetic Clinic

Derived from `PRD.md` and `design/DESIGN.md` (*Serene Clinical Editorial*).

## Brand Colours

| Token | HEX | Usage |
| :--- | :--- | :--- |
| `--color-navy` | `#082642` | Primary branding, headings, footer background |
| `--color-teal` | `#0F8F8D` | Primary CTAs, interactive accents, focus rings |
| `--color-clinical-blue` | `#DCEFF2` | Secondary highlights, clinical badges |
| `--color-white` | `#FFFFFF` | Elevated cards, navbar surface |
| `--color-warm-beige` | `#F5F1EB` | Wellness and beauty ground sections |
| `--color-surface-ivory` | `#FDF9F3` | Primary page canvas |
| `--color-charcoal` | `#263238` | Body copy |

## Typography

| Font | CSS Variable | Role |
| :--- | :--- | :--- |
| `Playfair Display` | `--font-playfair` | Hero display headlines, editorial headings, doctor quotes |
| `Manrope` | `--font-manrope` | Section headings, navigation, buttons, uppercase micro-labels |
| `DM Sans` | `--font-dm-sans` | Body paragraphs, descriptions, form inputs |

## Motion & Accessibility

- Staggered entrance via `AnimatedReveal` (`cubic-bezier(0.22, 1, 0.36, 1)`).
- Subtle hero image scroll parallax (`useScroll` + `useTransform`).
- Full `prefers-reduced-motion` support via `useReducedMotion` hook and global CSS media query.
- Visible `:focus-visible` outlines (`2px solid #0F8F8D`).
