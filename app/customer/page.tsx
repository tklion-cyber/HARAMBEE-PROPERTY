"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, BatteryCharging, Bell, Building2, CalendarDays, CarFront, CheckCircle2, Clock3, FileText, MapPin, PlugZap, Receipt, ShieldCheck, Wallet, Waves } from "lucide-react";
import { PageShell } from "../../components/page-shell";

const activity = [
 {id:"HP-REQ-014",kind:"Property enquiry",title:"Apartment viewing request",date:"Awaiting property team",state:"Submitted",icon:Building2},
 {id:"EV-SESSION-008",kind:"EV charging",title:"Charging session history",date:"Connect your account to view sessions",state:"Not connected",icon:BatteryCharging},
 {id:"WASH-BOOK-003",kind:"Car wash",title:"Wash appointment",date:"Connect your account to view bookings",state:"Not connected",icon:CarFront},
];

export default function CustomerPortal(){
 const [tab,setTab]=useState("All activity");
 const rows=activity.filter(x=>tab==="All activity"||x.kind===tab);
 return <PageShell>
  <section className="customer-hero">
   <div><span className="eyebrow-line"><i/> CUSTOMER PORTAL / YOUR HARAMBEE</span><h1>Your services.<br/><em>All in one place.</em></h1><p>Keep track of property enquiries, appointments, charging sessions, invoices and service updates in one simple customer space.</p>
   <div className="customer-hero-actions"><Link className="public-btn-primary" href="/services/rentals">Find a property <ArrowRight size={15}/></Link><Link className="public-text-link" href="/services">Explore services <ArrowUpRight size={15}/></Link></div></div>
   <div className="customer-hero-card"><div className="customer-card-top"><span>HARAMBEE / CUSTOMER</span><ShieldCheck size={18}/></div><div className="customer-card-symbol">H</div><b>One connected account</b><p>Property · Mobility · Vehicle care</p><div className="customer-card-bottom"><span>ACCOUNT ACCESS</span><small>Sign-in integration planned</small></div></div>
  </section>
  <section className="customer-content section-wrap">
   <div className="customer-welcome"><div><span className="section-kicker">01 / CUSTOMER OVERVIEW</span><h2>Welcome to your<br/><em>service dashboard.</em></h2><p>Start with any service below. Your personal records will appear here after secure account access is connected.</p></div><div className="customer-status"><span className="demo-flag">PREVIEW MODE</span><b>Account not connected</b><small>Personal records are not being accessed or stored.</small></div></div>
   <div className="customer-shortcuts">
    <Link href="/services/rentals"><Building2/><b>Property search</b><span>Rent or buy spaces</span><ArrowUpRight/></Link>
    <Link href="/services/ev-charging"><PlugZap/><b>EV charging</b><span>Ports, time and cost</span><ArrowUpRight/></Link>
    <Link href="/services/car-wash"><Waves/><b>Car wash booking</b><span>Services and pricing</span><ArrowUpRight/></Link>
    <Link href="/contact"><Receipt/><b>Help & enquiries</b><span>Contact the service team</span><ArrowUpRight/></Link>
   </div>
   <div className="customer-activity">
    <div className="customer-activity-head"><div><span className="section-kicker">02 / YOUR ACTIVITY</span><h3>Requests & service history</h3></div><div className="customer-tabs">{["All activity","Property enquiry","EV charging","Car wash"].map(x=><button key={x} className={tab===x?"active":""} onClick={()=>setTab(x)}>{x}</button>)}</div></div>
    <div className="customer-activity-list">{rows.map(x=><article key={x.id}><div className="customer-activity-icon"><x.icon/></div><div className="customer-activity-main"><b>{x.title}</b><span>{x.kind} · {x.id}</span></div><div className="customer-activity-state"><b>{x.state}</b><small>{x.date}</small></div><ArrowUpRight size={16}/></article>)}</div>
    <p className="customer-disclaimer"><ShieldCheck size={15}/> Preview only. Real bookings, signed rental agreements, charging history, invoices and payment receipts will be available after secure customer accounts and service integrations are implemented.</p>
   </div>
  </section>
  <section className="customer-help"><span className="section-kicker">03 / NEED ASSISTANCE?</span><h2>We’ll help you<br/><em>move forward.</em></h2><p>Questions about a property, a charging station or a vehicle-care service?</p><Link className="public-btn-primary" href="/contact">Contact Harambe <ArrowRight size={15}/></Link></section>
 </PageShell>;
}
