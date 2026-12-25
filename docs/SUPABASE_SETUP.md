# Supabase setup — HARAMBEE PROPERTY

This repository now contains the first secure backend foundation. The deployed GitHub Pages website remains a static frontend; Supabase provides the database and authentication services.

## 1. Create the project
1. Create a Supabase project owned by the university or its authorized IT unit.
2. Select a region approved by the university's data-protection and hosting policy.
3. Keep the database password and service-role key private. Never put either in a NEXT_PUBLIC variable or commit them.
4. In the Supabase SQL Editor, run supabase/migrations/0001_harambee_core.sql.

## 2. Configure the website
Create a local .env.local from .env.example:

    NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
    NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY

The publishable/anon key is designed for browser use; database access is still constrained by row-level security. Do not use a service-role key in the website. In Supabase Authentication → URL Configuration, set the Site URL to https://tklion-cyber.github.io/HARAMBEE-PROPERTY/ and allow that URL plus your local development URL as redirects for email confirmation.

For GitHub Pages, add these two public values to the repository Actions variables and pass them as build-time environment variables in the deploy workflow. The static build must include them before deployment.

## 3. Create the first administrator safely
1. In Supabase Authentication, invite the first university administrator by email. Do not enable public staff self-registration.
2. The auth trigger creates a profiles row with the safe default role customer.
3. After confirming the invited account belongs to an authorized university employee, an authorized database administrator assigns role and campus scope in SQL, for example:

    update public.profiles set role='super_admin', campus_ids='{}'
    where id='AUTH_USER_UUID';

4. Add verified campus records before creating property records:

    insert into public.campuses (code,name,region,city)
    values ('CAMPUS-CODE','Official campus name','Region','City');

Replace placeholders with university-approved information. Do not seed guessed campuses, properties, tenants, prices or payment balances.

## 4. Configure private documents
Create a private Storage bucket named property-private-documents. Do not make it public. Add storage object policies after the university approves document categories, campus access, tenant access, retention and download rules. The schema stores private document paths, not public URLs. The migration intentionally does not create permissive Storage policies; have university IT define and test tenant/property-office access before uploading any sensitive file.

## 5. Payments and external services
Online payment is intentionally not enabled. The university must select a provider, approve merchant onboarding, credentials, reconciliation rules, refunds, settlement account and finance separation-of-duties before integration. Receipt upload and finance verification are separate workflows in the data model.

The schema includes a sales-opportunity pipeline and private account notifications. Public property browsing uses a restricted public_property_listings view; do not grant anonymous users SELECT on the base properties table. EV charging and car-wash bookings are requests, not confirmations, until approved locations, schedules, equipment APIs and staffing are connected.

## 6. Production launch checklist
- [ ] University IT owns the Supabase project and recovery email.
- [ ] University approves hosting region, privacy, retention and backups.
- [ ] SQL migration has been reviewed and applied in staging first.
- [ ] First administrator and MFA are configured.
- [ ] Campus list and staff role assignments are verified.
- [ ] Private document bucket and storage policies are tested.
- [ ] RLS tests cover public, tenant, finance, property, maintenance and auditor roles.
- [ ] Approved property data and legal templates are imported by authorized staff.
- [ ] Payment provider and service integrations pass sandbox and reconciliation tests.
- [ ] Security review and restore drill are completed before production data is loaded.

## Security notes
- New public sign-ups always receive customer role. User-supplied metadata cannot assign a staff role.
- Role and campus membership are administrator-controlled.
- RLS policies are the enforcement boundary; hiding a navigation item is not authorization.
- Do not upload real identity, tenant or financial documents until storage policies and retention are approved.
