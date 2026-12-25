"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Building2, CalendarDays,
  CheckCircle2, ChevronDown, CircleDollarSign, ClipboardList, FileText,
  Home, LayoutDashboard, Menu, Plus, Search, Settings, ShieldCheck,
  Users, Wrench, X, Languages, MapPin, MoreHorizontal, TrendingUp,
  Clock3, Wallet, Eye, Filter, Download, BedDouble, Store, BriefcaseBusiness
} from "lucide-react";

type Property = {
  id: string; name: string; campus: string; type: string; status: "Available" | "Rented" | "Under maintenance";
  location: string; rent: number; tenant: string;
};

const initialProperties: Property[] = [
  { id: "HP-001", name: "Staff Residence — Block A", campus: "Main Campus", type: "Residential", status: "Rented", location: "Bishoftu", rent: 18500, tenant: "Abebe Kebede" },
  { id: "HP-002", name: "Commercial Unit 04", campus: "Main Campus", type: "Commercial", status: "Available", location: "Bishoftu", rent: 24000, tenant: "—" },
  { id: "HP-003", name: "Guest House — Room 12", campus: "Adama Campus", type: "Accommodation", status: "Rented", location: "Adama", rent: 12000, tenant: "Mekdes T." },
  { id: "HP-004", name: "Office Building — 2F", campus: "Main Campus", type: "Office", status: "Under maintenance", location: "Bishoftu", rent: 32000, tenant: "—" },
  { id: "HP-005", name: "Staff Residence — Block C", campus: "Debre Zeit Campus", type: "Residential", status: "Available", location: "Bishoftu", rent: 16500, tenant: "—" }
];

const nav = [
  { label: "Workspace", items: [{ name: "Overview", icon: LayoutDashboard }, { name: "Properties", icon: Building2 }, { name: "Tenants & agreements", icon: Users }, { name: "Lease monitoring", icon: CalendarDays }, { name: "Sales pipeline", icon: TrendingUp }, { name: "Payments", icon: CircleDollarSign }, { name: "Maintenance", icon: Wrench }] },
  { label: "Management", items: [{ name: "Marketplace", icon: Store }, { name: "Reports", icon: ClipboardList }, { name: "Documents", icon: FileText }] }
];

const money = (n: number) => "ETB " + n.toLocaleString("en-US");
const statusClass = (s: Property["status"]) => s === "Available" ? "green" : s === "Rented" ? "blue" : "amber";

export default function HomePage() {
  const [active, setActive] = useState("Overview");
  const [properties, setProperties] = useState(initialProperties);
  const [query, setQuery] = useState("");
  const [campus, setCampus] = useState("All campuses");
  const [modal, setModal] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [form, setForm] = useState({ name: "", campus: "Main Campus", type: "Residential", location: "Bishoftu", rent: "15000" });

  const filtered = useMemo(() => properties.filter(p =>
    (campus === "All campuses" || p.campus === campus) &&
    (p.name + p.id + p.type + p.tenant).toLowerCase().includes(query.toLowerCase())
  ), [properties, campus, query]);

  const addProperty = (e: FormEvent) => {
    e.preventDefault();
    const p: Property = { id: "HP-" + String(properties.length + 1).padStart(3, "0"), name: form.name, campus: form.campus, type: form.type, status: "Available", location: form.location, rent: Number(form.rent), tenant: "—" };
    setProperties([p, ...properties]); setModal(false); setActive("Properties");
    setForm({ name: "", campus: "Main Campus", type: "Residential", location: "Bishoftu", rent: "15000" });
  };

  const stats = [
    { title: "Total properties", value: String(properties.length).padStart(2, "0"), note: "+2 this quarter", icon: Building2, trend: "up", color: "navy" },
    { title: "Occupied units", value: String(properties.filter(p => p.status === "Rented").length).padStart(2, "0"), note: "Across all campuses", icon: Home, trend: "up", color: "teal" },
    { title: "Monthly rent due", value: money(865000), note: "Current billing cycle", icon: Wallet, trend: "neutral", color: "gold" },
    { title: "Open maintenance", value: "08", note: "3 need attention", icon: Wrench, trend: "down", color: "rose" }
  ];

  const sectionTitle = active === "Overview" ? "Good morning, Property Team" : active;
  const sectionSub = active === "Overview" ? "Here’s what’s happening across your university properties." : "Manage and monitor " + active.toLowerCase() + " across all university campuses.";

  return (
    <div className="app-shell">
      <aside className={"sidebar " + (mobileNav ? "sidebar-open" : "")}>
        <div className="brand"><div className="brand-mark">H</div><div><strong>HARAMBEE</strong><span>PROPERTY PORTAL</span></div><button className="mobile-close" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
        <div className="workspace-label">UNIVERSITY WORKSPACE</div>
        <div className="campus-select"><Building2 size={16}/><span>Harambe University</span><ChevronDown size={15}/></div>
        {nav.map(group => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(item => <button key={item.name} onClick={() => {setActive(item.name);setMobileNav(false);}} className={"nav-item " + (active === item.name ? "active" : "")}><item.icon size={18}/><span>{item.name}</span>{item.name === "Payments" && <i className="nav-dot"/>}</button>)}</div>)}
        <div className="nav-group"><div className="nav-label">SYSTEM</div><button className={"nav-item " + (active === "Settings" ? "active" : "")} onClick={() => setActive("Settings")}><Settings size={18}/><span>Settings</span></button></div>
        <div className="sidebar-bottom"><div className="secure-card"><div className="secure-icon"><ShieldCheck size={17}/></div><div><strong>University managed</strong><span>Secure internal workspace</span></div></div><div className="profile"><div className="avatar">PT</div><div className="profile-info"><strong>Property Team</strong><span>Administrator</span></div><MoreHorizontal size={19}/></div></div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="topbar-left"><button className="mobile-menu" onClick={() => setMobileNav(true)}><Menu/></button><div className="crumb">Harambe University <span>/</span> <b>{active}</b></div></div><div className="top-actions"><div className="top-search"><Search size={16}/><input placeholder="Search anything..." value={query} onChange={e => setQuery(e.target.value)}/><kbd>⌘ K</kbd></div><button className="language-btn" onClick={() => setLanguage(language === "EN" ? "አማ" : "EN")}><Languages size={17}/>{language}<ChevronDown size={13}/></button><button className="icon-button notification"><Bell size={19}/><i/></button><div className="top-avatar">PT</div></div></header>

        <div className="page-content">
          <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> UNIVERSITY PROPERTY OPERATIONS</div><h1>{sectionTitle}</h1><p>{sectionSub}</p></div><div className="welcome-actions"><button className="outline-btn" onClick={() => setActive("Reports")}><Download size={16}/> Export report</button><button className="primary-btn" onClick={() => setModal(true)}><Plus size={17}/> Add property</button></div></div>
          <div className="demo-ribbon"><span/> DEMONSTRATION MODE — SAMPLE RECORDS ONLY. NO LIVE UNIVERSITY PROPERTY OR FINANCIAL DATA IS CONNECTED.</div>

          {active === "Overview" || active === "Properties" ? <>
            <div className="stats-grid">{stats.map(s => <div className="stat-card" key={s.title}><div className="stat-top"><span>{s.title}</span><div className={"stat-icon " + s.color}><s.icon size={19}/></div></div><div className="stat-value">{s.value}</div><div className="stat-note">{s.trend === "up" ? <ArrowUpRight size={14}/> : s.trend === "down" ? <ArrowDownRight size={14}/> : <Activity size={14}/>}<span>{s.note}</span></div></div>)}</div>
            {active === "Overview" && <div className="middle-grid"><section className="panel occupancy-panel"><div className="panel-heading"><div><h3>Portfolio occupancy</h3><p>Property distribution by current status</p></div><button className="select-small">This year <ChevronDown size={13}/></button></div><div className="occupancy-content"><div className="donut"><div><strong>{Math.round(properties.filter(p => p.status === "Rented").length / Math.max(properties.length,1) * 100)}%</strong><span>Occupied</span></div></div><div className="legend"><div><i className="legend-dot dot-blue"/><span>Occupied</span><b>{properties.filter(p => p.status === "Rented").length}</b></div><div><i className="legend-dot dot-green"/><span>Available</span><b>{properties.filter(p => p.status === "Available").length}</b></div><div><i className="legend-dot dot-amber"/><span>Maintenance</span><b>{properties.filter(p => p.status === "Under maintenance").length}</b></div></div></div></section>
              <section className="panel activity-panel"><div className="panel-heading"><div><h3>Operational overview</h3><p>Items requiring attention</p></div><button className="more-btn"><MoreHorizontal size={19}/></button></div><div className="activity-list"><div className="activity-item"><div className="activity-symbol amber-bg"><Clock3 size={17}/></div><div><strong>Rent collection review</strong><span>12 payments awaiting verification</span></div><b className="activity-count">12</b></div><div className="activity-item"><div className="activity-symbol blue-bg"><FileText size={17}/></div><div><strong>Agreements expiring</strong><span>Next 30 days</span></div><b className="activity-count">04</b></div><div className="activity-item"><div className="activity-symbol teal-bg"><Wrench size={17}/></div><div><strong>Maintenance requests</strong><span>Open work orders</span></div><b className="activity-count">08</b></div></div><button className="text-link" onClick={() => setActive("Payments")}>Review operations <span>→</span></button></section></div>}
            <section className="panel property-panel"><div className="panel-heading"><div><h3>{active === "Overview" ? "Recent properties" : "Property registry"}</h3><p>{active === "Overview" ? "Latest updates from your portfolio" : "Verified university property records"}</p></div><div className="table-tools"><select value={campus} onChange={e => setCampus(e.target.value)}><option>All campuses</option><option>Main Campus</option><option>Adama Campus</option><option>Debre Zeit Campus</option></select><button className="filter-btn" onClick={() => setQuery("")}><Filter size={15}/> Clear</button></div></div><div className="table-wrap"><table><thead><tr><th>PROPERTY</th><th>PROPERTY ID</th><th>CAMPUS</th><th>TYPE</th><th>MONTHLY RENT</th><th>STATUS</th><th/></tr></thead><tbody>{filtered.map(p => <tr key={p.id}><td><div className="property-name"><div className="property-thumb"><Building2 size={18}/></div><div><strong>{p.name}</strong><span><MapPin size={11}/>{p.location}</span></div></div></td><td className="muted-cell">{p.id}</td><td>{p.campus}</td><td>{p.type}</td><td className="money-cell">{money(p.rent)}</td><td><span className={"status-pill " + statusClass(p.status)}><i/>{p.status}</span></td><td><button className="row-more" aria-label="More actions"><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty-state">No matching properties. Try another search.</div>}</div><div className="table-footer"><span>Showing <b>{filtered.length}</b> of <b>{properties.length}</b> properties</span><button onClick={() => setActive("Properties")}>View property registry <span>→</span></button></div></section>
          </> : active === "Lease monitoring" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Rental and lease monitoring</h3><p>Track occupancy, agreement dates, scheduled rent and collection status.</p></div><span className="demo-flag">SAMPLE DATA</span></div>
            <div className="tracking-kpis"><div><span>Active leases</span><b>58</b><small>All campuses</small></div><div><span>Renewals in 30 days</span><b>06</b><small>Review required</small></div><div><span>Rent overdue</span><b>ETB 124,500</b><small>Illustrative balance</small></div><div><span>Collection rate</span><b>92.4%</b><small>Illustrative period</small></div></div>
            <div className="panel-heading subheading"><div><h3>Lease register</h3><p>Example records for interface demonstration only.</p></div><button className="filter-btn"><Filter size={15}/> Filter records</button></div>
            <div className="table-wrap"><table><thead><tr><th>TENANT</th><th>PROPERTY</th><th>AGREEMENT</th><th>MONTHLY RENT</th><th>NEXT DUE</th><th>PAYMENT STATUS</th><th>LEASE END</th></tr></thead><tbody>{[{tenant:"Sample Tenant A",property:"Staff Residence A-04",agreement:"AGR-2026-014",rent:"18,500",due:"05 Jan 2027",status:"Paid",end:"30 Jun 2027"},{tenant:"Sample Tenant B",property:"Commercial Unit 04",agreement:"AGR-2026-018",rent:"24,000",due:"01 Jan 2027",status:"Overdue",end:"31 Mar 2027"},{tenant:"Sample Tenant C",property:"Guest House 12",agreement:"AGR-2026-021",rent:"12,000",due:"10 Jan 2027",status:"Due soon",end:"15 Feb 2027"},{tenant:"Sample Tenant D",property:"Office Suite 2F",agreement:"AGR-2026-009",rent:"32,000",due:"01 Jan 2027",status:"Under verification",end:"30 Sep 2027"}].map(x=><tr key={x.agreement}><td><b className="table-strong">{x.tenant}</b></td><td>{x.property}</td><td className="muted-cell">{x.agreement}</td><td className="money-cell">ETB {x.rent}</td><td>{x.due}</td><td><span className={"status-pill "+(x.status==="Paid"?"green":x.status==="Overdue"?"amber":"blue")}>{x.status}</span></td><td>{x.end}</td></tr>)}</tbody></table></div>
            <p className="tracking-note"><ShieldCheck size={14}/> Production lease monitoring must be driven by signed agreements, approved schedules and verified finance records.</p>
          </section>
          : active === "Sales pipeline" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Property sales pipeline</h3><p>Follow each sale inquiry from first interest through authorized completion.</p></div><span className="demo-flag">SAMPLE DATA</span></div>
            <div className="sales-stages">{[{name:"Interest received",count:"08",tone:"green"},{name:"Eligibility review",count:"04",tone:"blue"},{name:"Due diligence",count:"02",tone:"gold"},{name:"Approval / agreement",count:"01",tone:"blue"},{name:"Completed",count:"03",tone:"green"}].map(x=><div className="sales-stage" key={x.name}><span className={"stage-indicator "+x.tone}/><small>{x.name}</small><b>{x.count}</b></div>)}</div>
            <div className="panel-heading subheading"><div><h3>Sale inquiry register</h3><p>Example sales records — no real buyer information.</p></div><button className="filter-btn"><Filter size={15}/> Filter pipeline</button></div>
            <div className="table-wrap"><table><thead><tr><th>PROPERTY</th><th>INQUIRY ID</th><th>INTERESTED PARTY</th><th>INDICATIVE VALUE</th><th>CURRENT STAGE</th><th>RESPONSIBLE TEAM</th><th>UPDATED</th></tr></thead><tbody>{[{property:"Institutional Plot 02",id:"SAL-2026-004",buyer:"Prospective Buyer A",value:"By valuation",stage:"Due diligence",team:"Property + Legal",date:"18 Dec 2026"},{property:"Residential Block C",id:"SAL-2026-007",buyer:"Prospective Buyer B",value:"By valuation",stage:"Eligibility review",team:"Property Office",date:"20 Dec 2026"},{property:"Commercial Building 1",id:"SAL-2026-009",buyer:"Prospective Buyer C",value:"By valuation",stage:"Approval / agreement",team:"Property + Finance",date:"22 Dec 2026"}].map(x=><tr key={x.id}><td><b className="table-strong">{x.property}</b></td><td className="muted-cell">{x.id}</td><td>{x.buyer}</td><td>{x.value}</td><td><span className="status-pill blue">{x.stage}</span></td><td>{x.team}</td><td>{x.date}</td></tr>)}</tbody></table></div>
            <p className="tracking-note"><ShieldCheck size={14}/> No property is marked sold until legal and financial checks, authorized approval and transfer evidence are recorded.</p>
          </section>
          : active === "Payments" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Rent and payment control</h3><p>Separate upcoming charges, received funds and receipts requiring finance verification.</p></div><span className="demo-flag">SAMPLE DATA</span></div>
            <div className="tracking-kpis"><div><span>Due this cycle</span><b>ETB 865,000</b><small>Illustrative total</small></div><div><span>Verified received</span><b>ETB 740,500</b><small>Illustrative total</small></div><div><span>Awaiting verification</span><b>12</b><small>Receipt records</small></div><div><span>Overdue accounts</span><b>07</b><small>Follow-up required</small></div></div>
            <div className="panel-heading subheading"><div><h3>Payment register</h3><p>Payment evidence, allocation and verification history.</p></div><button className="filter-btn"><Filter size={15}/> Filter payments</button></div>
            <div className="table-wrap"><table><thead><tr><th>PAYMENT ID</th><th>ACCOUNT / TENANT</th><th>PROPERTY</th><th>AMOUNT</th><th>DUE DATE</th><th>PAYMENT STATE</th><th>VERIFICATION</th></tr></thead><tbody>{[{id:"PAY-2026-188",tenant:"Sample Tenant A",property:"Staff Residence A-04",amount:"18,500",due:"01 Dec 2026",state:"Paid",verify:"Verified"},{id:"PAY-2026-193",tenant:"Sample Tenant B",property:"Commercial Unit 04",amount:"24,000",due:"01 Dec 2026",state:"Overdue",verify:"Not received"},{id:"PAY-2026-201",tenant:"Sample Tenant C",property:"Guest House 12",amount:"12,000",due:"05 Dec 2026",state:"Under verification",verify:"Receipt submitted"},{id:"PAY-2026-207",tenant:"Sample Tenant D",property:"Office Suite 2F",amount:"32,000",due:"10 Dec 2026",state:"Partially paid",verify:"Part payment verified"}].map(x=><tr key={x.id}><td className="muted-cell">{x.id}</td><td><b className="table-strong">{x.tenant}</b></td><td>{x.property}</td><td className="money-cell">ETB {x.amount}</td><td>{x.due}</td><td><span className={"status-pill "+(x.state==="Paid"?"green":x.state==="Overdue"?"amber":"blue")}>{x.state}</span></td><td>{x.verify}</td></tr>)}</tbody></table></div>
            <p className="tracking-note"><ShieldCheck size={14}/> A receipt upload is not the same as a verified payment. Finance authorization and reconciliation are required before closing a balance.</p>
          </section>
          : <section className="panel placeholder-panel"><div className="placeholder-icon"><ClipboardList size={26}/></div><h2>{active}</h2><p>This workspace section is part of the project roadmap. The dashboard foundation is live; the next development phase will connect this area to secure records, workflows and permissions.</p><div className="roadmap-tags"><span>Role-based access</span><span>Campus-aware data</span><span>Audit history</span></div><button className="primary-btn" onClick={() => setActive("Overview")}>Return to overview</button></section>}
          <footer className="footer"><span>© 2026 Harambe University · HARAMBEE PROPERTY</span><span><i className="footer-dot"/> System workspace <span className="footer-divider">·</span> Version 0.1.0</span></footer>
        </div>
      </main>
      {mobileNav && <div className="mobile-overlay" onClick={() => setMobileNav(false)}/>}
      {modal && <div className="modal-backdrop" onMouseDown={e => {if(e.target === e.currentTarget) setModal(false);}}><form className="modal" onSubmit={addProperty}><div className="modal-head"><div><span className="eyebrow">PROPERTY REGISTRY</span><h2>Add a property</h2><p>Create a new university property record.</p></div><button type="button" className="icon-button" onClick={() => setModal(false)}><X size={19}/></button></div><label>Property name<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder="e.g. Staff Residence — Block D"/></label><div className="form-row"><label>Campus<select value={form.campus} onChange={e => setForm({...form,campus:e.target.value})}><option>Main Campus</option><option>Adama Campus</option><option>Debre Zeit Campus</option></select></label><label>Property type<select value={form.type} onChange={e => setForm({...form,type:e.target.value})}><option>Residential</option><option>Commercial</option><option>Office</option><option>Land</option><option>Accommodation</option></select></label></div><div className="form-row"><label>Location<input value={form.location} onChange={e => setForm({...form,location:e.target.value})}/></label><label>Monthly rent (ETB)<input required type="number" min="0" value={form.rent} onChange={e => setForm({...form,rent:e.target.value})}/></label></div><div className="modal-foot"><button type="button" className="outline-btn" onClick={() => setModal(false)}>Cancel</button><button className="primary-btn" type="submit"><Plus size={16}/> Save property</button></div></form></div>}
    </div>
  );
}