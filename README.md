# NAS Homoeopathy & Aesthetic Clinic — Website

> *Holistic Healing Meets Modern Aesthetics.*

Official web platform for **NAS Homoeopathy & Aesthetic Clinic** (R.S. Puram, Coimbatore, Tamil Nadu), led by **Dr. Alfia, BHMS, PGDCC, C.Derm.**

## Repository Structure

```text
NAS-clinic-website/
├── frontend/                 # Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion
│   ├── app/                  # Root layout, global CSS, homepage, robots.ts
│   ├── components/           # layout/, sections/, ui/, animations/, booking/, admin/
│   ├── config/               # Centralised clinic.ts, navigation.ts, theme.ts
│   ├── data/                 # Routing plan (routes.ts)
│   ├── hooks/                # useReducedMotion.ts
│   ├── lib/                  # Utility helpers
│   ├── public/               # images/, icons/, branding/
│   ├── services/             # Phase 2+ API service layer
│   └── types/                # Shared TypeScript interfaces
├── backend/                  # Planned Node.js + Express + TypeScript modular monolith
│   ├── src/{config,modules,middleware,utils}/
│   └── tests/
├── design/                   # Approved Google Stitch reference (DESIGN.md, code.html, screen.png)
├── docs/                     # Implementation plan, design system, progress log
├── PRD.md                    # Product Requirements Document (v1.0)
└── .gitignore
```

## Local Development

### Prerequisites
- Node.js `>= 20`
- npm `>= 10`

### Setup & Run
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Validation Commands
```bash
cd frontend
npm run lint
npx tsc --noEmit
npm run build
```

## Missing Client Assets (Placeholders in Phase 1)

- **Original NAS Logo (PNG/SVG):** Currently represented by a typographic `BrandMark` lockup matching the Stitch reference (`frontend/components/layout/BrandMark.tsx`).
- **Clinic Sanctuary Hero Photograph:** Currently using `frontend/public/images/hero-clinic-placeholder.svg`.
- **Clinic Timings & Exact Street Address:** Pending final client confirmation in `frontend/config/clinic.ts`.
