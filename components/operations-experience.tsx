"use client";

import { useMemo, useState } from "react";
import { ArrowRight, BatteryCharging, Building2, CalendarClock, CarFront, Check, Clock3, Filter, Home, MapPin, PlugZap, Search, ShieldCheck, Store, Wallet, Waves, Zap } from "lucide-react";

type Mode = "rentals" | "charging" | "wash";
const categories = [
  { name: "All spaces", icon: Building2 },
  { name: "Apartments", icon: Home },
  { name: "Office spaces", icon: Building2 },
  { name: "Shops", icon: Store },
  { name: "Land & other", icon: MapPin },
];
const ports = [
  { id: "P01", type: "DC fast", power: "60 kW", state: "Available", vehicle: "—", remaining: "Ready now", charge: 0 },
  { id: "P02", type: "AC", power: "22 kW", state: "Occupied", vehicle: "Vehicle in session", remaining: "00:42 remaining", charge: 68 },
  { id: "P03", type: "DC fast", power: "120 kW", state: "Available", vehicle: "—", remaining: "Ready now", charge: 0 },
  { id: "P04", type: "AC", power: "22 kW", state: "Occupied", vehicle: "Vehicle in session", remaining: "01:15 remaining", charge: 34 },
];
const washServices = [
  { name: "Exterior wash", detail: "Body wash, rinse and dry", price: 350 },
  { name: "Interior refresh", detail: "Vacuum, surfaces and windows", price: 500 },
  { name: "Full wash", detail: "Exterior and interior clean", price: 750 },
  { name: "Premium detailing", detail: "Deep clean and finish treatment", price: 2200 },
];
const money = (n: number) => "ETB " + n.toLocaleString("en-US");

export function OperationsExperience({ mode }: { mode: Mode }) {
  const [category, setCategory] = useState("All spaces");
  const [intent, setIntent] = useState<"Rent" | "Sale">("Rent");
  const [search, setSearch] = useState("");
  const [campus, setCampus] = useState("All campuses");
  const [bedrooms, setBedrooms] = useState("Any bedrooms");
  const [propertySort, setPropertySort] = useState("Recommended");
  const [portFilter, setPortFilter] = useState("All ports");
  const [connectorFilter, setConnectorFilter] = useState("All connectors");
  const [washSlot, setWashSlot] = useState("10:30 AM");
  const [selectedPort, setSelectedPort] = useState("P01");
  const [reserved, setReserved] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>(["Full wash"]);
  const [vehicle, setVehicle] = useState("Sedan");
  const [booking, setBooking] = useState(false);

  const total = washServices.filter(s => selectedServices.includes(s.name)).reduce((sum, s) => sum + s.price, 0);
  const selected = ports.find(p => p.id === selectedPort) ?? ports[0];
  const visiblePorts = ports.filter(p => (portFilter === "All ports" || p.state === portFilter) && (connectorFilter === "All connectors" || p.type === connectorFilter));
  const selectedWashDuration = washServices.filter(s => selectedServices.includes(s.name)).reduce((sum, s) => sum + (s.name === "Premium detailing" ? 120 : s.name === "Full wash" ? 45 : s.name === "Interior refresh" ? 35 : 25), 0);

  if (mode === "rentals") return <div className="ops-page">
    <section className="inner-hero ops-hero"><span className="eyebrow-line"><i/> PROPERTY MARKETPLACE / RENT & SALE</span><h1>Find your next<br/><em>place to belong.</em></h1><p>Browse university-managed residential, commercial and other spaces. Listings will appear here after the property team verifies and publishes them.</p><div className="ops-hero-stats"><span><Building2/> ONE PROPERTY DIRECTORY</span><span><ShieldCheck/> VERIFIED LISTINGS ONLY</span></div></section>
    <section className="section-wrap ops-directory"><div className="ops-heading"><div><span className="section-kicker">01 / PROPERTY DIRECTORY</span><h2>Spaces for every<br/><em>way of living and working.</em></h2></div><p>Choose a category, search by keyword and switch between rental and sale opportunities.</p></div>
      <div className="ops-toolbar"><div className="ops-tabs"><button className={intent === "Rent" ? "selected" : ""} onClick={() => setIntent("Rent")}>For rent</button><button className={intent === "Sale" ? "selected" : ""} onClick={() => setIntent("Sale")}>For sale</button></div><label className="ops-search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search properties"/></label></div>
      <div className="ops-categories">{categories.map(c => <button key={c.name} className={category === c.name ? "active" : ""} onClick={() => setCategory(c.name)}><c.icon size={17}/>{c.name}</button>)}</div>
      <div className="property-filter-row"><label>Campus<select value={campus} onChange={e=>setCampus(e.target.value)}><option>All campuses</option><option>Main campus</option><option>Campus 02</option><option>Campus 03</option></select></label><label>Bedrooms<select value={bedrooms} onChange={e=>setBedrooms(e.target.value)}><option>Any bedrooms</option><option>Studio</option><option>1 bedroom</option><option>2 bedrooms</option><option>3+ bedrooms</option></select></label><label>Sort by<select value={propertySort} onChange={e=>setPropertySort(e.target.value)}><option>Recommended</option><option>Price: low to high</option><option>Price: high to low</option><option>Recently added</option></select></label><span><ShieldCheck size={14}/> Availability is staff-verified</span></div>
      <div className="ops-empty"><div className="ops-empty-icon"><Building2 size={27}/></div><span className="section-kicker">NO PUBLISHED LISTINGS YET</span><h3>{intent === "Rent" ? "Rental properties will appear here." : "Properties available for sale will appear here."}</h3><p>There are currently no verified {intent.toLowerCase()} listings connected to this public website. We will show availability, campus, size, images, pricing and enquiry details once authorised records are published.</p><div className="ops-empty-meta"><span>{category}</span><span>{campus}</span><span>{bedrooms}</span><span>{propertySort}</span><span>{search ? "Search: " + search : "All locations"}</span></div></div>
    </section>
    <section className="ops-process section-wrap"><div><span className="section-kicker">02 / A CLEAR ENQUIRY JOURNEY</span><h2>Discover. Enquire.<br/><em>Move forward.</em></h2></div><div className="ops-steps">{["Browse verified property listings","Request a viewing or submit an enquiry","Complete eligibility and document review","Review approved terms and sign an agreement"].map((s,i)=><div key={s}><b>0{i+1}</b><span>{s}</span></div>)}</div></section>
  </div>;

  if (mode === "charging") return <div className="ops-page">
    <section className="inner-hero ops-hero"><span className="eyebrow-line"><i/> MOBILITY / EV CHARGING NETWORK</span><h1>Power your drive.<br/><em>Know before you plug in.</em></h1><p>Explore charger status, connector details, estimated session times and a future-ready reservation and payment experience.</p><div className="ops-hero-stats"><span><Zap/> CHARGING OPERATIONS</span><span><BatteryCharging/> SESSION MONITORING</span></div></section>
    <section className="section-wrap ops-directory"><div className="ops-heading"><div><span className="section-kicker">01 / CHARGER AVAILABILITY</span><h2>Find an open<br/><em>charging port.</em></h2></div><p>Illustrative interface states only. Live port status and remaining time require charger hardware and a network connection.</p></div>
      <div className="charger-filter-row"><label>Availability<select value={portFilter} onChange={e=>setPortFilter(e.target.value)}><option>All ports</option><option>Available</option><option>Occupied</option></select></label><label>Connector type<select value={connectorFilter} onChange={e=>setConnectorFilter(e.target.value)}><option>All connectors</option><option>AC</option><option>DC fast</option></select></label><span><Filter size={14}/> Filter by status and connector</span></div>
      <div className="charging-summary"><div><span>PORTS IN THIS DEMO</span><b>04</b></div><div><span>AVAILABLE</span><b className="good">02</b></div><div><span>OCCUPIED</span><b>02</b></div><div><span>NETWORK STATUS</span><b className="demo-live">DEMO</b></div></div>
      <div className="ops-port-grid">{visiblePorts.map(p=><button key={p.id} onClick={()=>{setSelectedPort(p.id);setReserved(false)}} className={"ops-port "+(selectedPort===p.id?"chosen":"")}><div className="ops-port-top"><span>{p.id}</span><i className={p.state==="Available"?"available":"occupied"}/></div><PlugZap size={23}/><b>{p.state}</b><span>{p.type} · {p.power}</span><small>{p.remaining}</small>{p.state==="Occupied"&&<div className="ops-progress"><i style={{width:p.charge+"%"}}/></div>}</button>)}</div>
      <div className="ops-session-panel"><div><span className="section-kicker">02 / SELECTED PORT</span><h3>{selected.id} · {selected.type}</h3><p>{selected.state==="Available"?"This port is marked available in the demonstration.": "This port is currently shown as occupied in the demonstration."} {selected.remaining}.</p><div className="session-details"><span><Zap size={15}/> {selected.power}</span><span><Clock3 size={15}/> {selected.remaining}</span><span><BatteryCharging size={15}/> {selected.charge}% sample charge</span></div><div className="charger-cost-preview"><span>Estimated session cost preview</span><b>Metered kWh × approved tariff</b><small>Final amount is calculated from the charger meter. No tariff is configured in this prototype.</small></div></div><div className="session-action"><span className="section-kicker">RESERVATION</span><b>{selected.state==="Available"?"Ready to reserve":"Currently occupied"}</b><button disabled={selected.state!=="Available"} onClick={()=>setReserved(true)}>{reserved?<><Check size={15}/> Preview selection saved</>:"Preview reservation"}</button><small>Demo interaction only. No charger is reserved and no request is transmitted.</small></div></div>
    </section>
    <section className="section-wrap ops-billing"><div className="ops-heading"><div><span className="section-kicker">03 / ENERGY & PAYMENTS</span><h2>Transparent energy.<br/><em>Clear cost breakdown.</em></h2></div><p>The live system will calculate energy from charger meter readings, apply an approved tariff and request payment through a connected provider.</p></div><div className="billing-grid"><article><BatteryCharging/><span>ENERGY USED</span><b>kWh meter reading</b><small>Captured from charger telemetry</small></article><article><Wallet/><span>SESSION COST</span><b>Approved tariff × kWh</b><small>Taxes and fees shown separately</small></article><article><ShieldCheck/><span>PAYMENT CONTROL</span><b>Authorised payment</b><small>Receipt, reconciliation and refunds</small></article></div><p className="ops-notice">No payment will be deducted in this prototype. Automatic charging, billing and payment require a confirmed tariff, charger integration and an approved payment gateway.</p></section>
  </div>;

  return <div className="ops-page">
    <section className="inner-hero ops-hero"><span className="eyebrow-line"><i/> VEHICLE CARE / CAR WASH</span><h1>Care for every detail.<br/><em>Skip the uncertainty.</em></h1><p>See the service menu, understand the queue and request a wash appointment before arriving.</p><div className="ops-hero-stats"><span><CarFront/> VEHICLE SERVICES</span><span><CalendarClock/> QUEUE & RESERVATIONS</span></div></section>
    <section className="section-wrap ops-directory"><div className="ops-heading"><div><span className="section-kicker">01 / SERVICE MENU</span><h2>Choose your<br/><em>level of care.</em></h2></div><p>Prices below are illustrative planning values, not approved Harambe University tariffs.</p></div>
      <div className="wash-service-grid">{washServices.map(s=><label key={s.name} className={"wash-service "+(selectedServices.includes(s.name)?"chosen":"")}><input type="checkbox" checked={selectedServices.includes(s.name)} onChange={e=>setSelectedServices(old=>e.target.checked?[...old,s.name]:old.filter(x=>x!==s.name))}/><span className="wash-check">{selectedServices.includes(s.name)?<Check size={14}/>:null}</span><span className="wash-service-copy"><b>{s.name}</b><small>{s.detail}</small></span><strong>{money(s.price)}</strong></label>)}</div>
      <div className="wash-booking-grid"><div className="wash-queue"><span className="section-kicker">02 / QUEUE SNAPSHOT</span><h3>Know the waiting time.</h3><div className="queue-number"><b>03</b><span>vehicles ahead<br/>sample queue</span></div><div className="queue-meter"><i/></div><p><Clock3 size={14}/> Estimated wait: 25–40 minutes (illustrative)</p><small>Queue updates require staff check-in or an integrated queue system.</small></div><div className="wash-booking"><span className="section-kicker">03 / REQUEST A SLOT</span><h3>Plan your visit.</h3><label>Appointment time<select value={washSlot} onChange={e=>setWashSlot(e.target.value)}><option>10:30 AM</option><option>11:30 AM</option><option>01:00 PM</option><option>02:30 PM</option><option>04:00 PM</option></select></label><label>Vehicle type<select value={vehicle} onChange={e=>setVehicle(e.target.value)}><option>Sedan</option><option>SUV</option><option>Pickup</option><option>Van</option><option>Motorcycle</option></select></label><div className="wash-total"><span>Estimated service total</span><b>{money(total)}</b></div><div className="wash-duration"><span>Estimated service duration</span><b>{selectedWashDuration} min</b></div><button onClick={()=>setBooking(true)} disabled={!selectedServices.length}>{booking?<><Check size={15}/> Preview selection · {washSlot}</>:"Preview booking request"} <ArrowRight size={15}/></button><small>This preview does not submit a booking. Live schedules and payment are not connected.</small></div></div>
    </section>
    <section className="section-wrap ops-billing"><div className="ops-heading"><div><span className="section-kicker">04 / SERVICE OPERATIONS</span><h2>From arrival<br/><em>to vehicle handover.</em></h2></div><p>The staff workspace can track vehicles through each stage and connect completed services to verified invoices and revenue reports.</p></div><div className="billing-grid"><article><CarFront/><span>VEHICLE CHECK-IN</span><b>Queue & job card</b><small>Vehicle, service and arrival time</small></article><article><Waves/><span>WORK IN PROGRESS</span><b>Wash & detailing stages</b><small>Assigned employee and progress</small></article><article><Wallet/><span>PAYMENT & HANDOVER</span><b>Invoice and receipt</b><small>Verified payment before release</small></article></div></section>
  </div>;
}
