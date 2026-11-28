# Implementation Plan — NAS Clinic Website

## Phase 1 — Foundation & Hero Experience (Completed)

- **Project Initialisation:** Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, Lucide React, ESLint, `.env.example`, and `backend/` modular monolith directory skeleton.
- **Global Design System:** CSS variables and Tailwind theme tokens for brand colours and `Playfair Display`, `Manrope`, and `DM Sans` fonts.
- **Centralised Configuration:** `frontend/config/clinic.ts`, `frontend/config/navigation.ts`, `frontend/config/theme.ts`, and `frontend/data/routes.ts`.
- **Reusable UI Library:** `Container`, `Button` (`PrimaryButton`, `SecondaryButton`), `TextLink`, `SectionLabel`, `SectionHeading`, `EditorialHeading`, `ImageWrapper`, `TreatmentCard`, `ProductCard`, `Accordion`, `LoadingState`, and `AnimatedReveal`.
- **Global Layout & Navigation:** Sticky `Navbar` (with accessible `Treatments` dropdown, keyboard Escape/outside-click handling, mobile drawer, and `Book Your Consultation` CTA), `Footer`, `FloatingWhatsApp`, and `robots.ts`.
- **Homepage Hero & Section Architecture:** Split-screen editorial `HeroSection` with reduced-motion-aware parallax and staggered reveal, plus documented Phase 2 section stubs (`AboutSection` through `ContactSection`).

## Phase 2 — Public Pages & Content Sections (Next)

1. Implement remaining homepage sections (`AboutSection`, `ServicesSection`, `DoctorSection`, `WhyChooseUsSection`, `WellnessSection`, `ProductsSection`, `TestimonialsSection`, `GallerySection`, `FAQSection`, `AppointmentCTA`, `ContactSection`) using authentic client-approved copy and photography.
2. Build public routes (`/about`, `/doctor`, `/homoeopathy`, `/skin-aesthetics`, `/hair-care`, `/treatments/[slug]`, `/wellness`, `/products`, `/products/[slug]`, `/online-consultation`, `/gallery`, `/reviews`, `/blogs`, `/blogs/[slug]`, `/contact`, `/book-appointment`, `/privacy-policy`, `/terms`).
3. Implement Express + MongoDB Atlas backend (`backend/src/`) with Zod validation, atomic slot reservation, and email/WhatsApp integrations.

## Phase 3 — Protected Clinic Administration

1. Implement `/admin` dashboard with HTTP-only cookie JWT authentication, role-based access (`clinic_admin`, `super_admin`), and audit logging.
2. Connect Cloudinary media uploads and full CRUD for appointments, availability, services, products, wellness programs, blogs, gallery, reviews, offers, and clinic settings.
