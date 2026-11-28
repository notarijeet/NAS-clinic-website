# NAS Clinic — Backend Architecture (Planned)

This directory is reserved for the **Node.js + Express + TypeScript** modular monolith backend (Phase 2/3).

> **Phase 1 Status:** Directory skeleton and architecture documentation only. MongoDB connection, Mongoose models, and API business logic are intentionally deferred to Phase 2.

## Planned Structure

```text
backend/
├── src/
│   ├── config/       # Environment validation (Zod), DB connection, CORS, logger
│   ├── middleware/   # Auth (JWT + HTTP-only cookies), role guards, rate limits, error handler
│   ├── modules/      # Domain modules: appointments, availability, services, products,
│   │                 # wellness, blogs, gallery, reviews, offers, enquiries, settings, auth
│   ├── utils/        # Shared helpers, booking reference generator, Asia/Kolkata date utils
│   ├── app.ts        # Express app setup
│   └── server.ts     # HTTP server entrypoint
└── tests/            # Unit & integration tests
```

## Planned Stack

- **Runtime:** Node.js + Express.js + TypeScript
- **Database:** MongoDB Atlas + Mongoose
- **Validation:** Zod
- **Auth:** HTTP-only cookies, JWT, bcrypt
- **Integrations:** Cloudinary (media), Resend / Nodemailer (email)
