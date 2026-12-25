import { Building2, CarFront, ClipboardList, KeyRound, MapPin, PlugZap, ShieldCheck, Wallet, Waves, Wrench } from "lucide-react";
import Link from "next/link";
import { PageShell } from "../../components/page-shell";
import { ServiceCard } from "../../components/service-card";

const items = [
 {number:"01",title:"Rental properties",description:"Discover spaces for living, retail, offices and a wide range of commercial or mixed-use purposes.",href:"/services/rentals",icon:Building2,tag:"SPACES & LEASING"},
 {number:"02",title:"Property management",description:"A structured approach to property information, occupancy, agreements, maintenance and payment oversight.",href:"/services/property-management",icon:ClipboardList,tag:"OPERATIONS"},
 {number:"03",title:"EV charging places",description:"Explore electric-vehicle charging locations, access information and available charging details.",href:"/services/ev-charging",icon:PlugZap,tag:"MOBILITY"},
 {number:"04",title:"Car wash locations",description:"Find vehicle-care locations and understand the wash services offered at each place.",href:"/services/car-wash",icon:Waves,tag:"VEHICLE CARE"},
];
export default function ServicesPage(){return <PageShell>
 <section className="inner-hero"><span className="eyebrow-line"><i/> SERVICES / 01</span><h1>Services designed<br/><em>around real places.</em></h1><p>Property access, asset oversight and everyday mobility services—brought together in one organised platform.</p><div className="inner-hero-meta"><span>04 SERVICE AREAS</span><span>ONE CONNECTED EXPERIENCE</span></div></section>
 <section className="section-wrap services-overview"><div className="section-intro"><div><span className="section-kicker">01 / OUR SERVICES</span><h2>More ways to<br/><em>use a place well.</em></h2></div><p>Each service has its own journey, information and next step. Explore the category that matches what you need.</p></div><div className="service-card-grid">{items.map(item=><ServiceCard key={item.number} {...item}/>)}</div></section>
 <section className="service-principles section-wrap"><span className="section-kicker">02 / THE SERVICE STANDARD</span><div className="principle-grid"><article><ShieldCheck/><h3>Clear information</h3><p>Service details should be easy to understand, current and clearly identified.</p></article><article><MapPin/><h3>Location first</h3><p>Useful place information helps people decide where to go and what to expect.</p></article><article><Wallet/><h3>Transparent processes</h3><p>Enquiries, availability, fees and payment steps should be communicated clearly.</p></article><article><Wrench/><h3>Accountable operations</h3><p>Property and service records should support consistent follow-up and oversight.</p></article></div></section>
 <section className="inner-cta"><h2>Looking for a specific space<br/>or service?</h2><Link className="public-btn-primary" href="/properties">Browse properties <KeyRound size={15}/></Link></section>
 </PageShell>}
