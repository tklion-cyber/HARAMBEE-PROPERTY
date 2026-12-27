# HARAMBEE PROPERTY — Holographic Enterprise Design & Demo Guide

Status: Preview implementation on `holographic-enterprise-demo`  
Scope: Shared public experience, property discovery, location services, customer access and employee workspace.

## Design intent

The platform combines a premium real-estate discovery experience with a university-controlled property operations system and location-based mobility services. The visual language is a restrained holographic interface rather than a full-screen science-fiction illustration.

### Visual tokens

| Token | Value | Usage |
|---|---|---|
| Deep void | `#061321` | Global page background |
| Deep navy | `#0A1D31` | Primary dark surface |
| Glass panel | `rgba(12,31,51,.88)` | Elevated cards and navigation |
| Strong glass | `rgba(9,25,42,.96)` | Dense data panels |
| Holographic cyan | `#7BDcff` | Active edges, focus and key accents |
| Signal blue | `#4B9EE8` | Links, primary actions and map controls |
| EV green | `#48D69A` | Charging/positive state accents |
| Violet | `#A78BFA` | Secondary spectral accent |
| Institutional cream | `#F6F3EA` | Brand reference and optional light-surface contrast |

The original cream/navy/blue/EV-green identity remains the institutional foundation. Cyan and violet are interface light effects, not replacements for university brand colours.

## Interaction and accessibility rules

- Use translucent glass for navigation, hero overlays, elevated cards and contextual controls; use more opaque surfaces behind long text, tables and forms.
- Maintain readable contrast even when background photography or glow effects change.
- Avoid stacking multiple transparent panels over busy imagery.
- Keep focus indicators visible and preserve keyboard access.
- Respect `prefers-reduced-motion`; animation must never carry information by itself.
- Keep motion subtle: short entrance transitions, low-amplitude glow drift and hover elevation. No constant flashing, aggressive parallax or distracting scan lines.
- Provide a solid-surface fallback on devices that cannot render backdrop blur smoothly.

## Page-by-page direction

### Public experience
- `/`: discovery-first hero, property previews, service shortcuts and clear customer/staff entry points.
- `/properties`: property directory with category, campus, location, price and availability filters.
- `/property-demo/[id]`: property detail, gallery, sample floor facts, rental/sale terms, enquiry and verification notice.
- `/services`: unified services directory.
- `/services/rentals`: rental categories, sample property inventory, viewing/application journey and lease guidance.
- `/services/property-management`: explain university-managed property operations and customer support.
- `/services/ev-charging`: station directory, connector/power education, driver journey, safety, estimator and operator workflow.
- `/services/car-wash`: location directory, wash menu, job lifecycle, safety, water management and operator workflow.
- `/about`, `/contact`: institutional purpose, privacy-aware enquiry and clear contact journey.
- `/catalog/[category]` and `/catalog/[category]/[slug]`: reusable service/property catalogue and item detail.

### Customer and account
- `/login`: customer sign-in/registration and invitation-only employee sign-in. Demo entry is separate from real authentication.
- `/customer?demo=client`: customer/tenant preview context for own-property, agreement, payment and service request flows.
- `/reset-password`: password recovery flow when Supabase Auth is configured.

### Employee and leadership
- `/workspace`: staff operations workspace with portfolio, property register, tenants/agreements, leases, sales, payments, maintenance, marketplace, finance, EV operations, car wash operations, employees, reports and documents.
- `/owner`: owner-supervision concept retained as a separate demo surface.
- `/demos`: demo catalogue and role-based preview entry points.

## Demo profiles

All profiles are preview personas, not real university staff accounts. They use no password and do not create Supabase users.

| Demo route | Preview persona | Intended walkthrough |
|---|---|---|
| `/workspace?demo=director` | Property Director | Portfolio overview, campus performance, approvals and exceptions |
| `/workspace?demo=property` | Property Officer | Asset registry, listing readiness, tenants and agreements |
| `/workspace?demo=finance` | Finance Officer | Rent schedules, receivables, receipts and reconciliation |
| `/workspace?demo=maintenance` | Maintenance Officer | Inspections, work orders, assignments and close-out |
| `/workspace?demo=sales` | Sales Officer | Buyer interest, offer stages and due diligence |
| `/workspace?demo=auditor` | Internal Auditor | Audit and exception review concept |
| `/customer?demo=client` | Tenant / Customer | Customer-facing account preview |
| `/workspace?demo=employee` | General Employee Demo | Full workspace preview |

The preview workspace remains a demonstration environment. The persona label does not enforce production-grade role permissions; real access must be enforced by Supabase RLS and server-side authorization.

## Expanded illustrative inventory

The employee workspace demo now includes 15 example assets across residential, commercial, office, accommodation, warehouse and land categories. The public catalogue adds sample residential, retail, office and land opportunities.

The EV directory includes six proposed/demo entries across Bishoftu and Adama. The car-wash directory includes five proposed/demo entries. Each location card includes a service concept and an area-level map search link.

**Important:** Names, prices, dimensions, capacity, port counts, power ratings, availability and location descriptions added for this preview are illustrative. They are not verified Harambe University inventory, active public facilities, actual service tariffs, live charger telemetry or confirmed bookings. The map links locate an area, not an exact station entrance or surveyed coordinate.

## Operational truth boundary

The repository already contains a Supabase integration foundation and a core SQL migration. The platform becomes operational only after the university configures its Supabase project, applies migrations, creates campus records, assigns approved staff roles, configures RLS/storage, and tests the workflows.

The preview does not establish that the following are live:
- Property approvals, lease signatures or legal transfers.
- Payment collection, receipt settlement or bank reconciliation.
- EV charger hardware telemetry, remote start/stop or tariff settlement.
- Car-wash bookings, queues, staffing or service completion.
- Private document upload/download or email/SMS notifications.
- Exact mapped locations, official opening hours or published property availability.

Never use illustrative demo records for real tenant, buyer, identity, financial or institutional decisions.
