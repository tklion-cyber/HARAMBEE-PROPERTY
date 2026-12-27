import Link from "next/link";
import { Activity, ArrowRight, BatteryCharging, CheckCircle2, CircleDollarSign, Clock3, MapPin, PlugZap, ShieldCheck, Zap, Cable, Gauge, Accessibility, Wrench, ThermometerSun, Receipt, ClipboardCheck } from "lucide-react";
import { PageShell } from "../../../components/page-shell";
import { EvChargingEstimator, EvPortBoard } from "../../../components/service-estimators";

const campusMap="https://www.google.com/maps?q=Harambee+University+99999+Harambe+Avenue+Nazret+Ethiopia&output=embed";
const campusDirections="https://www.google.com/maps/search/?api=1&query=Harambee+University+99999+Harambe+Avenue+Nazret+Ethiopia";
const adamaDirections="https://www.google.com/maps/search/?api=1&query=EEU+EV+charging+station+Adama+Ethiopia";

const journey = [
  "Choose a service location and review its access instructions, operating hours and any parking rules.",
  "Check connector compatibility, rated power, port status and the estimated charging conditions.",
  "Park in the marked bay, inspect the cable and connector, then connect without forcing the plug.",
  "Start the session using the approved station process and confirm that the charger indicates an active session.",
  "Monitor elapsed time and energy delivered; stop the session before disconnecting the connector.",
  "Review the session summary, pay through the approved approved payment channel and retain the receipt."
];
const operating = [
  ["Site & asset register","Record city, exact location, charger make/model, serial number, rated output, connector, warranty, commissioning date and responsible team."],
  ["Port availability","Use clear states: Available, Preparing, Charging, Finishing, Reserved, Faulted, Offline and Out of service. Show the last update time."],
  ["Session record","Keep a unique session ID, user or fleet reference, charger/port, start and end time, meter readings, kWh delivered, tariff and final amount."],
  ["Fault & incident handling","Capture fault code, severity, photos, affected port, time reported, assigned technician, isolation status and resolution notes."],
  ["Energy & revenue reconciliation","Compare charger meter/session records with tariff calculations, receipts and payment settlements. Flag unmatched or adjusted transactions."],
  ["Preventive maintenance","Schedule visual checks, cable/connector inspection, enclosure cleaning, emergency-stop checks where fitted, firmware review and qualified electrical inspection."]
];
export default function ChargingPage() {
  return <PageShell>
    <section className="service-detail-hero ev-service-hero">
      <div className="service-detail-copy">
        <span className="eyebrow-line"><i/> MOBILITY / EV CHARGING</span>
        <span className="service-detail-icon"><PlugZap/></span>
        <h1>Power your journey.<br/><em>Charge with confidence.</em></h1>
        <p>Explore electric-vehicle charging through HARAMBEE PROPERTY. Compare connector types, charging time, energy use, estimated cost and port availability before you arrive.</p>
        <div className="service-detail-actions">
          <Link className="public-btn-primary" href="/contact?service=ev-charging">Enquire about charging <ArrowRight size={15}/></Link>
          <Link className="public-btn-secondary" href="/workspace?demo=employee">Employee operations <Activity size={15}/></Link>
        </div>
        <small className="service-detail-caption">INDEPENDENT PLATFORM · MULTIPLE LOCATIONS · EV CHARGING</small>
      </div>
      <div className="ev-hero-art"><div className="ev-orbit ev-orbit-one"/><div className="ev-orbit ev-orbit-two"/><div className="ev-charge-core"><BatteryCharging size={58}/><span>EV</span></div><div className="ev-energy-tag"><Zap size={14}/> ELECTRIC MOBILITY</div></div>
    </section>

    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">01 / SERVICE OVERVIEW</span><h2>Charging made<br/><em>easy to understand.</em></h2></div><p>Drivers need dependable information before arriving; operators need a complete record after every session. The service model connects location guidance, charger status, session records, maintenance and financial controls.</p></div>
      <div className="service-feature-grid ev-service-actions-grid">
        <Link className="ev-service-action" href="/services/charging-locations"><span className="ev-action-icon"><MapPin/></span><span className="ev-action-copy"><small>01 / FIND A CHARGER</small><h3>Location directory</h3><p>Open verified campus and public-network locations, view the map, and get turn-by-turn directions.</p><b>Explore locations <ArrowRight size={14}/></b></span></Link>
        <Link className="ev-service-action" href="/services/charging-information"><span className="ev-action-icon"><PlugZap/></span><span className="ev-action-copy"><small>02 / PORT CAPACITY</small><h3>Charging information</h3><p>See connector type, rated power, bay capacity, occupancy data availability and estimated charging time.</p><b>View station capacity <ArrowRight size={14}/></b></span></Link>
        <Link className="ev-service-action" href="/services/station-visibility"><span className="ev-action-icon"><Activity/></span><span className="ev-action-copy"><small>03 / YOUR VEHICLE</small><h3>Station visibility</h3><p>Enter your vehicle ID to follow a sample session, battery progress, estimated finish time and charging health.</p><b>Monitor a session <ArrowRight size={14}/></b></span></Link>
        <Link className="ev-service-action" href="/services/charging-payment"><span className="ev-action-icon"><CircleDollarSign/></span><span className="ev-action-copy"><small>04 / SESSION BILLING</small><h3>Transparent billing</h3><p>Review energy used, the tariff basis, your balance, payment options and a sample receipt.</p><b>Review payment <ArrowRight size={14}/></b></span></Link>
      </div>
    </section>

    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">02 / CHARGER TYPES</span><h2>Choose the right<br/><em>charging experience.</em></h2></div><p>Charging speed depends on the vehicle, onboard charger, station output, electrical supply, battery condition and other active loads. The actual rate is limited by the lower capability of the vehicle or charger.</p></div>
      <div className="service-feature-grid ev-method-grid">
        {[[<Cable/>,"AC destination charging","Typically suited to longer stays such as staff parking and offices. The vehicle's onboard AC charger and the station's rated output determine the actual rate.","A 22 kW AC point can only deliver up to the vehicle's supported AC input and the site limit. A vehicle limited to 7 kW will not charge at 22 kW."],[<Zap/>,"DC fast charging","Designed for shorter stops where the vehicle and site support higher-power DC delivery.","Confirm the exact vehicle inlet and DC protocol before arrival. Not every EV or plug-in hybrid accepts DC fast charging."],[<Gauge/>,"Power sharing & load management","A site controller can distribute available electrical capacity across active ports.","When several ports share a site limit, each vehicle's displayed power may reduce as other vehicles connect."],[<Accessibility/>,"Accessible, clear bay design","Safe pedestrian routes, bay dimensions, lighting, signage, cable reach and accessible controls should be part of the design.","The charging bay should remain clear of obstructions, with cables routed to reduce trip hazards and emergency access kept open."]].map((x,i)=><article className="ev-method-card" key={i}><div className="ev-method-heading">{x[0]}<span>0{i+1}</span></div><h3>{x[1]}</h3><p>{x[2]}</p><details><summary>More about this method <ArrowRight size={13}/></summary><p>{x[3]}</p></details></article>)}
      </div>
      <p className="catalog-note"><ShieldCheck/> Planning note: charger levels, connector standards, electrical ratings and installation requirements must be selected by qualified professionals for the local vehicle fleet and applicable Ethiopian requirements. No charger specification or charging time is being promised on this preview.</p>
    </section>

    <section className="section-wrap service-location-section" id="location-directory">
      <div className="section-intro"><div><span className="section-kicker">03 / HARAMBEE & NEARBY CHARGING LOCATIONS</span><h2>Find a charger.<br/><em>Know where you are going.</em></h2></div><p>Online directory research identifies one charging point specifically listed at Harambee University in Nazret/Adama. The page lists one Type 2 connector rated at 22 kW. A separate EEU public-network map also lists an Adama station; its exact pin and live status should be confirmed on the operator map.</p></div>
      <div className="ev-location-feature-grid">
        <article className="service-location-card ev-verified-location"><div className="service-location-top"><span>HARAMBEE UNIVERSITY · CAMPUS</span><span className="service-location-icon"><BatteryCharging/></span></div><h3>Harambee University Charging Point</h3><p className="service-location-campus"><MapPin size={13}/>99999 Harambe Avenue, Nazret / East Shewa, Ethiopia</p><div className="ev-location-specs"><span><b>01</b><small>Listed connector</small></span><span><b>Type 2</b><small>Connector</small></span><span><b>22 kW</b><small>Rated power</small></span></div><p>External charging directory listing last updated 02 December 2024. Live occupancy, current operational status, tariff unit and access hours are not confirmed by the source.</p><span className="service-status-planned">DIRECTORY-VERIFIED · LIVE STATUS UNAVAILABLE</span><div className="ev-location-actions"><a className="location-map-link" href={campusDirections} target="_blank" rel="noreferrer"><MapPin size={13}/> Open in Google Maps</a><a className="location-map-link" href="https://www.electromaps.com/en/charging-stations/ethiopia/east-shewa/nazret/harambee-university-harambe-avenue" target="_blank" rel="noreferrer">Station details ↗</a></div></article>
        <article className="service-location-card"><div className="service-location-top"><span>PUBLIC NETWORK · EEU</span><span className="service-location-icon"><MapPin/></span></div><h3>EEU Adama Public Charging Station</h3><p className="service-location-campus"><MapPin size={13}/>Adama, Oromia, Ethiopia</p><div className="ev-location-specs"><span><b>Listed</b><small>On EEU map</small></span><span><b>Details</b><small>Confirm on operator map</small></span></div><p>EEU's official station directory includes Adama among its public EV charging locations. The public directory does not expose an exact address, connector count or live port occupancy in its text listing.</p><span className="service-status-planned">EXTERNAL OPERATOR · VERIFY BEFORE TRAVEL</span><div className="ev-location-actions"><a className="location-map-link" href={adamaDirections} target="_blank" rel="noreferrer"><MapPin size={13}/> Search in Google Maps</a><a className="location-map-link" href="https://www.eeu.gov.et/en/ev-charging" target="_blank" rel="noreferrer">EEU official station map ↗</a></div></article>
      </div>
      <div className="ev-map-panel"><div><span className="section-kicker">GOOGLE MAPS · HARAMBEE UNIVERSITY</span><h3>Open the campus location</h3><p>Use the embedded map to preview the campus area, then open Google Maps for navigation and route planning.</p><a className="public-btn-primary" href={campusDirections} target="_blank" rel="noreferrer">Get directions <ArrowRight size={14}/></a></div><iframe title="Harambee University charging point location on Google Maps" src={campusMap} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div>
      <p className="catalog-note"><ShieldCheck/> Location sources: <a href="https://www.electromaps.com/en/charging-stations/ethiopia/east-shewa/nazret/harambee-university-harambe-avenue" target="_blank" rel="noreferrer">Electromaps — Harambee University</a> and <a href="https://www.eeu.gov.et/en/ev-charging" target="_blank" rel="noreferrer">Ethiopian Electric Utility — EV charging map</a>. This website does not yet receive live station telemetry.</p>
    </section>
    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">04 / ETHIOPIA PUBLIC CHARGING NETWORK</span><h2>Know the public<br/><em>stations around you.</em></h2></div><p>These are external public-network references, not Harambe-owned chargers. Check the operator's live map and station display before travelling; status, connector fit, power and price can change.</p></div>
      <div className="service-location-grid">
        <article className="service-location-card"><div className="service-location-top"><span>PUBLIC NETWORK</span><span className="service-location-icon"><MapPin/></span></div><h3>Bishoftu 1</h3><p>EEU-listed public EV charging station · Bishoftu.</p><span className="service-status-planned">EXTERNAL OPERATOR · VERIFY LIVE STATUS</span></article>
        <article className="service-location-card"><div className="service-location-top"><span>PUBLIC NETWORK</span><span className="service-location-icon"><MapPin/></span></div><h3>Bishoftu 2</h3><p>Second EEU-listed public charging location in Bishoftu.</p><span className="service-status-planned">EXTERNAL OPERATOR · VERIFY LIVE STATUS</span></article>
        <article className="service-location-card"><div className="service-location-top"><span>PUBLIC NETWORK</span><span className="service-location-icon"><MapPin/></span></div><h3>Adama</h3><p>EEU public network lists an Adama station. Ethio telecom separately announced a 12-vehicle super-fast site on Welenchiti Street, past Derartu Square.</p><span className="service-status-planned">EXTERNAL OPERATORS · VERIFY CONNECTOR</span></article>
      </div>
      <p className="catalog-note"><ShieldCheck/> Official operator maps: <a href="https://www.eeu.gov.et/en/ev-charging" target="_blank" rel="noreferrer">EEU charging station map</a>. For an Adama super-fast option, check <a href="https://www.ethiotelecom.et/ethio-telecom-ev-charging-station-launch-in-adama-city/" target="_blank" rel="noreferrer">Ethio telecom's station announcement</a>. The Harambe app does not currently receive their live port telemetry.</p>
    </section>
    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">05 / VEHICLE COMPATIBILITY</span><h2>Match the vehicle<br/><em>before you drive.</em></h2></div><p>Battery capacity alone does not establish compatibility. Drivers must confirm the actual market version, inlet/connector, AC onboard-charger limit, DC acceptance rate and charging protocol from the vehicle manual or manufacturer.</p></div>
      <div className="service-feature-grid">
        <article><BatteryCharging/><h3>BYD Yuan Plus · 430 km version</h3><p>BYD Ethiopia's published specification lists a 49.92 kWh battery, up to 70 kW DC charging and a stated 30–80% DC session of around 30 minutes under specified room-temperature conditions.</p></article>
        <article><BatteryCharging/><h3>BYD Yuan Plus · 510 km version</h3><p>BYD Ethiopia's published specification lists a 60.48 kWh battery, up to 80 kW DC charging and a stated 30–80% DC session of around 30 minutes under specified room-temperature conditions.</p></article>
        <article><PlugZap/><h3>Connector check</h3><p>Do not rely on a model name alone. Different model years and import markets can use different inlets or charging limits. Match the station connector to the car's actual inlet and approved cable.</p></article>
        <article><Gauge/><h3>Fast charger does not mean constant power</h3><p>A 180 kW dispenser cannot force 180 kW into a car limited to 70 kW. Battery temperature, state of charge, power sharing and the vehicle's charging curve may reduce actual power.</p></article>
      </div>
      <p className="catalog-note">Manufacturer specifications are reference figures, not a promise of range or charging time in Ethiopian road, weather or station conditions. Confirm the exact trim and warranty market with the dealer.</p>
    </section>
    <EvPortBoard/>
    <EvChargingEstimator/>

    <section className="section-wrap service-process-section">
      <div className="section-intro"><div><span className="section-kicker">04 / DRIVER JOURNEY</span><h2>From arrival<br/><em>to completed charge.</em></h2></div><p>A consistent process helps drivers understand what to expect and gives the operator a traceable operational record.</p></div>
      <ol className="service-process-list">{journey.map((s,i)=><li key={s}><span>0{i+1}</span><p>{s}</p><CheckCircle2/></li>)}</ol>
    </section>

    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">05 / SAFETY & DRIVER GUIDANCE</span><h2>Safety is part<br/><em>of every session.</em></h2></div><p>Charging equipment is electrical infrastructure. Public guidance should be short, visible and consistent with the station manufacturer's instructions and the operator's approved safety procedures.</p></div>
      <div className="service-feature-grid">
        {[[<ShieldCheck/>,"Before connecting","Use only a compatible, undamaged connector. Check the cable and plug for visible damage; do not use equipment that appears damaged, wet beyond its rated conditions or unsafe."],[<PlugZap/>,"During charging","Keep cables out of pedestrian routes, do not use extension leads or adapters unless explicitly approved by the equipment manufacturer, and never force a locked connector."],[<ThermometerSun/>,"If something is wrong","Stop using the station if there is unusual heat, smell, noise, visible damage, smoke or repeated fault indication. Move away and contact the site operator or emergency services as appropriate."],[<Receipt/>,"When finished","End the session using the approved procedure, wait for the connector to unlock, return the cable to its holder and check that the bay is clear."]].map((x,i)=><article key={i}>{x[0]}<h3>{x[1]}</h3><p>{x[2]}</p></article>)}
      </div>
    </section>

    <section className="section-wrap service-detail-section">
      <div className="section-intro"><div><span className="section-kicker">06 / EMPLOYEE OPERATING MODEL</span><h2>Run the network<br/><em>with clear controls.</em></h2></div><p>Authorised employees should be able to manage the service lifecycle from site commissioning through daily operation, maintenance and financial closeout.</p></div>
      <div className="service-location-grid">{operating.map((x,i)=><article className="service-location-card" key={x[0]}><div className="service-location-top"><span>0{i+1}</span><span className="service-location-icon"><ClipboardCheck/></span></div><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div>
    </section>

    <section className="service-operations-band">
      <div><span className="section-kicker">07 / EMPLOYEE COMMAND & REPORTING</span><h2>One service. A complete<br/><em>operations picture.</em></h2><p>Operational dashboards can show port uptime, active sessions, kWh delivered, energy cost, billed revenue, payment exceptions, faults awaiting action, maintenance due and utilisation by campus. Role permissions should separate attendants, technicians, finance reviewers and service managers.</p><div className="service-operations-tags">{["Site & port register","Session monitoring","Fault & maintenance log","Tariff & payment control","Operator assignments","Energy & revenue reports","Uptime & utilisation","Audit history"].map(t=><span key={t}>{t}</span>)}</div><Link className="public-btn-primary" href="/workspace?demo=employee">Open employee workspace <ArrowRight size={15}/></Link></div>
      <div className="service-ops-panel"><div><span className="service-live-dot"/> OPERATIONS MODULE</div><article><small>PORT STATUS</small><b>Available · Charging · Faulted · Offline</b></article><article><small>SESSION RECORD</small><b>Vehicle · Start · kWh · Duration</b></article><article><small>FINANCIAL CONTROL</small><b>Tariff · Charge · Receipt · Reconciliation</b></article><article><small>ASSET CARE</small><b>Inspection · Fault · Maintenance</b></article><p><ShieldCheck/> Live charger hardware, telemetry and payment integrations are not yet connected.</p></div>
    </section>
    <section className="inner-cta"><h2>Need charging information<br/>for your location?</h2><Link className="public-btn-primary" href="/contact?service=ev-charging">Contact the service team <ArrowRight size={15}/></Link></section>
  </PageShell>;
}
