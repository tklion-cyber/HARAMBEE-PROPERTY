# HARAMBEE PROPERTY

A university-controlled property management system and public property showcase for Harambe University.

## Experience routes

- `/` — public property showcase with a cream, blue and green design system with architectural motion graphics.
- `/workspace` — staff workspace with authenticated role checks, live property register integration and portfolio overview, property registry, tenants and agreements, lease monitoring, sales pipeline, payments, maintenance, marketplace, reports, documents and settings.

## Product scope

- Public property discovery for approved rental and sale listings.
- Staff operations for campuses, properties, tenants, agreements, rent schedules, receipt verification, sales workflows, maintenance and reporting.
- Role-based access for university administrators, property, finance, maintenance, sales and audit teams.
- English and Amharic-ready interface.
- Responsive web foundation, with mobile apps planned for a later phase.

## Technology foundation

- Next.js App Router + TypeScript (static website build for GitHub Pages)
- Supabase PostgreSQL with row-level security (RLS) for campus and role-scoped data
- Supabase Auth for customer accounts and invitation-only staff access
- SQL migration for properties, campuses, inquiries, rental applications, leases, sales opportunities, payment obligations, receipts, maintenance, EV/car-wash service requests, private notifications and audit events
- Private document storage planned through a university-owned Supabase Storage bucket
- React Native / Expo mobile apps remain a later phase

Backend setup and migration instructions: [Supabase setup guide](docs/SUPABASE_SETUP.md).

## Local development

1. Use Node.js 20 or newer.
2. Install dependencies: `npm install`.
3. Start the app: `npm run dev`.
4. Copy `.env.example` to `.env.local` and add the Supabase project URL and publishable/anon key.
5. Open `http://localhost:3000` for the public showcase.
6. Open `http://localhost:3000/workspace` for the staff workspace. Without Supabase configuration it remains an explicitly labelled preview.

## Current implementation status

The code now includes the Supabase integration foundation: customer sign-in and registration, invitation-only staff sign-in with database role checks, a campus-scoped property schema, safe public listing view, public enquiry submission, customer lease/payment views, staff property register reads and draft writes, sales pipeline records, private notifications, and audit-event triggers.

These features become operational only after an authorized university administrator creates the Supabase project, applies the SQL migration, configures the two public build variables, creates campus records, assigns staff roles and tests the row-level security policies. Until then, the deployed site remains in clearly labelled preview mode and must not be used for real tenant or financial data.

Online payment collection, private document upload/download policies, email/SMS delivery, live EV charger telemetry, car-wash scheduling integrations and mobile apps are not connected yet. The property photos and initial dashboard metrics are still illustrative preview content.

## Research and product documentation

- [Research and Product Specification](docs/RESEARCH_AND_PRODUCT_SPEC.md)
- [Visual and Motion Design System](docs/MOTION_DESIGN_SYSTEM.md)

## Institutional setup required before production

Obtain approval for official logos and brand use, campus and property registers, rental and sales policies, staff roles, privacy and records-retention rules, hosting and backups, legal templates, finance reconciliation and any payment provider. Never enter live tenant, buyer, identity or financial data into the demo.


## Public website pages

The public website now uses a shared header, footer, page shell and reusable service cards.

- `/` — Minimal company homepage and platform highlights.
- `/services` — Service overview.
- `/services/rentals` — Multi-purpose rental spaces: retail, residential, offices and mixed-use.
- `/services/property-management` — Property records, agreements, payment oversight and maintenance.
- `/services/ev-charging` — EV charging location information.
- `/services/car-wash` — Car-wash location and service information.
- `/properties` — Approved public listings loaded from the protected public listing view.
- `/about` — Platform purpose and approach.
- `/contact` — Enquiry form that submits to the university enquiry queue when Supabase is configured.
- `/workspace` — Staff operations workspace; connected accounts are role-checked and property drafts are stored in Supabase.

The public pages do not invent contact details, active locations, prices or availability. Public listings appear only after an authorized property director approves and publishes them. EV charging and car-wash locations, live charger status, booking/payment integrations and official contact channels still require verified university data and provider configuration.


## Charge Ethiopia EV network

A separate EV charging network experience is available under `/charging/` and the station operator console under `/charging/admin/`. See [Charge Ethiopia setup and production requirements](docs/CHARGE_ETHIOPIA.md) and the [motion design system](docs/CHARGE_ETHIOPIA_MOTION.md). The EV database foundation is in `supabase/migrations/0002_ev_network.sql`.

The Charge Ethiopia routes are a dedicated service experience within this repository, not a claim that Harambe Property owns or operates every listed charging station. Current stations, occupancy, rates and dashboard metrics are sample data until verified operator feeds and commercial agreements are connected.
