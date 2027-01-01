# Charge Ethiopia — EV charging network

A dedicated national EV charging discovery and operations experience developed in the existing repository on branch `ethiopia-ev-charging-platform`.

## Routes
- `/charging/` — public EV charging network, station discovery, bay availability, vehicle charging estimator and reservation demo.
- `/charging/admin/` — station operator console with station inventory, network occupancy, alerts and local demo bay controls.

## Included in this milestone
- Responsive customer experience and operator console.
- Motion-ready visual system with CSS transitions, animated status indicators, layered 3D-style hero treatment and reduced-motion support.
- Ethiopia city/station demo directory and Google Maps search directions.
- Fast/slow charging estimates based on vehicle battery capacity, target state of charge, selected station power and sample tariff.
- Database migration for stations, chargers, tariffs, reservations, charging sessions, payment attempts and telemetry events.
- Row-level security for public published station information and customer-owned reservation/session/payment reads.

## Local setup
1. Use Node.js 20+.
2. Install dependencies with `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000/charging/` and `http://localhost:3000/charging/admin/`.

## Important production boundary
The current UI contains clearly labelled illustrative demo data. It is not a live national map and does not reserve real hardware. Live occupancy requires charger/CSMS integrations (for example OCPP-compatible station management), station coordinates, operator onboarding and reliable telemetry. GPS/device location permission and a real map provider key are also required for true nearby search.

Phone OTP must be enabled and configured in the Supabase Auth project with an Ethiopian-capable SMS provider. The Telebirr checkout must be implemented server-side after the merchant account, official API specification, callback/signature method and sandbox credentials are supplied. Do not collect or store a customer's Telebirr PIN or OTP in this website. The customer phone number is not itself a payment authorization.

Reservation conflict prevention, payment initiation, provider callbacks, refunds and station commands must be implemented in trusted server/Edge Functions. The included SQL migration intentionally grants no browser-side operator write access and does not fake payment success. Review the schema and policies with a qualified Supabase engineer before applying it to a production database.

## Required external inputs before launch
- Supabase project URL and anon/publishable key; phone-auth provider setup.
- Telebirr merchant onboarding, API documentation and sandbox/production credentials.
- Station operator agreements, accurate station addresses and coordinates.
- Charger inventory, connector standards, max kW and OCPP/CSMS telemetry endpoints.
- Approved tariff rules, taxes/fees, booking window and cancellation policy.
- Production hosting, monitoring, backups, privacy policy and support contacts.

## Motion and accessibility
Animations are CSS-based and GPU-friendly. Respect `prefers-reduced-motion`; avoid motion-only communication of availability and retain text labels for every state.
