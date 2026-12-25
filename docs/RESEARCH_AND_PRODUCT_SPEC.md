# HARAMBEE PROPERTY — Research & Product Specification

Version: 0.2 design and workflow specification  
Status: Product blueprint; institutional policies and live integrations remain subject to Harambe University approval.

## 1. Product definition

HARAMBEE PROPERTY is a university-owned property portfolio system with two connected surfaces:

1. **Public property showcase and marketplace** — lets visitors discover university-approved properties for rent or sale, compare property information, request a viewing, submit rental applications, and register buyer interest.
2. **Private university operations workspace** — lets authorized staff register assets, manage availability, process rental and sale workflows, issue agreements, monitor payment obligations, verify receipts, manage maintenance, and produce audit-ready reports.

The university remains the asset owner and final decision-maker. The public marketplace must never expose private tenant, buyer, payment, staff, legal or internal approval records.

## 2. Research references and design takeaways

The following products were reviewed for workflow patterns. These are references, not endorsements and not instructions to copy proprietary interfaces.

| Reference | Observed product pattern | HARAMBEE PROPERTY adaptation |
|---|---|---|
| Zillow Rental Manager — https://www.zillow.com/rental-manager/ | Listing publication, inquiry/lead organization, renter applications, lease tools, rent collection and tour coordination. | Connect listing → inquiry → viewing → application → university review → agreement → scheduled rent monitoring. |
| Buildium — https://www.buildium.com/ | Property accounting, online collection, leasing, resident tools, maintenance work orders, recurring tasks and reporting. | Add a tenant self-service area, finance verification queue, maintenance tracking, recurring rent schedule and campus-level reporting. |
| Yardi — https://www.yardi.com/solution/property-management-software/ | Central portfolio data across property types, operating and accounting functions, dashboards and reporting. | Use one central property record with campus-aware filters, permission-specific dashboards and unified rental/sales/maintenance records. |
| MRI PropertySuite / Box+Dice — https://www.mrisoftware.com/au/products/propertysuite/ and https://www.mrisoftware.com/au/products/box-and-dice/features/ | Listing management, centralized sales information, pipeline metrics, activity and transaction history. | Create a sale inquiry pipeline with clear stages, assigned teams, due diligence, valuation, approval and documented completion. |
| Noren Ethiopia — https://norenethiopia.com/ | Ethiopian property categories and a discovery journey for sale, long-term rent, short stays, guest houses and developments. | Use locally relevant categories and a clear Buy / Rent / Short stay / Commercial search path where policy permits. |
| Addis Property — https://addisproperty.et/ | Bilingual discovery patterns and privacy-conscious handling of contact details and exact addresses. | Plan English/Amharic language support; expose public-safe location information only and keep contact details private until authorized. |
| Zemen Homes — https://zemenhomes.com/about | Ethiopian calendar-aware reminders, receipt checks, repair tracking, reports and finances. | Support Gregorian and Ethiopian calendar display, rent reminders and a receipt verification workflow; use the university's approved calendar/accounting rules. |

## 3. Public showcase and property discovery

### 3.1 Primary navigation
- Home / Discover properties
- For rent
- For sale
- Property services
- How it works
- About the university portfolio
- English / አማርኛ
- Staff workspace sign-in

### 3.2 Search and filter fields
- Transaction purpose: Rent, Sale, Short stay (only if enabled by the university)
- Campus
- City / town / area
- Property category: Residential, Student accommodation, Guest accommodation, Office, Retail / Commercial, Warehouse, Land, Other
- Price range and price frequency (monthly / yearly / one-time)
- Bedrooms, bathrooms, floor area and furnishing where applicable
- Availability date
- Accessibility and selected amenities
- Verified / recently reviewed status

### 3.3 Public listing card
- Public listing ID and property title
- Property category and Rent / Sale tag
- Approved photos and optional video / floor plan
- Campus and safe public location label
- Price or “request approved details” where publication of the price is restricted
- Key facts: size, rooms, furnishing, permitted use and important terms
- Availability label and last-reviewed date
- “Request a viewing” or “Register interest” action
- Never show personal phone numbers, private tenant names, exact restricted addresses or internal notes by default.

### 3.4 Property detail page
- Photo gallery with accessible alt text
- Public description and property facts
- Campus / location map only where approved
- Availability and permitted-use restrictions
- Rent or sale terms, deposits, fees and utilities, if approved for public disclosure
- Required documents and eligibility criteria
- Viewing request and application entry points
- University ownership / verification notice
- Similar approved listings
- Report incorrect listing action

### 3.5 Public inquiry handling
- Capture name, permitted contact details, inquiry type, listing ID, requested viewing windows and message.
- Display privacy notice and consent.
- Create an internal lead record and assign it to the right campus/property team.
- Send a reference number and confirmation after backend implementation.
- Prevent duplicate or spam submissions with rate limiting and validation.
- Do not claim an inquiry is submitted until the server confirms success.

## 4. Rental operations

### 4.1 Rental lifecycle
1. Register and verify property/unit.
2. Set readiness, availability and approved public details.
3. Publish listing after staff approval.
4. Receive inquiry and viewing request.
5. Register application and required evidence.
6. Check eligibility against university policy.
7. Record decision and reason; internal notes remain private.
8. Generate or upload approved rental agreement.
9. Record signatures and start/end dates.
10. Create recurring payment schedule: rent, deposit, service charges and other approved charges.
11. Record handover, condition report, keys/assets and meter readings where relevant.
12. Monitor scheduled payments, receipts, arrears and disputes.
13. Manage maintenance and tenancy communications.
14. Review renewal, rent changes, exit inspection and settlement.
15. Close agreement and update unit availability only after authorized completion.

### 4.2 Lease monitoring fields
- Agreement ID; linked property and unit; campus
- Tenant account and authorized contact record
- Contract status and approval state
- Start date, end date, notice date and renewal decision
- Monthly/annual amount, currency and billing frequency
- Deposit and other charges
- Due-day rule, payment grace period and late-fee policy (only as approved)
- Payment schedule, receipts and outstanding balance
- Handover checklist and condition report
- Documents, amendments and audit history

### 4.3 Lease status model
- Draft
- Awaiting review
- Approved
- Awaiting signature
- Active
- Renewal review
- Expiring
- Termination requested
- Closed
- Cancelled

The system must not treat a lease as Active until required approval, signature and effective-date rules are satisfied.

## 5. Payment monitoring and finance controls

### 5.1 Payment states
- Upcoming
- Due
- Partially paid
- Paid
- Overdue
- Under verification
- Disputed
- Waived / adjusted
- Reversed / refunded (with controlled permissions and supporting evidence)

### 5.2 Payment record fields
- Payment ID, linked tenant / buyer, property, campus and agreement or sale reference
- Charge type: rent, deposit, service charge, sale installment, penalty, adjustment or other approved charge
- Amount due, amount received, balance and currency
- Due date, received date, posting date and accounting period
- Channel / provider, transaction reference and receipt attachment
- Verification state, verifier, verified timestamp and reconciliation note
- Refund / reversal / waiver reason, approver and supporting evidence

### 5.3 Required controls
- Support manual payment evidence and finance verification before marking paid.
- Online payment remains disabled until the university selects and approves a provider, merchant account, reconciliation process and credentials.
- Never store card credentials or provider secrets in the browser.
- Enforce separation of duties: payment entry and payment verification should not automatically be the same permission.
- Keep immutable audit events for status changes and adjustments.
- Dashboard summaries must distinguish cash received, amounts due, verified payments and outstanding receivables.

## 6. Property sales lifecycle

### 6.1 Sales pipeline
1. Confirm that the property is eligible for sale under university authority.
2. Verify title / asset file and legal constraints.
3. Record valuation and approved asking-price information.
4. Prepare public listing and obtain publication approval.
5. Receive buyer inquiry and log buyer identity in a private record.
6. Perform eligibility, identity and compliance checks under university policy.
7. Record offer / expression of interest and negotiation history.
8. Complete legal, finance and property due diligence.
9. Route decision to authorized approving body.
10. Issue approved sale agreement and record signatures.
11. Monitor deposits / installments and receipt verification.
12. Complete transfer / handover with supporting documents.
13. Close transaction, archive records and mark the property Sold only after all required approvals and transfer evidence are recorded.

### 6.2 Sales stages
- Draft / not published
- Published
- Interest received
- Viewing / information requested
- Buyer review
- Offer received
- Due diligence
- Awaiting institutional approval
- Agreement preparation
- Awaiting signature
- Payment in progress
- Transfer pending
- Completed / Sold
- Rejected / Withdrawn / Cancelled

### 6.3 Sales pipeline controls
- Assigned property officer and responsible campus
- Stage entry date, next action, owner and due date
- Offer history, valuation and approved price disclosure
- Legal / financial checklist
- Conflict-of-interest declaration where policy requires it
- Approval history and signed decision record
- Sale proceeds and payment reconciliation
- Restrict “Sold” transition to authorized roles and required evidence.

## 7. Property registry and asset maintenance

### 7.1 Core property profile
- Asset ID, campus, property name and unit number
- Asset type and permitted use
- Address, map coordinates and public-safe location
- Ownership / custody and asset-register reference
- Building, floor, unit and land area
- Room and facility details
- Current condition, inspection date and supporting photographs
- Availability, occupancy and publication status
- Utilities / meter references and maintenance history
- Documents, valuation and insurance metadata where applicable

### 7.2 Property states
- Draft
- Verification pending
- Approved / ready
- Available
- Reserved
- Occupied / rented
- Sale pending
- Sold / transferred
- Under maintenance
- Temporarily unavailable
- Retired / archived

Availability, public visibility and legal ownership state must be separate fields; do not infer one from another.

### 7.3 Maintenance workflow
- Tenant/staff request and category
- Priority and safety impact
- Property/unit and campus
- Photos and incident notes
- Assignment, contractor/vendor and target date
- Estimate, approval and actual expense
- Work order status: New, Triaged, Assigned, In progress, On hold, Completed, Verified, Cancelled
- Completion evidence and requester confirmation
- Repeat-issue and asset maintenance history

## 8. Dashboards and reporting

### University leadership
- Total portfolio by campus and asset type
- Current availability, occupancy and property condition
- Rent received, rent due, arrears and collection trend
- Sales pipeline and completed disposals
- Maintenance expenditure and major risks
- Key exceptions and overdue approvals

### Property office
- Available units and publication queue
- Viewing requests and rental applications
- Active, expiring and terminated leases
- Sales inquiries and pipeline ageing
- Work orders, inspections and property status

### Finance office
- Due / overdue accounts receivable
- Payments awaiting verification
- Partial payments, disputes, waivers and reversals
- Reconciliation exceptions
- Rent and sale receipts by campus, period and asset

### Maintenance office
- Open work orders by priority and campus
- Response and completion time
- Repeat faults and vendor performance
- Planned maintenance schedule and costs

### Standard exports
- Property inventory
- Occupancy and availability
- Tenant and lease register
- Rent schedule and arrears
- Verified receipt register
- Sales pipeline and sale completion report
- Maintenance history and expenditure
- Campus and annual financial summary

Reports should allow filters by campus, property type, date range, status and responsible team. Export permissions must follow role-based access rules.

## 9. Roles and permissions

- Super Administrator: user/role setup, system configuration and global access.
- Property Director: portfolio-wide oversight, approvals and policy-controlled decisions.
- Property Officer: property records, listings, viewings, applications and agreement preparation.
- Finance Officer: charges, receipts, verification, reconciliation and finance reports.
- Maintenance Officer: inspections, work orders, assignments and maintenance close-out.
- Sales Officer: buyer inquiries, sales pipeline and sale-document coordination.
- Auditor: read-only audit trail and approved reports.
- Tenant: own agreements, own payment schedule, own receipts and own maintenance requests only.
- Buyer / Applicant: own inquiry and application status only.
- Public Visitor: public listing and public-safe information only.

Use server-enforced permissions, not merely hidden navigation items. Apply least privilege and campus scope where appropriate.

## 10. Localization and Ethiopia-specific considerations

- English and Amharic user interface.
- Plan for Gregorian and Ethiopian calendar display; preserve canonical ISO dates in storage.
- Africa/Addis_Ababa timezone for displayed local times.
- ETB as the initial display currency; currency model should be extensible.
- Use locally relevant location hierarchy: region, zone, city/town, sub-city/district, campus, site and building.
- Confirm official university terminology, campus names and property categories before final data seeding.
- Do not hard-code an online payment provider. Confirm provider availability, university finance policy and reconciliation needs first.

## 11. Security, privacy and audit requirements

- Server-side authentication; MFA for privileged staff.
- Role- and campus-scoped authorization.
- Secure password and session management.
- Private document storage with expiring access URLs.
- Encryption in transit and at rest, managed secrets and backups.
- Immutable audit log: actor, timestamp, action, record, before/after values and reason.
- Data retention and deletion policy approved by the university.
- Do not place tenant IDs, personal contact data, receipts, lease documents or internal approval notes in public HTML or client-side state.
- Validate and sanitize user input; protect against CSRF, XSS, injection and file-upload abuse.
- Logging must avoid credentials, payment secrets and unnecessary personal data.

## 12. Technical direction

- Web: Next.js App Router + TypeScript.
- API: NestJS or a similarly structured TypeScript server.
- Database: PostgreSQL with Prisma migrations.
- Mobile: React Native / Expo after the core workflows stabilize.
- Authentication: secure server sessions / token strategy, MFA for privileged roles.
- Storage: private S3-compatible object storage for documents and media.
- API contract: OpenAPI / Swagger.
- Mapping: OpenStreetMap-based map display, subject to location privacy policy.
- Hosting: university-approved hosting and backup environment.

## 13. Current repository implementation

- `/` — animated public-facing showcase and property discovery preview.
- `/workspace` — private operations UI prototype.
- Workspace screens currently include Overview, Properties, Tenants & agreements, Lease monitoring, Sales pipeline, Payments, Maintenance, Marketplace, Reports, Documents and Settings.
- Public cards and workspace metrics use illustrative sample content. They are not live Harambe University property records.
- Add-property currently updates component/browser state only; it is not persisted to a shared database.
- No production authentication, PostgreSQL database, document storage, payment gateway, email/SMS notifications or approval service is connected yet.

## 14. Production acceptance criteria

- Public users can see only approved, publishable listings.
- A property cannot be simultaneously marked Available, Occupied and Sold.
- Rental agreement activation requires configured approval/signature rules.
- Payment state changes require evidence and authorized finance verification.
- Sales completion requires authority approval, financial completion and transfer evidence.
- Every sensitive action writes an audit event.
- Every staff page enforces permissions on the server.
- Tenant and buyer accounts can only access their own data.
- Campus-scoped users cannot access unauthorized campuses.
- All reports reconcile to underlying property, agreement, payment and sale records.
- Amharic / English layouts work on mobile and desktop.
- Reduced-motion settings are respected; animations never block access to content or controls.

## 15. Decisions still required from Harambe University

- Official logo, approved brand guide and approved institutional color use.
- Confirmed campus/site list and property taxonomy.
- Rental, sales, eligibility and approval policies.
- Required legal document templates and retention periods.
- Finance posting, receipt verification and reconciliation rules.
- Selected payment provider and merchant approval, if online payment is desired.
- Hosting, backup, privacy and security standards.
- Staff directory, role assignments and sign-in method.
- Official Amharic terminology and calendar display requirements.
