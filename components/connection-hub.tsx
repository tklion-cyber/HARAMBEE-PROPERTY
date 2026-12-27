"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, Building2, ChevronDown, CircleHelp, MessageCircle, X } from "lucide-react";

export function ConnectionHub(){
 const [open,setOpen]=useState(false);
 const [topic,setTopic]=useState("property");
 const pathname=usePathname();
 const staff=pathname.startsWith("/workspace")||pathname.startsWith("/owner");
 const topics=[
  {id:"property",label:"Property enquiry",answer:"Tell our property team which listing or location you are interested in. Include the property code when available."},
  {id:"payment",label:"Rent or payment question",answer:"Use your customer account to review due dates and payment records. Never share card details, passwords or one-time codes in a message."},
  {id:"service",label:"Service support",answer:"Choose the service you need help with and send an enquiry so it can be directed to the right team."},
  {id:"staff",label:"Employee assistance",answer:"Open the employee workspace for assigned operations, property records and service tasks. Access depends on your staff role."}
 ];
 return <div className="connection-hub">
  {open&&<section className="connection-panel" aria-label="Customer and employee connection panel">
   <header><div><span className="connection-kicker">HARAMBEE PROPERTY / SUPPORT</span><h2>{staff?"Team connection":"How can we help?"}</h2><p>{staff?"Quick access to operational tools and team support.":"A clear route to the right property or service team."}</p></div><button type="button" aria-label="Close support panel" onClick={()=>setOpen(false)}><X size={18}/></button></header>
   <div className="connection-role"><span className={staff?"selected":""}><BriefcaseBusiness size={14}/> Employee</span><span className={!staff?"selected":""}><Building2 size={14}/> Customer</span></div>
   <div className="connection-links">
    {staff?<><Link href="/workspace"><BriefcaseBusiness size={17}/><span><b>Employee workspace</b><small>Properties, tasks and service operations</small></span><ArrowUpRight size={15}/></Link><Link href="/owner"><Building2 size={17}/><span><b>Management overview</b><small>Portfolio, team and finance supervision</small></span><ArrowUpRight size={15}/></Link></>:<><Link href="/properties"><Building2 size={17}/><span><b>Explore properties</b><small>Browse homes and commercial spaces</small></span><ArrowUpRight size={15}/></Link><Link href="/customer"><MessageCircle size={17}/><span><b>Customer account</b><small>Agreements, payment records and support</small></span><ArrowUpRight size={15}/></Link></>}
    <Link href="/contact"><MessageCircle size={17}/><span><b>Contact the team</b><small>Send a routed enquiry</small></span><ArrowUpRight size={15}/></Link>
   </div>
   <div className="connection-faq"><b>Quick help</b>{topics.map(item=><div className="connection-faq-item" key={item.id}><button type="button" onClick={()=>setTopic(topic===item.id?"":item.id)} aria-expanded={topic===item.id}>{item.label}<ChevronDown size={15}/></button>{topic===item.id&&<p>{item.answer}</p>}</div>)}</div>
   <small className="connection-note"><CircleHelp size={13}/> This panel routes you to the right page; it does not represent a live chat agent.</small>
  </section>}
  <button type="button" className="connection-launch" aria-expanded={open} onClick={()=>setOpen(!open)}><MessageCircle size={19}/><span>{open?"Close":"Connect"}</span></button>
 </div>;
}
