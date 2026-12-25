"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Building2, Check, ChevronDown, CircleDollarSign, Compass, FileCheck2, Filter, Globe2, Home, KeyRound, MapPin, Menu, Search, ShieldCheck, Sparkles, Users, Wallet, Wrench, X } from "lucide-react";
import "./showcase.css";

const homes = [
 { id:"H01", title:"Contemporary staff residence", campus:"Main Campus", area:"Bishoftu", type:"Residential", purpose:"Rent", detail:"2 bedrooms · 2 bathrooms · 110 m²", img:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85" },
 { id:"H02", title:"Ground-floor commercial unit", campus:"Main Campus", area:"Bishoftu", type:"Commercial", purpose:"Rent", detail:"Retail frontage · 86 m²", img:"https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=1100&q=85" },
 { id:"H03", title:"University guest accommodation", campus:"Adama Campus", area:"Adama", type:"Accommodation", purpose:"Rent", detail:"Furnished · short-stay eligible", img:"https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1100&q=85" },
 { id:"H04", title:"Multi-purpose institutional plot", campus:"Debre Zeit Campus", area:"Bishoftu", type:"Land", purpose:"Sale", detail:"Land parcel · information on request", img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85" },
 { id:"H05", title:"Professional office suite", campus:"Main Campus", area:"Bishoftu", type:"Office", purpose:"Rent", detail:"4 rooms · 145 m²", img:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85" },
 { id:"H06", title:"Residential building opportunity", campus:"Adama Campus", area:"Adama", type:"Residential", purpose:"Sale", detail:"Multi-unit · property file subject to review", img:"https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1100&q=85" }
];

const services = [
 {n:"01",icon:Home,title:"Rental services",text:"Find approved spaces, apply, follow review stages and manage active tenancies."},
 {n:"02",icon:KeyRound,title:"Property sales",text:"Explore approved sale opportunities and track buyer interest through university review."},
 {n:"03",icon:Wallet,title:"Payment monitoring",text:"Track due dates, verified receipts, arrears, deposits and payment adjustments."},
 {n:"04",icon:Wrench,title:"Property care",text:"Log maintenance, assign work, track costs and retain a full asset service history."}
];

export default function PublicShowcase() {
 const [purpose,setPurpose] = useState("All");
 const [type,setType] = useState("All types");
 const [campus,setCampus] = useState("All campuses");
 const [query,setQuery] = useState("");
 const [expanded,setExpanded] = useState(false);
 const [menu,setMenu] = useState(false);
 useEffect(()=>{
  const nodes=document.querySelectorAll(".reveal");
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("shown");observer.unobserve(entry.target);}}),{threshold:.12});
  nodes.forEach(node=>observer.observe(node));
  return ()=>observer.disconnect();
 },[]);
 const found=useMemo(()=>homes.filter(h=>(purpose==="All"||h.purpose===purpose)&&(type==="All types"||h.type===type)&&(campus==="All campuses"||h.campus===campus)&&(h.title+h.area+h.type+h.campus).toLowerCase().includes(query.toLowerCase())),[purpose,type,campus,query]);
 const journeySteps=[{n:"01",title:"Discover",detail:"Browse approved spaces and review published details.",icon:Compass},{n:"02",title:"Inquire or apply",detail:"Request a viewing, apply to rent or register buyer interest.",icon:Users},{n:"03",title:"University review",detail:"Authorized staff review eligibility and supporting documents.",icon:ShieldCheck},{n:"04",title:"Agreement and payment",detail:"Record agreements, payment schedules and verified receipts.",icon:FileCheck2},{n:"05",title:"Manage and monitor",detail:"Track occupancy, due dates, maintenance, renewals and sales.",icon:CircleDollarSign}];
 return <main className="nt-showcase">
  <div className="grain"/>
  <header className="site-header">
   <a className="brand-lockup" href="#home"><span className="brand-symbol">H<span>✳</span></span><span><b>HARAMBEE</b><small>PROPERTY</small></span></a>
   <nav className={menu?"site-nav open":"site-nav"}><a href="#discover" onClick={()=>setMenu(false)}>Discover</a><a href="#services" onClick={()=>setMenu(false)}>Services</a><a href="#journey" onClick={()=>setMenu(false)}>How it works</a><a href="#university" onClick={()=>setMenu(false)}>University</a></nav>
   <div className="header-actions"><span><Globe2 size={14}/> EN <ChevronDown size={12}/></span><a href="/workspace">Staff workspace <ArrowUpRight size={14}/></a></div>
   <button className="menu-button" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
  </header>
  <section className="hero" id="home">
   <div className="hero-grid"/><div className="hero-glow"/>
   <div className="hero-copy"><div className="eyebrow"><i/> HARAMBE UNIVERSITY <span/> PROPERTY PORTFOLIO</div><h1>Space to live.<br/><em>Room to grow.</em></h1><p>Explore university-approved properties for rent and sale. A clearer way to discover spaces, request information and connect with the right university team.</p><div className="hero-buttons"><a className="btn-main" href="#discover">Explore properties <ArrowRight size={16}/></a><a className="btn-quiet" href="#journey">How it works <ArrowDown size={15}/></a></div><div className="hero-proof"><ShieldCheck size={18}/><div><b>University-managed portfolio</b><small>Every published listing is subject to institutional review.</small></div></div></div>
   <div className="hero-scene"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="building-art"><div className="building-shadow"/><div className="building-back"><div className="windows">{Array.from({length:12}).map((_,i)=><i key={i}/>)}</div></div><div className="building-front"><div className="roof"/><div className="windows">{Array.from({length:15}).map((_,i)=><i key={i}/>)}</div><div className="door"/></div><div className="building-base"/></div><div className="float-panel panel-a"><Building2 size={17}/><div><small>ASSET PORTFOLIO</small><b>Connected spaces</b></div><i/></div><div className="float-panel panel-b"><FileCheck2 size={17}/><div><small>INSTITUTIONAL REVIEW</small><b>Approval-led listings</b></div><Check size={14}/></div><div className="coordinates">08°45' N · 38°59' E <span>PROPERTY SYSTEM / 001</span></div></div>
   <div className="hero-baseline"><span>HARAMBEE PROPERTY / DIGITAL EXPERIENCE</span><span>01 — DISCOVER <i/></span></div>
  </section>

  <section className="discover section-pad" id="discover">
   <div className="section-heading reveal"><div><span className="section-no">01 / DISCOVER</span><h2>Find the space<br/><em>that fits your next move.</em></h2></div><p>Browse approved property opportunities across participating campuses. Choose rent or sale to begin your inquiry.</p></div>
   <div className="search-panel reveal"><div className="purpose-tabs">{["All","Rent","Sale"].map(v=><button key={v} onClick={()=>setPurpose(v)} className={purpose===v?"selected":""}>{v==="All"?"All properties":v==="Rent"?"For rent":"For sale"}</button>)}</div><div className="search-row"><label><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search campus, area or property"/></label><label><MapPin size={15}/><select value={campus} onChange={e=>setCampus(e.target.value)}><option>All campuses</option><option>Main Campus</option><option>Adama Campus</option><option>Debre Zeit Campus</option></select></label><label><Building2 size={15}/><select value={type} onChange={e=>setType(e.target.value)}><option>All types</option><option>Residential</option><option>Commercial</option><option>Office</option><option>Land</option><option>Accommodation</option></select></label><button onClick={()=>setExpanded(true)}><Search size={15}/> Search</button></div><div className="search-meta"><span><ShieldCheck size={13}/> University-controlled listings</span><span><Filter size={13}/> Filter by purpose, campus and type</span></div></div>
   <div className="listing-heading reveal"><div><span className="section-no">SELECTED OPPORTUNITIES</span><h3>Featured properties <small>DESIGN PREVIEW</small></h3></div><span>{found.length} showcase items</span></div>
   <div className="property-grid">{(expanded?found:found.slice(0,3)).map((h,i)=><article className="property-card reveal" key={h.id} style={{"--delay":i*90+"ms"} as CSSProperties}><div className="property-image" style={{backgroundImage:"url('"+h.img+"')"}}><span className="type-chip">{h.type}</span><span className={"purpose-chip "+(h.purpose==="Sale"?"sale":"rent")}>{h.purpose==="Sale"?"FOR SALE":"FOR RENT"}</span><span className="photo-count">0{i+1} / 0{found.length}</span></div><div className="property-info"><div className="property-location"><MapPin size={12}/>{h.area}<i/> {h.campus}</div><h4>{h.title}</h4><p>{h.detail}</p><div className="property-foot"><span>{h.purpose==="Sale"?"Sale details on inquiry":"Rental terms on inquiry"}</span><a href="#journey" aria-label={"View inquiry steps for "+h.title}><ArrowUpRight size={16}/></a></div><small className="sample-warning">Illustrative sample — not an active listing</small></div></article>)}</div>
   <div className="collection-footer"><button onClick={()=>setExpanded(!expanded)}>{expanded?"Show featured only":"View showcase collection"} <ArrowRight size={15}/></button><span>Live listings appear after university approval and database integration.</span></div>
  </section>

  <section className="services section-pad" id="services"><div className="services-top reveal"><span className="section-no">02 / ONE CONNECTED SYSTEM</span><span className="gold-stamp"><Sparkles size={13}/> FROM DISCOVERY TO OVERSIGHT</span></div><div className="services-heading reveal"><h2>Not just a property listing.<br/><em>A complete property lifecycle.</em></h2><p>Public discovery meets institutional operations. Every application, agreement, payment and maintenance action belongs to one accountable record.</p></div><div className="service-grid">{services.map((s,i)=><article className="service-card reveal" style={{"--delay":i*90+"ms"} as CSSProperties} key={s.n}><div><span>{s.n} / SERVICE</span><s.icon size={21}/></div><h3>{s.title}</h3><p>{s.text}</p><i/></article>)}</div></section>

  <section className="journey section-pad" id="journey"><div className="journey-copy reveal"><span className="section-no">03 / HOW IT WORKS</span><h2>Clear steps.<br/><em>Traceable outcomes.</em></h2><p>From a first search to the end of an agreement, each stage is defined, reviewed and recorded by the responsible university team.</p><a href="/workspace">Explore staff operations <ArrowUpRight size={15}/></a></div><div className="journey-list">{journeySteps.map(step=><article className="journey-item reveal" key={step.n}><span>{step.n}</span><div><b>{step.title}</b><p>{step.detail}</p></div><step.icon size={18}/></article>)}</div></section>

  <section className="oversight section-pad" id="university"><div className="oversight-glow"/><div className="oversight-heading reveal"><span className="section-no">04 / INSTITUTIONAL OVERSIGHT</span><h2>One portfolio.<br/><em>Full visibility.</em></h2><p>Private operational screens give each university team the information it needs, while keeping confidential records out of the public marketplace.</p></div><div className="dashboard-preview reveal"><div className="preview-top"><span>● ● ●</span><b>HARAMBEE PROPERTY / OPERATIONS CONSOLE</b><span><ShieldCheck size={12}/> PRIVATE WORKSPACE</span></div><div className="preview-body"><aside><b>H</b><i className="active"/><i/><i/><i/><i/></aside><div className="preview-content"><div className="preview-title"><div><small>PROPERTY OPERATIONS / OVERVIEW</small><b>Portfolio at a glance</b></div><span>ALL CAMPUSES⌄</span></div><div className="preview-kpis">{["REGISTERED ASSETS","ACTIVE AGREEMENTS","PAYMENTS TO VERIFY","OPEN WORK ORDERS"].map(x=><div key={x}><small>{x}</small><b>— —</b><i>Live data pending</i></div>)}</div><div className="preview-bottom"><div><b>Occupancy and availability</b><small>Campus distribution · live reporting planned</small><div className="bars">{Array.from({length:14}).map((_,i)=><i key={i} style={{"--height":(28+(i*19)%65)+"%"} as CSSProperties}/>)}</div></div><div className="queue"><b>Review queue</b>{["Rental applications","Sale inquiries","Payment verification","Maintenance requests"].map(x=><span key={x}><i/>{x}</span>)}</div></div></div></div></div><div className="oversight-tags"><span><Check size={13}/> Role-based access</span><span><Check size={13}/> Financial audit history</span><span><Check size={13}/> Multi-campus reporting</span><span><Check size={13}/> Public/private data separation</span></div></section>

  <section className="closing"><div className="closing-rings"><i/><i/><i/></div><span className="section-no">05 / THE NEXT CHAPTER</span><h2>Every property<br/>has a <em>purpose.</em></h2><p>Harambe University’s property portfolio, brought into one clearer and more connected experience.</p><a className="btn-main" href="/workspace">Enter staff workspace <ArrowRight size={16}/></a><div className="signature"><b>H</b><span><strong>HARAMBEE PROPERTY</strong><small>HARAMBE UNIVERSITY · DIGITAL PROPERTY PLATFORM</small></span></div></section>
  <footer className="site-footer"><a className="brand-lockup" href="#home"><span className="brand-symbol">H<span>✳</span></span><span><b>HARAMBEE</b><small>PROPERTY</small></span></a><span>© 2026 HARAMBE UNIVERSITY · PREVIEW EXPERIENCE</span><a href="/workspace">STAFF WORKSPACE <ArrowUpRight size={13}/></a></footer>
 </main>;
}
