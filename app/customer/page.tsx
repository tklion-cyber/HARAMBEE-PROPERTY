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
   <div><span className="eyebrow-line"><i/> CUSTOMER ACCOUNT / HARAMBEE PROPERTIES</span><h1>Your services.<br/><em>All in one place.</em></h1><p>See your rental information, upcoming rent, payment history, property enquiries and service bookings from one secure customer account.</p>
   <div className="customer-hero-actions"><Link className="public-btn-primary" href="/services/rentals">Find a property <ArrowRight size={15}/></Link><Link className="public-text-link" href="/services">Explore services <ArrowUpRight size={15}/></Link></div></div>
   <div className="customer-hero-card"><div className="customer-card-top"><span>HARAMBEE / CUSTOMER</span><ShieldCheck size={18}/></div><div className="customer-card-symbol">H</div><b>One connected account</b><p>Property · Mobility · Vehicle care</p><div className="customer-card-bottom"><span>ACCOUNT ACCESS</span><small>Secure sign-in planned</small></div></div>
  </section>
  <section className="customer-content section-wrap">
   <div className="customer-welcome"><div><span className="section-kicker">01 / CUSTOMER OVERVIEW</span><h2>Welcome to your<br/><em>customer account.</em></h2><p>Your rental summary and service history will appear here after your account is securely connected.</p></div><div className="customer-status"><span className="demo-flag">PREVIEW MODE</span><b>Preview account only</b><small>No personal or payment data is connected in this demo.</small></div></div>
   <div className="customer-account-summary">
    <article className="customer-account-card"><span className="section-kicker">MY RENTAL / SAMPLE RECORD</span><h3>Current rental</h3><p>Residential apartment · Example property record</p><strong>ETB 18,500 <small>/ month</small></strong><p>Agreement and property details will be shown here when your account is connected.</p><Link className="account-action" href="/services/rentals">Browse available properties <ArrowUpRight size={13}/></Link></article>
    <article className="customer-account-card"><span className="due-label">UPCOMING RENT · SAMPLE</span><h3>Next payment due</h3><strong>01 Jan 2027</strong><p>Illustrative amount due: ETB 18,500. Your actual due date, balance, payment instructions and receipt status will come from your signed agreement and verified account.</p><Link className="account-action" href="/contact">Ask about rent payment <ArrowUpRight size={13}/></Link></article>
   </div>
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
  <section className="customer-help"><span className="section-kicker">03 / NEED ASSISTANCE?</span><h2>We’ll help you<br/><em>move forward.</em></h2><p>Questions about a property, a charging station or a vehicle-care service?</p><Link className="public-btn-primary" href="/contact">Contact HARAMBEE PROPERTIES <ArrowRight size={15}/></Link></section>
 </PageShell>;
}
