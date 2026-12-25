# HARAMBEE PROPERTY

A university-controlled property management system and public property showcase for Harambe University.

## Experience routes

- `/` — public property showcase and search preview. Designed in an NT Creative Studios-inspired black/emerald visual language with architectural motion graphics.
- `/workspace` — private staff workspace prototype with portfolio overview, property registry, tenants and agreements, lease monitoring, sales pipeline, payments, maintenance, marketplace, reports, documents and settings.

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
- SQL migration for properties, campuses, inquiries, applications, leases, payment obligations, receipts, maintenance, EV/car-wash service requests and audit events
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

## Current implementation limits

This repository currently contains frontend prototypes and illustrative sample data. It does not yet connect to a production database, real university identity provider, verified property inventory, online payment gateway, private document storage, email/SMS service or live approval workflow. The property images and workspace metrics are demonstration content and are not actual university listings or financial records.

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
- `/properties` — Property category directory.
- `/about` — Platform purpose and approach.
- `/contact` — Enquiry routing.
- `/workspace` — Staff operations prototype.

The public pages intentionally do not invent contact details, active locations, prices, availability or live property records. EV charging and car-wash locations, live charger status, booking/payment integrations and property listings require verified operational data before publication. The contact page routes visitors by enquiry type until official contact channels are confirmed.
