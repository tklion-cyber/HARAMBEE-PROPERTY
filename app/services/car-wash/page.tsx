import Link from "next/link";
import { ArrowRight, CarFront, CheckCircle2, Clock3, Droplets, MapPin, ShieldCheck, Sparkles, Wrench, SprayCan, ClipboardCheck, Recycle, Users, Camera, CircleDollarSign, Gauge } from "lucide-react";
import { PageShell } from "../../../components/page-shell";
import { CarWashEstimator } from "../../../components/service-estimators";

const menu = [
  ["Exterior wash","Pre-rinse, body wash, wheel and tyre cleaning, rinse and exterior finish care.","Indicative 20–30 min","Everyday care"],
  ["Interior refresh","Vacuuming, mats, dashboard and console wipe-down, glass and interior surface cleaning.","Indicative 25–40 min","Cabin care"],
  ["Full wash","Combined exterior and interior cleaning for a complete vehicle refresh.","Indicative 40–60 min","Popular service"],
  ["Premium detailing","A more detailed interior and exterior treatment, subject to vehicle condition and inspection.","Time confirmed after assessment","Premium care"],
  ["Fleet wash","Coordinated cleaning for operator and approved fleet vehicles, with agreed service windows.","Scheduled by fleet size","Fleet service"],
  ["Specialist add-ons","Optional services such as upholstery spot treatment, tyre dressing or protective finish where offered.","Confirmed at assessment","Optional extras"]
];
const sites = [
  ["Bishoftu Central Car Wash","Bishoftu · Central district","Proposed primary location for individual vehicles and business fleet.","Demo capacity: 3 wash bays · exterior, interior and full wash · queue and hours not live."],
  ["Adama City Vehicle Care","Adama · City service area","Proposed service point for local customers and approved fleet vehicles.","Demo capacity: 2 wash bays · sedan, SUV and pickup menu · final packages and tariffs pending."],
  ["Main Campus Auto Care","Bishoftu · Main campus service area","Proposed convenience wash point for campus visitors and authorised staff.","Demo capacity: 2 wash bays · exterior wash and interior refresh · booking rules to be approved."],
  ["Campus 02 Wash & Detail","Bishoftu · Campus 02","Proposed vehicle-care point for the second campus service zone.","Demo capacity: 2 wash bays · full wash and detailing assessment · water-reclaim design required."],
  ["Adama Staff Fleet Wash","Adama · Staff and fleet parking area","Proposed scheduled service for approved university and department fleets.","Demo capacity: fleet booking windows · consolidated job cards · operator capacity to be confirmed."]
];
const journey = [
  "Choose a service location and review the confirmed menu, opening hours and booking rules.",
  "Select a vehicle category and the wash, interior or detailing service requested.",
  "Request a booking or join the on-site queue, subject to actual capacity and availability.",
  "The attendant performs a walk-around check and confirms the scope, condition, add-ons and price.",
  "The team completes the job and performs a final quality inspection before notifying the customer.",
  "Collect the vehicle, review the completion record, pay through the approved channel and keep the receipt."
];
const controls = [
  ["Booking & queue board","Track appointment requests, walk-ins, estimated wait, bay assignment, vehicle registration, service package and promised collection window."],
  ["Vehicle check-in","Record vehicle type, registration, visible pre-existing damage, customer instructions, valuables policy and check-in photos with consent."],
  ["Job card & service scope","Create a job number with requested work, approved add-ons, quoted amount, assigned staff, start time and completion checklist."],
  ["Quality assurance","Use a consistent inspection checklist for exterior finish, wheels, glass, interior surfaces, mats, windows and customer-specific requests."],
  ["Payment & reconciliation","Record quote, approved changes, payment method, receipt, refund or adjustment and end-of-day cash/card/mobile settlement."],
  ["Equipment & supplies","Monitor pressure washers, vacuum units, hoses, filters, nozzles, detergents, PPE and consumables; log faults and planned servicing."]
];
export default function CarWashPage() {
  return <PageShell>
    <section className="service-detail-hero wash-service-hero">
      <div className="service-detail-copy">
        <span className="eyebrow-line"><i/> VEHICLE CARE / CAR WASH</span>
        <span className="service-detail-icon"><Droplets/></span>
        <h1>A cleaner drive.<br/><em>A smoother day.</em></h1>
        <p>Explore HARAMBEE PROPERTY vehicle-care services—from everyday exterior washes and interior refreshes to premium detailing and fleet care. Clear service descriptions and a consistent check-in process help customers know what is included before work begins.</p>
        <div className="service-detail-actions"><Link className="public-btn-primary" href="/contact?service=car-wash">Request a car wash <ArrowRight size={15}/></Link><Link className="public-btn-secondary" href="/workspace?demo=employee">Employee operations <Wrench size={15}/></Link></div>
        <small className="service-detail-caption">INDEPENDENT PLATFORM · SERVICE LOCATIONS · BOOKING & JOB TRACKING</small>
      </div>
      <div className="wash-hero-art"><div className="wash-glow"/><div className="wash-car"><CarFront size={108}/></div><div className="wash-bubble bubble-a"/><div className="wash-bubble bubble-b"/><div className="wash-bubble bubble-c"/><span className="wash-art-label"><Sparkles size={14}/> VEHICLE CARE</span></div>
    </section>

    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">01 / SERVICE MENU</span><h2>Choose the care<br/><em>your vehicle needs.</em></h2></div><p>Service descriptions and estimated durations are planning examples, not confirmed prices or service guarantees. Final menu, price and completion estimate should be confirmed at the selected location after checking vehicle size and condition.</p></div>
      <div className="wash-menu-grid">{menu.map((s,i)=><article className="wash-menu-card" key={s[0]}><div><span>0{i+1}</span><small>{s[3]}</small></div><h3>{s[0]}</h3><p>{s[1]}</p><footer><span><Clock3 size={13}/>{s[2]}</span><span>Price confirmed on site</span></footer></article>)}</div>
    </section>

    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">02 / WHAT A SERVICE CAN INCLUDE</span><h2>Clear scope.<br/><em>No surprises.</em></h2></div><p>Publish a checklist beside each package so customers can compare services. The final inclusions should be confirmed by the service operator and displayed with any exclusions or vehicle-size surcharges.</p></div>
      <div className="service-feature-grid">
        {[[<SprayCan/>,"Exterior process","Pre-rinse, approved detergent application, body wash, wheel cleaning, controlled rinse and drying. Avoid abrasive tools and use separate cloths for paintwork and wheels."],[<Sparkles/>,"Interior process","Remove loose rubbish, vacuum seats and floors, clean mats, wipe suitable hard surfaces and finish interior glass. Sensitive materials require product compatibility checks."],[<CarFront/>,"Detailing options","Offer optional deep-cleaning or protective services only when trained staff, suitable products and a clear customer-approved scope are available."],[<Users/>,"Fleet programmes","Set vehicle lists, booking windows, service levels, approval contacts and consolidated reporting for business departments and authorised fleet users."]].map((x,i)=><article key={i}>{x[0]}<h3>{x[1]}</h3><p>{x[2]}</p></article>)}
      </div>
    </section>

    <section className="section-wrap service-location-section">
      <div className="section-intro"><div><span className="section-kicker">03 / SERVICE LOCATIONS</span><h2>Vehicle care<br/><em>close to you.</em></h2></div><p>These are proposed HARAMBEE PROPERTY service locations. Exact addresses, opening hours, contact details, bay capacity and live operating availability require operator confirmation.</p></div>
      <div className="service-location-grid wash-locations">{sites.map((s,i)=><article className="service-location-card" key={s[0]}><div className="service-location-top"><span>0{i+1}</span><span className="service-location-icon"><CarFront/></span></div><h3>{s[0]}</h3><p className="service-location-campus"><MapPin size={13}/>{s[1]}</p><p>{s[2]}</p><dl><div><dt>Service coverage</dt><dd>{s[3]}</dd></div></dl><span className="service-status-planned">PROPOSED SERVICE DIRECTORY</span><a className="location-map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s[1])}`} target="_blank" rel="noreferrer"><MapPin size={13}/> Find this area on map</a></article>)}</div>
    </section>

    <CarWashEstimator/>

    <section className="section-wrap service-process-section">
      <div className="section-intro"><div><span className="section-kicker">04 / CUSTOMER JOURNEY</span><h2>Simple from<br/><em>booking to collection.</em></h2></div><p>A clear job flow keeps customers informed and helps staff coordinate work, quality checks and payment.</p></div>
      <ol className="service-process-list">{journey.map((s,i)=><li key={s}><span>0{i+1}</span><p>{s}</p><CheckCircle2/></li>)}</ol>
    </section>

    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">05 / CARE, SAFETY & CUSTOMER TRUST</span><h2>Protect the vehicle<br/><em>and the people.</em></h2></div><p>Good vehicle care includes safe chemical handling, suitable equipment, trained staff, clear customer approvals and a documented way to resolve concerns.</p></div>
      <div className="service-feature-grid">
        {[[<ClipboardCheck/>,"Check-in condition report","Record visible scratches, dents, cracked glass, loose trim and customer-declared concerns before work starts. Take time-stamped photos where the customer agrees."],[<ShieldCheck/>,"Chemical & staff safety","Keep product labels and safety data available, follow dilution instructions, use suitable gloves/eye protection and train staff on storage, spills and first aid."],[<Camera/>,"Damage or complaint process","Pause work, notify the supervisor, record the customer's concern, preserve relevant photos and job details, and follow the operator's incident and claims procedure."],[<Wrench/>,"Equipment checks","Inspect hoses, pressure lines, electrical connections, vacuum units, brushes and nozzles. Remove damaged equipment from service and record repair clearance."]].map((x,i)=><article key={i}>{x[0]}<h3>{x[1]}</h3><p>{x[2]}</p></article>)}
      </div>
    </section>

    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">06 / WATER & ENVIRONMENT</span><h2>Cleaner operations.<br/><em>Smarter water use.</em></h2></div><p>Water efficiency and wastewater control should be built into the site design, not treated as an afterthought. Final drainage and discharge arrangements must follow local approvals and qualified engineering advice.</p></div>
      <div className="service-feature-grid">
        {[[<Droplets/>,"Use water deliberately","Fit trigger-controlled or automatic shut-off nozzles, repair leaks quickly, monitor consumption and train staff not to leave hoses running."],[<Recycle/>,"Plan water reuse","Assess filtration and reclaim systems where technically and economically suitable. Reclaimed water quality must match the intended wash stage and equipment requirements."],[<ShieldCheck/>,"Capture wash water","Use a properly designed wash bay and drainage system. Do not allow detergent, oil, grease or sediment-laden wash water to flow into storm drains, streets or open ground."],[<Gauge/>,"Measure performance","Track litres used per vehicle, reclaim-water share, chemical consumption, leaks, interceptor inspections and waste removal records."]].map((x,i)=><article key={i}>{x[0]}<h3>{x[1]}</h3><p>{x[2]}</p></article>)}
      </div>
      <p className="catalog-note"><ShieldCheck/> Environmental note: wastewater capture, oil/solids separation, approved discharge and maintenance requirements depend on the local sewer and environmental authority. The operator should confirm the correct design and disposal route before operating a wash facility.</p>
    </section>

    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">07 / EMPLOYEE OPERATIONS</span><h2>Every job visible.<br/><em>Every team accountable.</em></h2></div><p>Authorised employees manage service locations, packages, bookings, queue position, vehicle/job records, staff assignments, quality checks, payments, refunds and daily performance from the same employee workspace.</p></div>
      <div className="service-location-grid">{controls.map((x,i)=><article className="service-location-card" key={x[0]}><div className="service-location-top"><span>0{i+1}</span><span className="service-location-icon"><ClipboardCheck/></span></div><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div>
    </section>

    <section className="service-operations-band wash-operations-band">
      <div><span className="section-kicker">08 / SERVICE PERFORMANCE</span><h2>Measure quality.<br/><em>Improve every visit.</em></h2><p>Managers can review vehicles completed, average turnaround time, queue length, repeat visits, customer feedback, rework rate, water use per vehicle, chemical stock, staff productivity and revenue by service type. Access should be role-based, with an audit trail for price changes, refunds and job edits.</p><div className="service-operations-tags">{["Booking & queue board","Vehicle & job records","Team & shift assignments","Service menu & pricing","Quality checks","Payment & daily reports","Water & supply tracking","Customer feedback"].map(t=><span key={t}>{t}</span>)}</div><Link className="public-btn-primary" href="/workspace?demo=employee">Open employee workspace <ArrowRight size={15}/></Link></div>
      <div className="service-ops-panel"><div><span className="service-live-dot"/> OPERATIONS MODULE</div><article><small>JOB LIFECYCLE</small><b>Queued · In service · Quality check · Complete</b></article><article><small>TEAM CONTROL</small><b>Technician · Supervisor · Shift</b></article><article><small>PAYMENT CONTROL</small><b>Quoted · Paid · Pending · Refunded</b></article><article><small>SERVICE QUALITY</small><b>Inspection · Feedback · Rework</b></article><p><ShieldCheck/> Live booking, payment and staff scheduling integrations are not yet connected.</p></div>
    </section>
    <section className="inner-cta"><h2>Ready to care for<br/>your vehicle?</h2><Link className="public-btn-primary" href="/contact?service=car-wash">Contact the service team <ArrowRight size={15}/></Link></section>
  </PageShell>;
}
