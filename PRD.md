# NAS Clinic — Product Requirements Document

**SCALE WEB / PRODUCT DEVELOPMENT**  
**Holistic Healing Meets Modern Aesthetics.**

| Document | Details |
| :--- | :--- |
| **Client** | NAS Homoeopathy & Aesthetic Clinic |
| **Version** | 1.0 \| Draft for approval |
| **Prepared by** | Scale Web |
| **Workflow** | Google Stitch → Google Antigravity |
| **Scope** | Public website, appointment booking and content administration |

> This document defines the proposed MVP. Technical choices, clinical content and commercial requirements remain subject to client approval.

---

## 01 / Project overview

Build a premium, responsive, doctor-led website that combines luxury aesthetics with medical credibility and a straightforward consultation booking experience.

### Objectives

- Increase in-clinic and online consultation requests.
- Build trust through authentic photography, verified credentials and approved reviews.
- Showcase treatments, wellness programs and AL Beauty products.
- Improve local search visibility in Coimbatore.
- Enable staff to manage appointments and content independently.

| Business information | Details |
| :--- | :--- |
| **Doctor** | Dr. Alfia, BHMS, PGDCC, C.Derm. (verify before launch) |
| **Location** | R.S. Puram, Coimbatore, Tamil Nadu |
| **Contact** | +91 9361973647 |
| **Email** | nasclinic.cbe@gmail.com |
| **Instagram** | @nas_clinic |
| **Consultations** | In-clinic and online |

### Success measures

Track booking requests, confirmed appointments, enquiry conversions, mobile usability and organic search visibility. Set numerical business targets with the client after baseline measurement.

---

## 02 / Design system

Combine luxury editorial aesthetics, medical minimalism and subtle cinematic motion. Use generous spacing, image-led compositions, restrained borders and a white-dominant canvas. Preserve the original NAS logo without modification.

### Colour palette

| Colour / HEX | Usage |
| :--- | :--- |
| Deep Medical Navy / `#082642` | Headings, footer, primary branding |
| Aesthetic Teal / `#0F8F8D` | Buttons and highlights |
| Soft Clinical Blue / `#DCEFF2` | Secondary backgrounds |
| White / `#FFFFFF` | Primary canvas |
| Warm Beige / `#F5F1EB` | Wellness and beauty sections |
| Charcoal / `#263238` | Body text |

### Typography

| Font | Role |
| :--- | :--- |
| Manrope | Headings and titles |
| DM Sans | Body, navigation and buttons |
| Playfair Display | Editorial headings and premium taglines |

### Motion and layout

Cinematic hero imagery, subtle text reveals, lightweight parallax, image hover zoom, smooth dropdowns, FAQ accordions and gallery lightbox. Respect reduced-motion preferences; avoid heavy 3D, excessive shadows and gradients. Maintain accessible contrast and responsive layouts.

---

## 03 / Sitemap and homepage

| Page | Route |
| :--- | :--- |
| Home / About / Doctor | `/` \| `/about` \| `/doctor` |
| Homoeopathy | `/homoeopathy` |
| Skin / Hair | `/skin-aesthetics` \| `/hair-care` |
| Treatment details | `/treatments/:slug` |
| Women’s Wellness | `/wellness` |
| AL Beauty / Product details | `/products` \| `/products/:slug` |
| Online consultation | `/online-consultation` |
| Gallery / Reviews | `/gallery` \| `/reviews` |
| Blogs / Article | `/blogs` \| `/blogs/:slug` |
| Contact / Booking | `/contact` \| `/book-appointment` |
| Legal | `/privacy-policy` \| `/terms` |
| Protected admin | `/admin` |

### Homepage sequence

Sticky navigation and optional offers bar; cinematic hero; about NAS; service cards; doctor introduction; why choose NAS; wellness; AL Beauty; patient reviews; gallery; FAQ; contact and map; navy footer.

- **Primary CTA:** Book Your Consultation
- **Secondary CTA:** WhatsApp Us
- **Additional CTAs:** Explore Treatments, Book Online Consultation, Join Wellness Program, and Explore Products

---

## 04 / Services and content

| Category | Scope |
| :--- | :--- |
| Homoeopathy | Personalised homoeopathy and holistic health consultations |
| Skin & Aesthetics | Acne, pigmentation, melasma, HydraFacial, chemical peels, rejuvenation and hydration |
| Hair & Scalp | Hair fall, dandruff and scalp care |
| NAS Wellness | Online thyroid wellness program, women’s wellness, diet and nutrition, yoga, lifestyle management |
| AL Beauty | Skincare and haircare products |

### Treatment page template

Overview, authentic imagery, suitability, what to expect, precautions, FAQs and consultation CTA. Doctor approval is mandatory before publishing. Avoid guaranteed results and unsupported medical claims.

### Other content modules

- **Product catalogue:** images, categories, descriptions, usage, approved prices and enquiry CTA. No cart or checkout in MVP.
- **Blogs:** rich text, categories, author, cover image, SEO metadata, draft/published status and related articles.
- **Gallery:** categorised optimised images, ordering and lightbox. Obtain consent for patient images.
- **Reviews:** authorised Google integration or approved testimonials; no fabricated ratings.
- **Offers:** scheduled promotions and clinic announcements.

---

## 05 / Appointment and integrations

### Booking journey

| Step | Requirement |
| :--- | :--- |
| 1. Service | Choose treatment or consultation |
| 2. Mode | In-clinic or online |
| 3. Slot | Select preferred available date/time |
| 4. Details | Name, phone, email, optional enquiry; minimise sensitive information |
| 5. Request | Server validation and unique booking reference |
| 6. Confirmation | Staff confirms and patient receives notification |

### Status lifecycle

`Pending` → `Confirmed` → `Completed` or `No Show`. `Pending` or `Confirmed` may be cancelled. `Confirmed` bookings may be rescheduled and reconfirmed. Use atomic slot reservation or transactions and uniqueness constraints to prevent conflicting confirmed bookings.

### Integrations

- **WhatsApp:** floating button and prefilled treatment enquiries; click-to-call on mobile.
- **Online consultations:** staff supplies approved meeting link after confirmation; no custom video platform in MVP.
- **Google Maps:** verified clinic address and map link.
- **Google reviews:** authorised integration subject to access and provider terms.
- **Email:** appointment confirmation and changes; automated WhatsApp reminders are future scope.

---

## 06 / Administration

| Module | Functions |
| :--- | :--- |
| Overview | Booking counts, pending requests, upcoming consultations |
| Appointments | Confirm, reschedule, cancel, complete, mark no-show |
| Availability | Working hours, slots, blocked dates |
| Treatments / Wellness | Create, edit, publish and archive content |
| Products | Manage AL Beauty catalogue |
| Blogs | Draft, edit and publish |
| Gallery / Reviews | Upload, reorder, approve and remove |
| Offers | Create and schedule promotions |
| Enquiries | View and manage submissions |
| Settings | Clinic details, contact and social links |
| Account | Password management and access control |

### Roles

- **Visitor:** browse and request appointments without an account.
- **Clinic admin:** manage appointments and approved content.
- **Super admin:** manage admin accounts and system configuration.

Enforce permissions server-side and maintain audit logs.

---

## 07 / Technical architecture

| Layer | Proposed technology |
| :--- | :--- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS, customised shadcn/ui |
| Animation | Motion / Framer Motion; GSAP only if necessary |
| Backend | Node.js + Express modular monolith |
| Database | MongoDB Atlas + Mongoose |
| Auth / validation | HTTP-only cookies, JWT, bcrypt, Zod |
| Media / email | Cloudinary; Resend or Nodemailer |
| Integrations | Google Maps, authorised reviews, WhatsApp |
| Hosting | Vercel frontend, Render backend |
| Engineering | GitHub, Google Stitch, Google Antigravity |
| Monitoring | Search Console, privacy-conscious analytics |

### Request flow

Visitors and clinic admins → Next.js public site / protected dashboard → HTTPS REST API → Express modules → MongoDB. Media uploads and notifications use dedicated integrations. Keep secrets on the server.

### Repository structure

- **Frontend:** `frontend/app/(public)`, `frontend/app/admin`, `components/{layout,sections,treatments,booking,animations,admin,ui}`, `hooks`, `lib`, `services`, `types`, `public/{images,icons,branding}`
- **Backend:** `src/{config,modules,middleware,utils}`, `app.ts`, `server.ts`, `tests`
- **Documentation:** `docs/PRD.md`, `API.md`, `DESIGN_SYSTEM.md`, `README.md`

---

## 08 / Database specification

| Collection | Core fields |
| :--- | :--- |
| `admins` | `name`, `email`, `passwordHash`, `role`, `isActive` |
| `appointments` | `bookingReference`, `patientName`, `phone`, `email`, `serviceId`, `mode`, `slotId`, `status` |
| `availability` | `date`, `startTime`, `endTime`, `status` |
| `services` | `title`, `slug`, `category`, `description`, `images`, `SEO`, `isPublished` |
| `products` | `name`, `slug`, `category`, `description`, `price`, `images`, `isPublished` |
| `wellnessPrograms` | `title`, `description`, `duration`, `image`, `status` |
| `blogs` | `title`, `slug`, `content`, `author`, `coverImage`, `SEO`, `status` |
| `reviews` | `displayName`, `rating`, `content`, `source`, `consent`, `status` |
| `gallery` | `imageUrl`, `category`, `altText`, `displayOrder` |
| `enquiries` | `name`, `phone`, `email`, `subject`, `message`, `status` |
| `offers` | `title`, `description`, `startDate`, `endDate`, `isActive` |
| `settings` | `clinicName`, `address`, `timings`, `contact`, `socialLinks` |
| `auditLogs` | `adminId`, `action`, `resource`, `timestamp` |

Use timestamps, unique slugs and booking references, indexed slot/status queries, and atomic confirmation. Link appointments to services and availability; link administrative actions to admins. Store all booking times consistently with `Asia/Kolkata` display.

---

## 09 / API specification

| Method / path (under `/api`) | Purpose |
| :--- | :--- |
| `GET /services`, `/services/:slug` | Published services and details |
| `GET /availability` | Available slots |
| `POST /appointments` | Request appointment |
| `GET /products`, `/products/:slug` | Catalogue and product details |
| `GET /wellness` | Published programs |
| `GET /blogs`, `/blogs/:slug` | Published articles |
| `GET /reviews`, `/gallery`, `/offers` | Approved public content |
| `POST /enquiries` | Submit enquiry |
| `GET /settings/public` | Public clinic information |
| `POST /auth/login`, `/auth/logout` | Admin authentication |
| `GET /auth/me` | Current admin |
| `GET /admin/dashboard` | Statistics |
| `GET /admin/appointments` | List bookings |
| `PATCH /admin/appointments/:id` | Update appointment |
| `POST /admin/availability` | Create slots |
| `POST /admin/uploads` | Authorised media upload |
| `CRUD /admin/{services,products,blogs,gallery,wellness,reviews,offers}` | Content administration |
| `GET/PATCH /admin/settings` | Manage clinic settings |
| `GET/PATCH /admin/enquiries` | Manage enquiries (individual update by ID) |

Admin endpoints require authentication and role checks. Validate inputs, paginate lists and return consistent errors. Complete availability update/delete endpoints and admin account management during API implementation.

---

## 10 / Quality, security and SEO

### Performance targets

| Metric | Target |
| :--- | :--- |
| Largest Contentful Paint | ≤ 2.5 seconds |
| Interaction to Next Paint | ≤ 200 ms |
| Cumulative Layout Shift | ≤ 0.1 |
| Lighthouse performance | 90+ |
| Accessibility / SEO | 95+ each |

Targets are not measured results. Optimise images using WebP/AVIF, lazy-load below-fold media, and test keyboard navigation and mobile usability.

### Security and privacy

HTTPS, role-based access, password hashing, login rate limits, server-side validation, CSRF protection where applicable, restricted CORS, secure cookies, backups, audit logs, consent and retention/deletion procedures. Avoid storing medical records, prescriptions or detailed clinical histories in MVP. Obtain legal review for applicable healthcare, advertising and data protection obligations.

### SEO

Unique metadata, semantic headings, canonical URLs, alt text, `sitemap.xml`, `robots.txt`, Open Graph and relevant structured data. Verify Search Console and consistent clinic name/address/phone. Target local search intent for homoeopathy, aesthetics, hair care and wellness in Coimbatore; avoid unsupported claims.

---

## 11 / Scope and delivery plan

### MVP

Responsive public pages, doctor profile, services, guest appointment booking, online consultation requests, WhatsApp and phone, admin dashboard, content management, product catalogue, maps/reviews, gallery, offers, contact forms, SEO, security and deployment.

### Future enhancements

Online payments, WhatsApp reminders, patient accounts, calendar synchronisation, AL Beauty checkout and inventory, wellness subscriptions, multilingual support and advanced analytics.

### Proposed timeline

| Workstream | Proposed working days |
| :--- | :--- |
| Requirements and assets | 1–2 |
| Google Stitch UI design | 3–5 |
| Frontend development | 6–10 |
| Backend development | 9–13 |
| Admin dashboard | 13–16 |
| Integrations | 16–18 |
| Testing and deployment | 18–20 |

Preliminary 20-working-day estimate assumes parallel development, assets and prompt client feedback. Not a committed delivery date.

### Development workflow

Approve PRD → generate three Stitch concepts (luxury editorial, medical minimalism, cinematic wellness) → refine UI → collect assets → initialise Antigravity repository → implement frontend → backend → admin → test and deploy.

---

## 12 / Acceptance and client approvals

### Launch acceptance

- All approved pages and original branding implemented; mobile/tablet/desktop tested.
- Booking works end to end; conflicting confirmed bookings prevented.
- Admin authentication and permissions tested; staff can manage appointments and content.
- WhatsApp, phone, maps and social links verified.
- Authentic approved photographs, testimonials and credentials; no placeholder content or fake ratings.
- SEO, accessibility, security and performance checks completed; client signs off.

### Client asset checklist

- Original logo (PNG/SVG), doctor portrait and clinic/treatment photographs.
- AL Beauty product photos, descriptions and approved prices.
- Full address, Google Maps and Business Profile links, clinic timings and consultation charges.
- Verified qualifications, biography, final service list and approved medical copy.
- Privacy, cancellation and consultation policies; consent for patient images.

### Open decisions

Confirm technology stack, manual appointment confirmation, guest booking, catalogue without checkout, online payments, scheduling rules, hosting and integration accounts, medical copy and delivery timeline. The proposed design direction is luxury editorial + medical minimalism with subtle cinematic motion.
