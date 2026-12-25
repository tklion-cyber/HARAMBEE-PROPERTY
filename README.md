# HARAMBEE PROPERTY

A university-controlled property management platform and public property marketplace for Harambe University.

## Product scope
- Public property discovery for rentals and approved sales listings.
- Staff workspace for campuses, properties, tenants, agreements, payments, maintenance and reporting.
- Role-based access for university administrators, property, finance, maintenance and audit teams.
- English and Amharic-ready interface.
- Responsive web foundation, with mobile apps planned as a later delivery phase.

## Technology foundation
- Next.js App Router + TypeScript
- PostgreSQL + Prisma (database integration phase)
- Secure server-side authentication and role-based authorization (implementation phase)
- React Native / Expo mobile apps (planned)

## Current status
Initial web application scaffold. Demo data and browser interactions are for development only. This repository does not yet connect to a production database, identity provider, payment gateway, or university systems.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

## Institutional setup required
Before production use, obtain approval for the official university logo, brand guide, hosting, data retention, user roles, payment provider, privacy policy and operational workflows. Never enter real tenant, payment or identity data into the demo.