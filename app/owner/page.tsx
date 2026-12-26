"use client";

import { useMemo, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Bell, Building2, CalendarDays, CheckCircle2, ChevronDown, CircleDollarSign, ClipboardList, Download, Eye, FileImage, Filter, LayoutDashboard, Menu, MoreHorizontal, Plus, Search, ShieldCheck, SlidersHorizontal, Upload, Users, Wallet, X } from "lucide-react";
import "./owner.css";

type Section = "Overview" | "Employees" | "Clients & accounts" | "Properties" | "Finance";
const initialClients = [
  { id: "CL-2041", name: "Mekdes Bekele", property: "Office 3B · Main Campus", plan: "24 months", paid: 180000, total: 240000, balance: 60000, last: "18 Dec 2026", status: "Due soon" },
  { id: "CL-2038", name: "Dawit Alemu", property: "Retail Unit 08 · East Wing", plan: "12 months", paid: 144000, total: 144000, balance: 0, last: "22 Dec 2026", status: "Paid" },
  { id: "CL-2032", name: "Sara Tadesse", property: "Office 1A · Business Block", plan: "36 months", paid: 270000, total: 360000, balance: 90000, last: "02 Dec 2026", status: "Overdue" },
  { id: "CL-2027", name: "Abel Girma", property: "Studio 12 · North Campus", plan: "12 months", paid: 96000, total: 96000, balance: 0, last: "20 Dec 2026", status: "Paid" },
  { id: "CL-2019", name: "Hana Worku", property: "Office 5C · Main Campus", plan: "24 months", paid: 210000, total: 240000, balance: 30000, last: "15 Dec 2026", status: "Due soon" },
];
const employees = [
  { name: "Liya Mekonnen", role: "Property officer", assigned: 28, tasks: 24, rating: "Excellent", status: "Active" },
  { name: "Samuel Bekele", role: "Finance officer", assigned: 19, tasks: 17, rating: "Excellent", status: "Active" },
  { name: "Rahel Tesfaye", role: "Client relations", assigned: 34, tasks: 29, rating: "Good", status: "Active" },
  { name: "Yonas Fikru", role: "Maintenance lead", assigned: 16, tasks: 11, rating: "Review", status: "On leave" },
];
const initialProperties = [
  { code: "PR-001", name: "Executive Office Suite", location: "Main Campus · Block A", type: "Office", price: 15000, state: "Occupied", image: "Office suite" },
  { code: "PR-014", name: "Retail Corner Unit", location: "East Wing · Ground floor", type: "Retail", price: 12000, state: "Available", image: "Retail unit" },
  { code: "PR-022", name: "Professional Studio", location: "North Campus · Building C", type: "Studio", price: 8000, state: "Occupied", image: "Studio" },
  { code: "PR-031", name: "Open-plan Office", location: "Business Block · Level 2", type: "Office", price: 22000, state: "Maintenance", image: "Open-plan office" },
];
const money = (n: number) => "ETB " + n.toLocaleString("en-US");

export default function OwnerCommandPage() {
  const [section, setSection] = useState<Section>("Overview");
  const [query, setQuery] = useState("");
  const [clients, setClients] = useState(initialClients);
  const [properties, setProperties] = useState(initialProperties);
  const [selectedProperty, setSelectedProperty] = useState("PR-001");
  const [notice, setNotice] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("10000");
  const [newImage, setNewImage] = useState("");
  const [filter, setFilter] = useState("All statuses");
  const [mobileNav, setMobileNav] = useState(false);

  const filteredClients = useMemo(() => clients.filter(c => (c.name + c.id + c.property).toLowerCase().includes(query.toLowerCase()) && (filter === "All statuses" || c.status === filter)), [clients, query, filter]);
  const filteredProperties = useMemo(() => properties.filter(p => (p.name + p.code + p.location).toLowerCase().includes(query.toLowerCase())), [properties, query]);
  const totalPaid = clients.reduce((s,c)=>s+c.paid,0);
  const totalBalance = clients.reduce((s,c)=>s+c.balance,0);
  const collected = totalPaid;
  const selected = properties.find(p=>p.code===selectedProperty) ?? properties[0];

  function recordPayment(id: string) {
    setClients(old => old.map(c => c.id === id ? { ...c, paid: c.total, balance: 0, status: "Paid", last: "Today · Demo" } : c));
    setNotice("Demo payment recorded. The client balance has been updated locally.");
  }
  function addProperty() {
    if (!newName.trim()) return;
    const code = "PR-" + String(32 + properties.length).padStart(3,"0");
    setProperties(old => [...old, { code, name: newName.trim(), location: "New property · To be assigned", type: "Office", price: Number(newPrice) || 0, state: "Available", image: newImage || "Image not uploaded" }]);
    setSelectedProperty(code); setNewName(""); setNewImage(""); setShowAdd(false); setSection("Properties");
    setNotice("Property added to this demo workspace. Connect storage and database for permanent publishing.");
  }

  const nav: { label: Section; icon: typeof LayoutDashboard }[] = [
    { label: "Overview", icon: LayoutDashboard }, { label: "Employees", icon: Users }, { label: "Clients & accounts", icon: Wallet }, { label: "Properties", icon: Building2 }, { label: "Finance", icon: CircleDollarSign },
  ];

  return <main className="owner-app">
    <aside className={"owner-sidebar " + (mobileNav ? "open" : "")}>
      <div className="owner-brand"><div className="owner-brand-mark">H</div><span><b>HARAMBE</b><small>PROPERTY COMMAND</small></span><button className="owner-mobile-close" onClick={()=>setMobileNav(false)} aria-label="Close menu"><X size={18}/></button></div>
      <div className="owner-workspace-label">OWNER WORKSPACE <span>DEMO</span></div>
      <nav>{nav.map(item=><button key={item.label} className={section===item.label?"active":""} onClick={()=>{setSection(item.label);setQuery("");setMobileNav(false)}}><item.icon size={18}/>{item.label}{section===item.label&&<i/>}</button>)}</nav>
      <div className="owner-sidebar-bottom"><div className="owner-security"><ShieldCheck size={17}/><span><b>Owner-level access</b><small>All departments · Full visibility</small></span></div><div className="owner-profile"><div className="owner-avatar">OM</div><span><b>Owner / Management</b><small>Administrator</small></span><MoreHorizontal size={18}/></div></div>
    </aside>
    <section className="owner-main">
      <header className="owner-topbar"><button className="owner-menu" onClick={()=>setMobileNav(true)} aria-label="Open menu"><Menu/></button><div className="owner-breadcrumb">Workspace <span>/</span> <b>{section}</b></div><div className="owner-top-actions"><span className="owner-demo-pill"><i/> DEMO DATA</span><button className="owner-icon-btn" aria-label="Notifications" onClick={()=>setNotice("You are all caught up in this demonstration.")}><Bell size={18}/><i/></button><div className="owner-top-avatar">OM</div></div></header>
      <div className="owner-content">
        <div className="owner-page-heading"><div><div className="owner-eyebrow">HARAMBE PROPERTY MANAGEMENT <span> / OWNER CONTROL</span></div><h1>{section === "Overview" ? "Good morning, Management." : section}</h1><p>{section==="Overview"?"A complete view of your properties, people and financial performance.":section==="Employees"?"Monitor your team, assignments and operational performance.":section==="Clients & accounts"?"Review every client agreement, payment history and outstanding balance.":section==="Properties"?"Manage listings, property images, availability and rental prices.":"Track collections, receivables and the financial health of the portfolio."}</p></div><button className="owner-primary-btn" onClick={()=>{setShowAdd(true);setSection("Properties")}}><Plus size={16}/> Add property</button></div>
        {notice && <div className="owner-notice"><CheckCircle2 size={17}/>{notice}<button onClick={()=>setNotice("")} aria-label="Dismiss"><X size={16}/></button></div>}
        {section==="Overview" && <>
          <div className="owner-kpi-grid">
            <article><div className="owner-kpi-top"><span>PORTFOLIO VALUE</span><Building2/></div><strong>ETB 18.4M</strong><small><ArrowUpRight/> 8.2% <em>vs. last quarter</em></small></article>
            <article><div className="owner-kpi-top"><span>COLLECTED TO DATE</span><Wallet/></div><strong>{money(collected)}</strong><small><ArrowUpRight/> 12.6% <em>collection progress</em></small></article>
            <article><div className="owner-kpi-top"><span>OUTSTANDING BALANCE</span><CircleDollarSign/></div><strong>{money(totalBalance)}</strong><small className="warning"><ArrowDownRight/> Requires follow-up</small></article>
            <article><div className="owner-kpi-top"><span>ACTIVE EMPLOYEES</span><Users/></div><strong>24 <small className="kpi-unit">/ 27</small></strong><small><Activity/> 89% <em>team availability</em></small></article>
          </div>
          <div className="owner-overview-grid"><section className="owner-panel owner-collection-panel"><div className="owner-panel-head"><div><span className="owner-section-label">FINANCIAL SNAPSHOT</span><h2>Collections overview</h2></div><button onClick={()=>setSection("Finance")}>View finance <ArrowUpRight size={14}/></button></div><div className="owner-collection-total"><strong>{money(collected)}</strong><span>Recorded client payments</span></div><div className="owner-bar"><i style={{width:"76%"}}/></div><div className="owner-bar-labels"><span>76% of expected collections</span><b>ETB 1.24M target</b></div><div className="owner-collection-legend"><span><i/> Collected <b>{money(collected)}</b></span><span><i/> Outstanding <b>{money(totalBalance)}</b></span></div></section>
          <section className="owner-panel owner-activity-panel"><div className="owner-panel-head"><div><span className="owner-section-label">LIVE WORKSPACE</span><h2>Operational pulse</h2></div><Activity size={18}/></div><div className="owner-pulse-row"><span className="pulse-icon green"><CheckCircle2/></span><div><b>Property operations</b><small>4 active demo records</small></div><strong>On track</strong></div><div className="owner-pulse-row"><span className="pulse-icon blue"><Users/></span><div><b>Employee supervision</b><small>4 team profiles displayed</small></div><strong>Active</strong></div><div className="owner-pulse-row"><span className="pulse-icon amber"><Wallet/></span><div><b>Client receivables</b><small>{money(totalBalance)} outstanding</small></div><strong>Review</strong></div></section></div>
          <section className="owner-panel owner-table-panel"><div className="owner-panel-head"><div><span className="owner-section-label">ATTENTION REQUIRED</span><h2>Client accounts to review</h2></div><button onClick={()=>setSection("Clients & accounts")}>All client accounts <ArrowUpRight size={14}/></button></div><ClientTable rows={clients.filter(c=>c.balance>0).slice(0,4)} onPayment={recordPayment}/></section>
        </>}
        {section==="Employees" && <section className="owner-panel owner-table-panel"><div className="owner-panel-head"><div><span className="owner-section-label">TEAM DIRECTORY · 27 TOTAL</span><h2>Employee supervision</h2></div><button onClick={()=>setNotice("Employee invitation workflow is a demo placeholder. Connect authentication to invite real staff.")}><Plus size={14}/> Invite employee</button></div><div className="owner-table-wrap"><table><thead><tr><th>EMPLOYEE</th><th>ROLE</th><th>ASSIGNED</th><th>COMPLETED</th><th>PERFORMANCE</th><th>STATUS</th><th/></tr></thead><tbody>{employees.map(e=><tr key={e.name}><td><div className="owner-person"><div className="owner-avatar small">{e.name.split(" ").map(n=>n[0]).join("")}</div><b>{e.name}</b></div></td><td>{e.role}</td><td>{e.assigned} tasks</td><td>{e.tasks} tasks</td><td><span className={"owner-status "+(e.rating==="Review"?"amber":"green")}>{e.rating}</span></td><td><span className={"owner-status "+(e.status==="Active"?"green":"neutral")}>{e.status}</span></td><td><button className="owner-row-action" onClick={()=>setNotice("Employee profile preview: "+e.name+". Detailed attendance, assigned work and activity history will be connected in the live system.")}><Eye size={16}/></button></td></tr>)}</tbody></table></div></section>}
        {section==="Clients & accounts" && <section className="owner-panel owner-table-panel"><div className="owner-panel-head"><div><span className="owner-section-label">CLIENT FINANCIAL RECORDS</span><h2>Payments, terms & balances</h2></div><button onClick={()=>setNotice("Export preview prepared. Connect a reporting service to generate downloadable statements.")}><Download size={14}/> Export report</button></div><div className="owner-filterbar"><label><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search client, account or property"/></label><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All statuses</option><option>Paid</option><option>Due soon</option><option>Overdue</option></select><button onClick={()=>{setQuery("");setFilter("All statuses")}}><SlidersHorizontal size={15}/> Reset</button></div><ClientTable rows={filteredClients} onPayment={recordPayment}/></section>}
        {section==="Properties" && <div className="owner-properties-layout"><section className="owner-panel owner-table-panel"><div className="owner-panel-head"><div><span className="owner-section-label">PROPERTY REGISTER</span><h2>All managed properties</h2></div><button onClick={()=>setShowAdd(true)}><Plus size={14}/> Add property</button></div><div className="owner-filterbar"><label><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search property or code"/></label></div><div className="owner-table-wrap"><table><thead><tr><th>PROPERTY</th><th>TYPE</th><th>MONTHLY PRICE</th><th>STATUS</th><th/></tr></thead><tbody>{filteredProperties.map(p=><tr key={p.code} className={selectedProperty===p.code?"selected-row":""}><td><div className="owner-property-cell"><div className="owner-property-thumb"><Building2 size={18}/></div><span><b>{p.name}</b><small>{p.code} · {p.location}</small></span></div></td><td>{p.type}</td><td><b>{money(p.price)}</b></td><td><span className={"owner-status "+(p.state==="Available"?"green":p.state==="Maintenance"?"amber":"blue")}>{p.state}</span></td><td><button className="owner-row-action" onClick={()=>setSelectedProperty(p.code)}><Eye size={16}/></button></td></tr>)}</tbody></table></div></section><aside className="owner-panel owner-property-detail"><span className="owner-section-label">PROPERTY DETAIL</span><div className="owner-property-image"><Building2 size={34}/><span><FileImage size={13}/> {selected?.image}</span></div><h3>{selected?.name}</h3><p>{selected?.location}</p><div className="owner-detail-line"><span>Monthly price</span><b>{money(selected?.price ?? 0)}</b></div><div className="owner-detail-line"><span>Availability</span><b>{selected?.state}</b></div><div className="owner-detail-line"><span>Property ID</span><b>{selected?.code}</b></div><button className="owner-secondary-btn" onClick={()=>setNotice("Image manager opened in demo mode. Select Add property to attach a sample image filename.")}><Upload size={15}/> Manage images</button></aside></div>}
        {section==="Finance" && <><div className="owner-kpi-grid finance-kpis"><article><div className="owner-kpi-top"><span>TOTAL COLLECTED</span><Wallet/></div><strong>{money(totalPaid)}</strong><small>Across all demo client accounts</small></article><article><div className="owner-kpi-top"><span>RECEIVABLES</span><CircleDollarSign/></div><strong>{money(totalBalance)}</strong><small className="warning">Outstanding client balances</small></article><article><div className="owner-kpi-top"><span>PAID ACCOUNTS</span><CheckCircle2/></div><strong>{clients.filter(c=>c.balance===0).length}</strong><small>Fully settled in this demo</small></article><article><div className="owner-kpi-top"><span>OVERDUE ACCOUNTS</span><CalendarDays/></div><strong>{clients.filter(c=>c.status==="Overdue").length}</strong><small className="warning">Require follow-up</small></article></div><section className="owner-panel owner-table-panel"><div className="owner-panel-head"><div><span className="owner-section-label">FINANCIAL CONTROL</span><h2>Client receivables ledger</h2></div><button onClick={()=>setSection("Clients & accounts")}>Open accounts <ArrowUpRight size={14}/></button></div><ClientTable rows={clients} onPayment={recordPayment}/></section><p className="owner-disclaimer">All financial figures are fictional demonstration values in ETB. They are not connected to a bank, accounting ledger or payment gateway.</p></>}
      </div>
      <footer className="owner-footer"><span>HARAMBE PROPERTY COMMAND CENTER</span><span>OWNER ACCESS · DEMONSTRATION ENVIRONMENT</span></footer>
    </section>
    {showAdd && <div className="owner-modal-backdrop" onClick={()=>setShowAdd(false)}><div className="owner-modal" onClick={e=>e.stopPropagation()}><div className="owner-modal-head"><div><span className="owner-section-label">PROPERTY REGISTRY</span><h2>Add a property</h2></div><button onClick={()=>setShowAdd(false)}><X/></button></div><label>Property name<input value={newName} onChange={e=>setNewName(e.target.value)} placeholder="e.g. Executive office suite"/></label><label>Monthly rental price (ETB)<input type="number" value={newPrice} onChange={e=>setNewPrice(e.target.value)}/></label><label>Property images<input type="file" accept="image/*" onChange={e=>setNewImage(e.target.files?.[0]?.name ?? "")}/><small>{newImage ? "Selected: "+newImage : "Choose an image to preview the upload workflow."}</small></label><div className="owner-modal-actions"><button className="owner-secondary-btn" onClick={()=>setShowAdd(false)}>Cancel</button><button className="owner-primary-btn" onClick={addProperty}><Plus size={15}/> Save property</button></div><p>Demo only: this adds a local sample record. Permanent image storage and publishing require a connected backend.</p></div></div>}
  </main>;
}

function ClientTable({ rows, onPayment }: { rows: typeof initialClients; onPayment: (id:string)=>void }) {
  return <div className="owner-table-wrap"><table><thead><tr><th>CLIENT / ACCOUNT</th><th>PROPERTY</th><th>PAID TO DATE</th><th>AGREEMENT</th><th>BALANCE DUE</th><th>LAST PAYMENT</th><th>STATUS</th><th/></tr></thead><tbody>{rows.map(c=><tr key={c.id}><td><div className="owner-client-cell"><b>{c.name}</b><small>{c.id}</small></div></td><td>{c.property}</td><td><b>{money(c.paid)}</b></td><td>{c.plan}</td><td><b className={c.balance?"balance-due":"balance-clear"}>{money(c.balance)}</b></td><td>{c.last}</td><td><span className={"owner-status "+(c.status==="Paid"?"green":c.status==="Overdue"?"red":"amber")}>{c.status}</span></td><td>{c.balance>0?<button className="owner-row-action" title="Mark demo account paid" onClick={()=>onPayment(c.id)}><CheckCircle2 size={16}/></button>:<CheckCircle2 size={16} className="owner-paid-icon"/>}</td></tr>)}</tbody></table>{rows.length===0&&<div className="owner-no-results">No accounts match your search.</div>}</div>;
}
