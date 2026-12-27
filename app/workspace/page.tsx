"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseClient, isStaffRole } from "../../lib/supabase/client";
import type { FormEvent } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, ArrowRight, Bell, Building2, CalendarDays,
  CheckCircle2, ChevronDown, CircleDollarSign, ClipboardList, FileText,
  Home, LayoutDashboard, Menu, Plus, Search, Settings, ShieldCheck,
  Users, Wrench, X, Languages, MapPin, MoreHorizontal, TrendingUp,
  Clock3, Wallet, Eye, Filter, Download, BedDouble, Store, BriefcaseBusiness
} from "lucide-react";

type Property = {
  id: string; recordId?: string; name: string; branch: string; type: string; status: "Draft" | "Available" | "Rented" | "Under maintenance" | "Reserved" | "Sold" | "Unavailable";
  location: string; rent: number; tenant: string; listing: "Rent" | "Sale"; salePrice: number; photos: string[];
  leaseStart?: string; leaseEnd?: string; leaseMonths?: number; paidMonths?: number; paidAmount?: number; totalAmount?: number; paymentStatus?: string; lastPayment?: string; nextDue?: string; agreement?: string; deposit?: number;
};

const initialProperties: Property[] = [
  { id: "HP-001", name: "Staff Residence — Block A", branch: "Central Branch", type: "Residential", status: "Rented", location: "Bishoftu", rent: 18500, tenant: "Sample Tenant A", listing: "Rent", salePrice: 0, photos: [], leaseStart: "01 Jul 2026", leaseEnd: "30 Jun 2027", leaseMonths: 12, paidMonths: 6, paidAmount: 111000, totalAmount: 222000, paymentStatus: "Partially paid", lastPayment: "05 Dec 2026", nextDue: "05 Jan 2027", agreement: "AGR-2026-014", deposit: 18500 },
  { id: "HP-002", name: "Commercial Unit 04", branch: "Central Branch", type: "Commercial", status: "Available", location: "Bishoftu", rent: 24000, tenant: "—", listing: "Rent", salePrice: 0, photos: [], paymentStatus: "No active account", agreement: "Not assigned" },
  { id: "HP-003", name: "Guest House — Room 12", branch: "Adama Branch", type: "Accommodation", status: "Rented", location: "Adama", rent: 12000, tenant: "Sample Tenant B", listing: "Rent", salePrice: 0, photos: [], leaseStart: "01 Oct 2026", leaseEnd: "31 Mar 2027", leaseMonths: 6, paidMonths: 3, paidAmount: 36000, totalAmount: 72000, paymentStatus: "Partially paid", lastPayment: "10 Dec 2026", nextDue: "10 Jan 2027", agreement: "AGR-2026-021", deposit: 12000 },
  { id: "HP-004", name: "Office Building — 2F", branch: "Central Branch", type: "Office", status: "Under maintenance", location: "Bishoftu", rent: 32000, tenant: "—", listing: "Rent", salePrice: 0, photos: [], paymentStatus: "No active account", agreement: "Not assigned" },
  { id: "HP-005", name: "Staff Residence — Block C", branch: "Bishoftu Branch", type: "Residential", status: "Available", location: "Bishoftu", rent: 16500, tenant: "—", listing: "Rent", salePrice: 0, photos: [], paymentStatus: "No active account", agreement: "Not assigned" },
  { id: "HP-006", name: "Family Residence — Garden Wing", branch: "Central Branch", type: "Residential", status: "Available", location: "Bishoftu · University district", rent: 28500, tenant: "—", listing: "Rent", salePrice: 0, photos: [], deposit: 28500, paymentStatus: "Awaiting tenant", agreement: "Not assigned" },
  { id: "HP-007", name: "Guest House — Suite 08", branch: "Adama Branch", type: "Accommodation", status: "Reserved", location: "Adama · Campus guest quarter", rent: 14500, tenant: "Demo applicant", listing: "Rent", salePrice: 0, photos: [], paymentStatus: "Reservation pending", agreement: "AGR-D-008" },
  { id: "HP-008", name: "Retail Pavilion — Unit 02", branch: "Central Branch", type: "Commercial", status: "Available", location: "Bishoftu · Main access road", rent: 29500, tenant: "—", listing: "Rent", salePrice: 0, photos: [], paymentStatus: "No active account", agreement: "Not assigned" },
  { id: "HP-009", name: "Professional Office — Suite 3B", branch: "Bishoftu Branch", type: "Office", status: "Rented", location: "Bishoftu · Business zone", rent: 36000, tenant: "Sample Consulting Group", listing: "Rent", salePrice: 0, photos: [], leaseStart: "01 Sep 2026", leaseEnd: "31 Aug 2027", leaseMonths: 12, paidMonths: 4, paidAmount: 144000, totalAmount: 432000, paymentStatus: "Partially paid", lastPayment: "02 Dec 2026", nextDue: "02 Jan 2027", agreement: "AGR-2026-033", deposit: 36000 },
  { id: "HP-010", name: "Workshop & Storage Bay", branch: "Adama Branch", type: "Warehouse", status: "Under maintenance", location: "Adama · Logistics zone", rent: 42000, tenant: "—", listing: "Rent", salePrice: 0, photos: [], paymentStatus: "No active account", agreement: "Not assigned" },
  { id: "HP-011", name: "Two-bedroom Residence — East", branch: "Campus 02", type: "Residential", status: "Rented", location: "Bishoftu · East residential area", rent: 22500, tenant: "Sample Tenant C", listing: "Rent", salePrice: 0, photos: [], leaseStart: "01 Aug 2026", leaseEnd: "31 Jul 2027", leaseMonths: 12, paidMonths: 5, paidAmount: 112500, totalAmount: 270000, paymentStatus: "Partially paid", lastPayment: "01 Dec 2026", nextDue: "01 Jan 2027", agreement: "AGR-2026-029", deposit: 22500 },
  { id: "HP-012", name: "Campus Café Retail Unit", branch: "Campus 03", type: "Commercial", status: "Available", location: "Bishoftu · Campus 03", rent: 18500, tenant: "—", listing: "Rent", salePrice: 0, photos: [], paymentStatus: "No active account", agreement: "Not assigned" },
  { id: "HP-013", name: "Administration Annex — Floor 1", branch: "Central Branch", type: "Office", status: "Reserved", location: "Bishoftu · Central campus", rent: 51000, tenant: "Demo department", listing: "Rent", salePrice: 0, photos: [], paymentStatus: "Reservation pending", agreement: "AGR-D-013" },
  { id: "HP-014", name: "Development Parcel — East Gate", branch: "Campus 02", type: "Land", status: "Available", location: "Bishoftu · Expansion zone", rent: 0, tenant: "—", listing: "Sale", salePrice: 2850000, photos: [], paymentStatus: "No active account", agreement: "Subject to institutional approval" },
  { id: "HP-015", name: "Staff Apartment — Block D", branch: "Adama Branch", type: "Residential", status: "Available", location: "Adama · Staff housing", rent: 19500, tenant: "—", listing: "Rent", salePrice: 0, photos: [], paymentStatus: "No active account", agreement: "Not assigned" }
];

const nav = [
  { label: "Workspace", items: [{ name: "Overview", icon: LayoutDashboard }, { name: "Properties", icon: Building2 }, { name: "Tenants & agreements", icon: Users }, { name: "Lease monitoring", icon: CalendarDays }, { name: "Sales pipeline", icon: TrendingUp }, { name: "Payments", icon: CircleDollarSign }, { name: "Maintenance", icon: Wrench }] },
  { label: "Management", items: [{ name: "Marketplace", icon: Store }, { name: "Finance overview", icon: Wallet }, { name: "EV charging operations", icon: Activity }, { name: "Car wash operations", icon: Wrench }, { name: "Employee management", icon: Users }, { name: "Reports", icon: ClipboardList }, { name: "Documents", icon: FileText }] }
];

const money = (n: number) => "ETB " + n.toLocaleString("en-US");
const accountStateLabel = (name: string, state: string) => name || (state === "preview" ? "Preview user" : "University staff");
const statusClass = (s: Property["status"]) => s === "Available" ? "green" : s === "Rented" ? "blue" : "amber";

export default function HomePage() {
  const router = useRouter();
  const [accessState, setAccessState] = useState<"checking" | "preview" | "authorized" | "blocked">("checking");
  const [accountRole, setAccountRole] = useState("");
  const [accountName, setAccountName] = useState("");
  const [campuses, setCampuses] = useState<{id:string;name:string}[]>([]);
  const [liveMetrics, setLiveMetrics] = useState<{outstanding:number|null;maintenance:number|null}>({outstanding:null,maintenance:null});
  const [sectionRows, setSectionRows] = useState<Record<string,any>[]>([]);
  const [sectionLoading, setSectionLoading] = useState(false);
  const [sectionError, setSectionError] = useState("");
  const [active, setActive] = useState("Overview");
  const [properties, setProperties] = useState(initialProperties);
  const [detailProperty, setDetailProperty] = useState<Property | null>(null);
  const [query, setQuery] = useState("");
  const [branch, setBranch] = useState("All branches");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [photoNames, setPhotoNames] = useState<string[]>([]);
  const [mobileNav, setMobileNav] = useState(false);
  const [notice, setNotice] = useState("");
  const [demoTaskState, setDemoTaskState] = useState<Record<string,string>>({});
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<{id:string;title:string;body:string;destination:string|null;read_at:string|null;created_at:string}[]>([]);
  const [form, setForm] = useState({ name: "", branch: "Central Branch", type: "Residential", location: "Bishoftu", rent: "15000", listing: "Rent" as "Rent" | "Sale", salePrice: "0" });

  useEffect(() => {
    let activeRequest = true;
    const connect = async () => {
      const demoRole = new URLSearchParams(window.location.search).get("demo");
      const demoAccounts: Record<string,{name:string;role:string}> = {
        employee:{name:"Employee Demo",role:"demo_employee"},
        director:{name:"Demo · Property Director",role:"property_director"},
        property:{name:"Demo · Property Officer",role:"property_officer"},
        finance:{name:"Demo · Finance Officer",role:"finance_officer"},
        maintenance:{name:"Demo · Maintenance Officer",role:"maintenance_officer"},
        sales:{name:"Demo · Sales Officer",role:"sales_officer"},
        auditor:{name:"Demo · Internal Auditor",role:"auditor"}
      };
      if (demoRole && demoAccounts[demoRole]) {
        if (activeRequest) {
          setAccountName(demoAccounts[demoRole].name);
          setAccountRole(demoAccounts[demoRole].role);
          setAccessState("preview");
          const landing:Record<string,string>={director:"Overview",property:"Properties",finance:"Payments",maintenance:"Maintenance",sales:"Sales pipeline",auditor:"Reports",employee:"Overview"};
          setActive(landing[demoRole]||"Overview");
        }
        return;
      }
      const supabase = getSupabaseClient();
      if (!supabase) { if (activeRequest) setAccessState("preview"); return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace("/login"); return; }
      const { data: profile, error } = await supabase.from("profiles").select("role,is_active,display_name").eq("id", user.id).single();
      if (error || !profile || !profile.is_active) { await supabase.auth.signOut(); router.replace("/login"); return; }
      if (!isStaffRole(profile.role)) { router.replace("/customer"); return; }
      if (!activeRequest) return;
      setAccountRole(profile.role);
      setAccountName(profile.display_name || user.email || "University staff");
      const [campusResult, propertyResult, notificationResult] = await Promise.all([
        supabase.from("campuses").select("id,name").eq("is_active", true).order("name"),
        supabase.from("properties").select("id,asset_code,title,property_type,status,city,public_location,rent_amount,sale_amount,purpose,campuses(name)").order("created_at", {ascending:false}),
        supabase.from("user_notifications").select("id,title,body,destination,read_at,created_at").eq("user_id", user.id).order("created_at", {ascending:false}).limit(8)
      ]);
      if (!activeRequest) return;
      if (campusResult.data) {
        const availableCampuses = campusResult.data as {id:string;name:string}[];
        setCampuses(availableCampuses);
        setForm(current => availableCampuses.some(item => item.name === current.branch) ? current : {...current,branch:availableCampuses[0]?.name || current.branch});
      }
      if (notificationResult.data) setNotifications(notificationResult.data as {id:string;title:string;body:string;destination:string|null;read_at:string|null;created_at:string}[]);
      if (propertyResult.error) { setNotice("Property records could not be loaded. Check campus permissions and database policies."); setProperties([]); }
      else setProperties((propertyResult.data || []).map((row:any) => ({
        id: row.asset_code, recordId: row.id, name: row.title, branch: row.campuses?.name || "Unassigned campus",
        type: row.property_type, status: row.status === "occupied" ? "Rented" : row.status === "under_maintenance" ? "Under maintenance" : row.status === "draft" || row.status === "verification_pending" || row.status === "approved" ? "Draft" : row.status === "reserved" ? "Reserved" : row.status === "sold" ? "Sold" : row.status === "available" ? "Available" : "Unavailable",
        location: row.city || row.public_location || "—", rent: Number(row.rent_amount || 0), tenant: "—",
        listing: row.purpose === "sale" ? "Sale" : "Rent", salePrice: Number(row.sale_amount || 0), photos: []
      })));
      if (["super_admin","property_director","finance_officer","auditor"].includes(profile.role)) {
        const {data:obligations} = await supabase.from("payment_obligations").select("amount_due,amount_received").neq("status","paid");
        if (activeRequest) setLiveMetrics(current => ({...current,outstanding:(obligations||[]).reduce((sum:any,item:any)=>sum+Math.max(0,Number(item.amount_due)-Number(item.amount_received)),0)}));
      }
      if (["super_admin","property_director","maintenance_officer","auditor"].includes(profile.role)) {
        const {data:workOrders} = await supabase.from("maintenance_requests").select("id").not("status","in","(verified,cancelled)");
        if (activeRequest) setLiveMetrics(current => ({...current,maintenance:(workOrders||[]).length}));
      }
      setAccessState("authorized");
    };
    void connect();
    return () => { activeRequest = false; };
  }, [router]);

  useEffect(() => {
    if (accessState !== "authorized" || ["Overview","Properties"].includes(active)) return;
    let current = true;
    const loadSection = async () => {
      const supabase = getSupabaseClient();
      if (!supabase) return;
      setSectionLoading(true); setSectionError(""); setSectionRows([]);
      let request: any = null;
      switch (active) {
        case "Tenants & agreements":
        case "Lease monitoring":
          request = supabase.from("leases").select("agreement_code,tenant_name,status,start_date,end_date,rent_amount,currency,property_id").order("created_at",{ascending:false}); break;
        case "Sales pipeline":
          request = supabase.from("sales_opportunities").select("opportunity_code,buyer_name,stage,offer_amount,currency,next_action,next_action_due,property_id").order("created_at",{ascending:false}); break;
        case "Payments":
        case "Finance overview":
          request = supabase.from("payment_obligations").select("charge_type,description,amount_due,amount_received,currency,due_date,status,property_id").order("due_date",{ascending:true}); break;
        case "Maintenance":
          request = supabase.from("maintenance_requests").select("title,priority,status,target_date,description,property_id").order("created_at",{ascending:false}); break;
        case "EV charging operations":
          request = supabase.from("service_bookings").select("service_type,requested_at,status,customer_note,location_id").eq("service_type","ev_charging").order("requested_at",{ascending:false}); break;
        case "Car wash operations":
          request = supabase.from("service_bookings").select("service_type,requested_at,status,customer_note,location_id").eq("service_type","car_wash").order("requested_at",{ascending:false}); break;
        case "Marketplace":
          request = supabase.from("properties").select("asset_code,title,property_type,purpose,status,city,rent_amount,sale_amount,currency,campuses(name)").order("created_at",{ascending:false}); break;
        case "Documents":
          request = supabase.from("leases").select("agreement_code,status,start_date,end_date,document_path").order("created_at",{ascending:false}); break;
        case "Employee management":
          if (!["super_admin","property_director"].includes(accountRole)) { setSectionError("Only the university super administrator or property director can view employee profiles."); setSectionLoading(false); return; }
          request = supabase.from("profiles").select("display_name,role,is_active,created_at").order("created_at",{ascending:false}); break;
        default:
          setSectionError("This module is not connected to live records yet."); setSectionLoading(false); return;
      }
      const {data,error} = await request;
      if (!current) return;
      if (error) setSectionError(error.message.includes("permission") || error.code === "42501" ? "Your account does not have permission to view these records." : "Records could not be loaded. Check the database configuration and role policies.");
      else setSectionRows((data || []) as Record<string,any>[]);
      setSectionLoading(false);
    };
    void loadSection();
    return () => { current = false; };
  }, [active, accessState, accountRole]);

  const filtered = useMemo(() => properties.filter(p =>
    (branch === "All branches" || p.branch === branch) &&
    (p.name + p.id + p.type + p.tenant).toLowerCase().includes(query.toLowerCase())
  ), [properties, branch, query]);

  const addProperty = async (e: FormEvent) => {
    e.preventDefault();
    if (accessState === "authorized") {
      const supabase = getSupabaseClient();
      const campus = campuses.find(item => item.name === form.branch);
      const { data: { user } } = supabase ? await supabase.auth.getUser() : { data: { user: null } };
      if (!supabase || !user) { setNotice("Your secure session has expired. Please sign in again."); return; }
      if (!campus) { setNotice("No matching approved campus is configured. Ask the university administrator to add the campus before registering property."); return; }
      const record = { campus_id: campus.id, title: form.name, property_type: form.type, purpose: form.listing.toLowerCase(), city: form.location, rent_amount: form.listing === "Rent" ? Number(form.rent) : null, sale_amount: form.listing === "Sale" ? Number(form.salePrice) : null, created_by: user.id };
      const result = editingId
        ? await supabase.from("properties").update(record).eq("asset_code", editingId).select("id").maybeSingle()
        : await supabase.from("properties").insert({ ...record, asset_code: "HP-" + Date.now().toString(36).toUpperCase(), status: "draft", is_published: false }).select("id").single();
      if (result.error) { setNotice("Property could not be saved: " + result.error.message); return; }
      if (!result.data) { setNotice("No property record was changed. Check your campus permissions and selected property."); return; }
      const { data: rows, error: reloadError } = await supabase.from("properties").select("id,asset_code,title,property_type,status,city,public_location,rent_amount,sale_amount,purpose,campuses(name)").order("created_at", {ascending:false});
      if (reloadError) { setNotice("Saved, but the property list could not refresh."); return; }
      setProperties((rows || []).map((row:any) => ({ id:row.asset_code,recordId:row.id,name:row.title,branch:row.campuses?.name||"Unassigned campus",type:row.property_type,status:row.status==="occupied"?"Rented":row.status==="under_maintenance"?"Under maintenance":row.status==="draft"?"Draft":"Available",location:row.city||row.public_location||"—",rent:Number(row.rent_amount||0),tenant:"—",listing:row.purpose==="sale"?"Sale":"Rent",salePrice:Number(row.sale_amount||0),photos:[] })));
      setModal(false); setActive("Properties"); setEditingId(null); setPhotoNames([]); setNotice("Property saved to the university register as a draft. It is not publicly listed.");
      return;
    }
    const previous = editingId ? properties.find(x => x.id === editingId) : undefined;
    const p: Property = { id: editingId ?? "HP-" + String(properties.length + 1).padStart(3, "0"), name: form.name, branch: form.branch, type: form.type, status: previous?.status ?? "Available", location: form.location, rent: Number(form.rent), tenant: previous?.tenant ?? "—", listing: form.listing, salePrice: Number(form.salePrice), photos: photoNames };
    setProperties(old => editingId ? old.map(x => x.id === editingId ? p : x) : [p, ...old]);
    setModal(false); setActive("Properties"); setEditingId(null); setPhotoNames([]);
    setForm({ name: "", branch: "Central Branch", type: "Residential", location: "Bishoftu", rent: "15000", listing: "Rent", salePrice: "0" });
  };

  const markNotificationRead = async (id: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from("user_notifications").update({read_at:new Date().toISOString()}).eq("id",id);
    if (!error) setNotifications(items => items.map(item => item.id === id ? {...item,read_at:new Date().toISOString()} : item));
  };

  const exportProperties = () => {
    const headers = ["Property ID","Property name","Branch","Type","Location","Listing","Monthly rent ETB","Sale price ETB","Status","Tenant"];
    const rows = properties.map(p => [p.id,p.name,p.branch,p.type,p.location,p.listing,p.rent,p.salePrice,p.status,p.tenant]);
    const csv = [headers, ...rows].map(row => row.map(value => '"' + String(value ?? '').replaceAll('"', '""') + '"').join(',')).join('\n');
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = accessState === "preview" ? "harambee-property-register-demo.csv" : "harambee-property-register.csv"; link.click();
    URL.revokeObjectURL(url);
    setNotice(accessState === "preview" ? "Sample property register exported." : "Your campus-visible property register was exported.");
  };

  const stats = [
    { title: "Total properties", value: String(properties.length).padStart(2, "0"), note: accessState === "preview" ? "Illustrative sample" : "Live campus register", icon: Building2, trend: "up", color: "navy" },
    { title: "Occupied units", value: String(properties.filter(p => p.status === "Rented").length).padStart(2, "0"), note: accessState === "preview" ? "Illustrative sample" : "From live property status", icon: Home, trend: "up", color: "teal" },
    { title: "Outstanding payments", value: accessState === "preview" ? money(865000) : liveMetrics.outstanding === null ? "Restricted" : money(liveMetrics.outstanding), note: accessState === "preview" ? "Illustrative sample" : "Unpaid obligations visible to your role", icon: Wallet, trend: "neutral", color: "gold" },
    { title: "Open maintenance", value: accessState === "preview" ? "08" : liveMetrics.maintenance === null ? "Restricted" : String(liveMetrics.maintenance).padStart(2,"0"), note: accessState === "preview" ? "Illustrative sample" : "Open work orders visible to your role", icon: Wrench, trend: "down", color: "rose" }
  ];

  const sectionTitle = active === "Overview" ? "Good morning, " + (accountName || "Property Team") : active;
  const sectionSub = active === "Overview" ? "Here’s what’s happening across your HARAMBEE PROPERTIES properties." : "Manage and monitor " + active.toLowerCase() + " across all HARAMBEE PROPERTIES branches.";

  if (accessState === "checking") return <div className="workspace-access-state"><div className="workspace-access-card"><span className="eyebrow">HARAMBEE PROPERTY</span><h1>Checking workspace access</h1><p>Verifying your account and campus permissions…</p></div></div>;
  if (accessState === "blocked") return null;

  return (
    <div className="app-shell">

      <aside className={"sidebar " + (mobileNav ? "sidebar-open" : "")}>
        <div className="brand"><div className="brand-mark">H</div><div><strong>HARAMBEE</strong><span>PROPERTIES</span></div><button className="mobile-close" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
        <div className="workspace-label">EMPLOYEE WORKSPACE</div>
        <div className="branch-select"><Building2 size={16}/><span>HARAMBEE PROPERTIES</span><ChevronDown size={15}/></div>
        {nav.map(group => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(item => <button key={item.name} onClick={() => {setActive(item.name);setMobileNav(false);}} className={"nav-item " + (active === item.name ? "active" : "")}><item.icon size={18}/><span>{item.name}</span>{item.name === "Payments" && <i className="nav-dot"/>}</button>)}</div>)}
        <div className="nav-group"><div className="nav-label">SYSTEM</div><button className={"nav-item " + (active === "Settings" ? "active" : "")} onClick={() => setActive("Settings")}><Settings size={18}/><span>Settings</span></button></div>
        <div className="sidebar-bottom"><div className="secure-card"><div className="secure-icon"><ShieldCheck size={17}/></div><div><strong>Company managed</strong><span>Secure internal workspace</span></div></div><div className="profile"><div className="avatar">PT</div><div className="profile-info"><strong>{accountStateLabel(accountName, accessState)}</strong><span>{accessState === "preview" ? "Preview account" : accountRole.replaceAll("_"," ")}</span></div><MoreHorizontal size={19}/></div></div>
      </aside>

      <main className="main-area">
      {accessState === "preview" && <div className="workspace-preview-banner">Preview mode · Connect the approved Supabase project to enable secure staff access and persistent records.</div>}
      {accessState === "authorized" && <div className="workspace-preview-banner">Secure workspace · Signed in with role: {accountRole.replaceAll("_"," ")} · Property changes are saved as unpublished drafts.</div>}
        <header className="topbar"><div className="topbar-left"><button className="mobile-menu" onClick={() => setMobileNav(true)}><Menu/></button><div className="crumb">HARAMBEE PROPERTIES <span>/</span> <b>{active}</b></div></div><div className="top-actions"><div className="top-search"><Search size={16}/><input aria-label="Search property records" placeholder="Search property records..." value={query} onChange={e => setQuery(e.target.value)}/></div><button className="language-btn" onClick={() => setNotice("The Amharic language pack is planned; this preview currently displays English only.")}><Languages size={17}/>EN preview<ChevronDown size={13}/></button><button className="icon-button notification" aria-label="Open notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen(open => !open)}><Bell size={19}/><i/></button><div className="top-avatar" aria-label={accountName||"Demo profile"}>{accountName.split(" ").filter(Boolean).slice(0,2).map(part=>part[0]).join("").toUpperCase()||"HP"}</div></div></header>

        <div className="page-content">
          <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> PROPERTY OPERATIONS</div><h1>{sectionTitle}</h1><p>{sectionSub}</p></div><div className="welcome-actions"><button className="outline-btn" onClick={exportProperties}><Download size={16}/> Export property CSV</button>{(["demo_employee","property_director","property_officer","super_admin"].includes(accountRole)) && <button className="primary-btn" onClick={() => {setEditingId(null);setPhotoNames([]);setForm({ name: "", branch: campuses[0]?.name || "Central Branch", type: "Residential", location: "", rent: "15000", listing: "Rent", salePrice: "0" });setModal(true);}}><Plus size={17}/> Add property</button>}</div></div>
          {accessState === "preview" ? <div className="demo-ribbon"><span/> DEMONSTRATION MODE — SAMPLE RECORDS ONLY. NO LIVE COMPANY PROPERTY OR FINANCIAL DATA IS CONNECTED.</div> : <div className="demo-ribbon live-ribbon"><span/> SECURE WORKSPACE — LIVE RECORDS ARE LIMITED BY YOUR ROLE AND CAMPUS PERMISSIONS.</div>}

          {active === "Overview" || active === "Properties" ? <>
            <div className="stats-grid">{stats.map(s => <div className="stat-card" key={s.title}><div className="stat-top"><span>{s.title}</span><div className={"stat-icon " + s.color}><s.icon size={19}/></div></div><div className="stat-value">{s.value}</div><div className="stat-note">{s.trend === "up" ? <ArrowUpRight size={14}/> : s.trend === "down" ? <ArrowDownRight size={14}/> : <Activity size={14}/>}<span>{s.note}</span></div></div>)}</div>
            {active === "Overview" && <div className="middle-grid"><section className="panel occupancy-panel"><div className="panel-heading"><div><h3>Portfolio occupancy</h3><p>Property distribution by current status</p></div><span className="demo-flag">{accessState === "preview" ? "SAMPLE PORTFOLIO" : "LIVE PORTFOLIO"}</span></div><div className="occupancy-content"><div className="donut"><div><strong>{Math.round(properties.filter(p => p.status === "Rented").length / Math.max(properties.length,1) * 100)}%</strong><span>Occupied</span></div></div><div className="legend"><div><i className="legend-dot dot-blue"/><span>Occupied</span><b>{properties.filter(p => p.status === "Rented").length}</b></div><div><i className="legend-dot dot-green"/><span>Available</span><b>{properties.filter(p => p.status === "Available").length}</b></div><div><i className="legend-dot dot-amber"/><span>Maintenance</span><b>{properties.filter(p => p.status === "Under maintenance").length}</b></div></div></div></section>
              <section className="panel activity-panel"><div className="panel-heading"><div><h3>Operational overview</h3><p>Items requiring attention</p></div><button className="more-btn" aria-label="Open operational reports" title="Open operational reports" onClick={() => setActive("Reports")}><MoreHorizontal size={19}/></button></div><div className="activity-list">{accessState === "preview" ? <><div className="activity-item"><div className="activity-symbol amber-bg"><Clock3 size={17}/></div><div><strong>Rent collection review</strong><span>Sample receipts awaiting verification</span></div><b className="activity-count">12</b></div><div className="activity-item"><div className="activity-symbol blue-bg"><FileText size={17}/></div><div><strong>Agreements expiring</strong><span>Illustrative 30-day review window</span></div><b className="activity-count">04</b></div><div className="activity-item"><div className="activity-symbol teal-bg"><Wrench size={17}/></div><div><strong>Maintenance requests</strong><span>Sample open work orders</span></div><b className="activity-count">08</b></div></> : <><div className="activity-item"><div className="activity-symbol amber-bg"><Clock3 size={17}/></div><div><strong>Outstanding payments</strong><span>Campus-visible balance</span></div><b className="activity-count">{liveMetrics.outstanding===null?"—":money(liveMetrics.outstanding)}</b></div><div className="activity-item"><div className="activity-symbol blue-bg"><FileText size={17}/></div><div><strong>Lease register</strong><span>Open authorized lease records</span></div><b className="activity-count">→</b></div><div className="activity-item"><div className="activity-symbol teal-bg"><Wrench size={17}/></div><div><strong>Open maintenance</strong><span>Campus-visible work orders</span></div><b className="activity-count">{liveMetrics.maintenance===null?"—":String(liveMetrics.maintenance)}</b></div></>}</div><button className="text-link" onClick={() => setActive("Payments")}>Review operations <span>→</span></button></section></div>}
            <section className="panel property-panel"><div className="panel-heading"><div><h3>{active === "Overview" ? "Recent properties" : "Property registry"}</h3><p>{active === "Overview" ? "Latest updates from your portfolio" : "Verified company property records"}</p></div><div className="table-tools"><select value={branch} onChange={e => setBranch(e.target.value)}><option>All branches</option>{(campuses.length ? campuses.map(campus => campus.name) : ["Central Branch","Adama Branch","Bishoftu Branch"]).map(name => <option key={name}>{name}</option>)}</select><button className="filter-btn" onClick={() => setQuery("")}><Filter size={15}/> Clear</button></div></div><div className="table-wrap"><table><thead><tr><th>PROPERTY</th><th>PROPERTY ID</th><th>BRANCH</th><th>TYPE</th><th>LISTING</th><th>RENT / MONTH</th><th>SALE PRICE</th><th>STATUS</th><th/></tr></thead><tbody>{filtered.map(p => <tr key={p.id}><td><button type="button" className="property-name property-open" onClick={()=>setDetailProperty(p)}><div className="property-thumb"><Building2 size={18}/></div><div><strong>{p.name}</strong><span><MapPin size={11}/>{p.location}</span></div></button></td><td className="muted-cell">{p.id}</td><td>{p.branch}</td><td>{p.type}</td><td><span className={"status-pill "+(p.listing==="Rent"?"blue":"amber")}>{p.listing}</span></td><td className="money-cell">{p.listing==="Rent"?money(p.rent):"—"}</td><td className="money-cell">{p.listing==="Sale"&&p.salePrice?money(p.salePrice):"—"}</td><td><span className={"status-pill " + statusClass(p.status)}><i/>{p.status}</span></td><td><div className="property-row-actions"><button className="row-more" aria-label={"View "+p.name+" details"} title="View full property, occupancy and payment details" onClick={()=>setDetailProperty(p)}><Eye size={17}/></button>{["demo_employee","property_director","property_officer","super_admin"].includes(accountRole) && <button className="row-more" aria-label={"Edit "+p.name} title="Edit property" onClick={()=>{setEditingId(p.id);setPhotoNames(p.photos);setForm({name:p.name,branch:p.branch,type:p.type,location:p.location,rent:String(p.rent),listing:p.listing,salePrice:String(p.salePrice)});setModal(true);}}><MoreHorizontal size={18}/></button>}</div></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty-state">No matching properties. Try another search.</div>}</div><div className="table-footer"><span>Showing <b>{filtered.length}</b> of <b>{properties.length}</b> properties</span><button onClick={() => setActive("Properties")}>View property registry <span>→</span></button></div></section>
          </> : accessState === "authorized" ? <section className="panel live-records-panel">
            <div className="panel-heading"><div><h3>{active}</h3><p>Live records available to your assigned role and campus permissions.</p></div><span className="demo-flag">CONNECTED RECORDS</span></div>
            {sectionLoading ? <div className="empty-state">Loading authorized records…</div> : sectionError ? <div className="empty-state" role="alert">{sectionError}</div> : sectionRows.length ? <div className="live-record-grid">{sectionRows.map((row,index)=><article className="live-record-card" key={String(row.id||row.agreement_code||row.opportunity_code||row.asset_code||index)}><div className="live-record-heading"><b>{String(row.title||row.agreement_code||row.opportunity_code||row.asset_code||row.display_name||row.description||"Operational record")}</b><span>{String(row.status||row.stage||"Record") .replaceAll("_"," ")}</span></div><dl>{Object.entries(row).filter(([key,value])=>!["title","agreement_code","opportunity_code","asset_code","display_name","status","stage","id"].includes(key)&&value!==null&&value!==undefined).map(([key,value])=><div key={key}><dt>{key.replaceAll("_"," ")}</dt><dd>{typeof value==="object"?JSON.stringify(value):String(value)}</dd></div>)}</dl></article>)}</div> : <div className="empty-state">No records are available in this section for your account yet.</div>}
          </section> : (active === "EV charging operations" || active === "Car wash operations") ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>{active === "EV charging operations" ? "EV charging network" : "Car wash operations"}</h3><p>{active === "EV charging operations" ? "Monitor charging locations, connectors, live port state, sessions and service history." : "Manage wash locations, service menus, bookings, vehicle queues and completion records."}</p></div><span className="demo-flag">SAMPLE SERVICE DATA</span></div>
            <div className="tracking-kpis">
              {active === "EV charging operations" ? <><div><span>Charging locations</span><b>03</b><small>Illustrative network</small></div><div><span>Total ports</span><b>12</b><small>AC and DC</small></div><div><span>Currently occupied</span><b>04</b><small>Sample sessions</small></div><div><span>Available ports</span><b>08</b><small>Illustrative state</small></div></> : <><div><span>Wash locations</span><b>02</b><small>Illustrative network</small></div><div><span>Services offered</span><b>04</b><small>Sample service menu</small></div><div><span>Bookings today</span><b>18</b><small>Illustrative schedule</small></div><div><span>Awaiting service</span><b>05</b><small>Sample queue</small></div></>}
            </div>
            <div className="panel-heading subheading"><div><h3>{active === "EV charging operations" ? "Location and port register" : "Location and service register"}</h3><p>Demonstration records only. Live telemetry and booking integrations are not connected in preview mode.</p></div></div>
            <div className="live-record-grid">
              {(active === "EV charging operations" ? [
                {name:"Main Campus Charging Hub",location:"Bishoftu · Main Campus",status:"8 available / 4 occupied",details:"12 ports · 6 AC · 6 DC fast · Sample uptime 98.2%"},
                {name:"Adama Campus Charge Point",location:"Adama · East Gate",status:"3 available / 1 occupied",details:"4 ports · AC and DC · Sample uptime 96.8%"},
                {name:"Bishoftu Staff Parking",location:"Bishoftu · Staff parking",status:"2 available / 2 occupied",details:"4 ports · AC charging · Sample uptime 97.4%"}
              ] : [
                {name:"Main Campus Car Wash",location:"Bishoftu · Main Campus",status:"Open · 2 service bays",details:"Exterior wash · Interior refresh · Full wash · Premium detailing"},
                {name:"Adama Vehicle Care Point",location:"Adama · Campus access road",status:"Open · 1 service bay",details:"Exterior wash · Interior refresh · Full wash"}
              ]).map(item=><article className="live-record-card" key={item.name}><div className="live-record-heading"><b>{item.name}</b><span>{item.status}</span></div><dl><div><dt>Location</dt><dd>{item.location}</dd></div><div><dt>{active === "EV charging operations" ? "Network details" : "Service menu"}</dt><dd>{item.details}</dd></div></dl></article>)}
            </div>
            <p className="tracking-note"><ShieldCheck size={14}/> These service modules are part of the same HARAMBEE PROPERTY platform and employee account. Live charger telemetry, bookings and service payments require their approved integrations.</p>
          </section> : active === "Lease monitoring" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Rental and lease monitoring</h3><p>Track occupancy, agreement dates, scheduled rent and collection status.</p></div><span className="demo-flag">SAMPLE DATA</span></div>
            <div className="tracking-kpis"><div><span>Active leases</span><b>58</b><small>All branches</small></div><div><span>Renewals in 30 days</span><b>06</b><small>Review required</small></div><div><span>Rent overdue</span><b>ETB 124,500</b><small>Illustrative balance</small></div><div><span>Collection rate</span><b>92.4%</b><small>Illustrative period</small></div></div>
            <div className="panel-heading subheading"><div><h3>Lease register</h3><p>Example records for interface demonstration only.</p></div><span className="demo-flag">FILTERS REQUIRE LIVE RECORDS</span></div>
            <div className="table-wrap"><table><thead><tr><th>TENANT</th><th>PROPERTY</th><th>AGREEMENT</th><th>MONTHLY RENT</th><th>NEXT DUE</th><th>PAYMENT STATUS</th><th>LEASE END</th></tr></thead><tbody>{[{tenant:"Sample Tenant A",property:"Staff Residence A-04",agreement:"AGR-2026-014",rent:"18,500",due:"05 Jan 2027",status:"Paid",end:"30 Jun 2027"},{tenant:"Sample Tenant B",property:"Commercial Unit 04",agreement:"AGR-2026-018",rent:"24,000",due:"01 Jan 2027",status:"Overdue",end:"31 Mar 2027"},{tenant:"Sample Tenant C",property:"Guest House 12",agreement:"AGR-2026-021",rent:"12,000",due:"10 Jan 2027",status:"Due soon",end:"15 Feb 2027"},{tenant:"Sample Tenant D",property:"Office Suite 2F",agreement:"AGR-2026-009",rent:"32,000",due:"01 Jan 2027",status:"Under verification",end:"30 Sep 2027"}].map(x=><tr key={x.agreement}><td><b className="table-strong">{x.tenant}</b></td><td>{x.property}</td><td className="muted-cell">{x.agreement}</td><td className="money-cell">ETB {x.rent}</td><td>{x.due}</td><td><span className={"status-pill "+(x.status==="Paid"?"green":x.status==="Overdue"?"amber":"blue")}>{x.status}</span></td><td>{x.end}</td></tr>)}</tbody></table></div>
            <p className="tracking-note"><ShieldCheck size={14}/> Production lease monitoring must be driven by signed agreements, approved schedules and verified finance records.</p>
          </section>
          : active === "Sales pipeline" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Property sales pipeline</h3><p>Follow each sale inquiry from first interest through authorized completion.</p></div><span className="demo-flag">SAMPLE DATA</span></div>
            <div className="sales-stages">{[{name:"Interest received",count:"08",tone:"green"},{name:"Eligibility review",count:"04",tone:"blue"},{name:"Due diligence",count:"02",tone:"gold"},{name:"Approval / agreement",count:"01",tone:"blue"},{name:"Completed",count:"03",tone:"green"}].map(x=><div className="sales-stage" key={x.name}><span className={"stage-indicator "+x.tone}/><small>{x.name}</small><b>{x.count}</b></div>)}</div>
            <div className="panel-heading subheading"><div><h3>Sale inquiry register</h3><p>Example sales records — no real buyer information.</p></div><span className="demo-flag">SAMPLE PIPELINE</span></div>
            <div className="table-wrap"><table><thead><tr><th>PROPERTY</th><th>INQUIRY ID</th><th>INTERESTED PARTY</th><th>INDICATIVE VALUE</th><th>CURRENT STAGE</th><th>RESPONSIBLE TEAM</th><th>UPDATED</th></tr></thead><tbody>{[{property:"Institutional Plot 02",id:"SAL-2026-004",buyer:"Prospective Buyer A",value:"By valuation",stage:"Due diligence",team:"Property + Legal",date:"18 Dec 2026"},{property:"Residential Block C",id:"SAL-2026-007",buyer:"Prospective Buyer B",value:"By valuation",stage:"Eligibility review",team:"Property Office",date:"20 Dec 2026"},{property:"Commercial Building 1",id:"SAL-2026-009",buyer:"Prospective Buyer C",value:"By valuation",stage:"Approval / agreement",team:"Property + Finance",date:"22 Dec 2026"}].map(x=><tr key={x.id}><td><b className="table-strong">{x.property}</b></td><td className="muted-cell">{x.id}</td><td>{x.buyer}</td><td>{x.value}</td><td><span className="status-pill blue">{x.stage}</span></td><td>{x.team}</td><td>{x.date}</td></tr>)}</tbody></table></div>
            <p className="tracking-note"><ShieldCheck size={14}/> No property is marked sold until legal and financial checks, authorized approval and transfer evidence are recorded.</p>
          </section>
          : active === "Payments" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Rent and payment control</h3><p>Separate upcoming charges, received funds and receipts requiring finance verification.</p></div><span className="demo-flag">SAMPLE DATA</span></div>
            <div className="tracking-kpis"><div><span>Due this cycle</span><b>ETB 865,000</b><small>Illustrative total</small></div><div><span>Verified received</span><b>ETB 740,500</b><small>Illustrative total</small></div><div><span>Awaiting verification</span><b>12</b><small>Receipt records</small></div><div><span>Overdue accounts</span><b>07</b><small>Follow-up required</small></div></div>
            <div className="panel-heading subheading"><div><h3>Payment register</h3><p>Payment evidence, allocation and verification history.</p></div><span className="demo-flag">SAMPLE PAYMENTS</span></div>
            <div className="table-wrap"><table><thead><tr><th>PAYMENT ID</th><th>ACCOUNT / TENANT</th><th>PROPERTY</th><th>AMOUNT</th><th>DUE DATE</th><th>PAYMENT STATE</th><th>VERIFICATION</th></tr></thead><tbody>{[{id:"PAY-2026-188",tenant:"Sample Tenant A",property:"Staff Residence A-04",amount:"18,500",due:"01 Dec 2026",state:"Paid",verify:"Verified"},{id:"PAY-2026-193",tenant:"Sample Tenant B",property:"Commercial Unit 04",amount:"24,000",due:"01 Dec 2026",state:"Overdue",verify:"Not received"},{id:"PAY-2026-201",tenant:"Sample Tenant C",property:"Guest House 12",amount:"12,000",due:"05 Dec 2026",state:"Under verification",verify:"Receipt submitted"},{id:"PAY-2026-207",tenant:"Sample Tenant D",property:"Office Suite 2F",amount:"32,000",due:"10 Dec 2026",state:"Partially paid",verify:"Part payment verified"}].map(x=><tr key={x.id}><td className="muted-cell">{x.id}</td><td><b className="table-strong">{x.tenant}</b></td><td>{x.property}</td><td className="money-cell">ETB {x.amount}</td><td>{x.due}</td><td><span className={"status-pill "+(x.state==="Paid"?"green":x.state==="Overdue"?"amber":"blue")}>{x.state}</span></td><td>{x.verify}</td></tr>)}</tbody></table></div>
            <p className="tracking-note"><ShieldCheck size={14}/> A receipt upload is not the same as a verified payment. Finance authorization and reconciliation are required before closing a balance.</p>
          </section>
          : ["Finance overview", "EV charging operations", "Car wash operations", "Employee management"].includes(active) ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>{active}</h3><p>{active === "Finance overview" ? "Consolidated income, collections and reconciliation across company services." : active === "EV charging operations" ? "Monitor charging-port availability, sessions, energy and service exceptions." : active === "Car wash operations" ? "Monitor the vehicle queue, wash jobs, service revenue and staff assignments." : "Manage staff records, roles, assignments and operational access."}</p></div><span className="demo-flag">DEMONSTRATION MODE</span></div>
            {active === "Finance overview" ? <>
              <div className="tracking-kpis"><div><span>Rental collections</span><b>ETB 740,500</b><small>Illustrative received amount</small></div><div><span>EV charging income</span><b>ETB 38,400</b><small>Illustrative service income</small></div><div><span>Car wash income</span><b>ETB 26,750</b><small>Illustrative service income</small></div><div><span>Pending reconciliation</span><b>ETB 12,000</b><small>Illustrative amount</small></div></div>
              <div className="panel-heading subheading"><div><h3>Income streams</h3><p>Example reporting structure — not actual company financial data.</p></div></div>
              <div className="table-wrap"><table><thead><tr><th>SERVICE</th><th>GROSS INCOME</th><th>PAYMENTS VERIFIED</th><th>PENDING</th><th>RECONCILIATION</th></tr></thead><tbody>{[{name:"Property rentals",gross:"ETB 865,000",paid:"ETB 740,500",pending:"ETB 124,500",state:"In review"},{name:"EV charging",gross:"ETB 45,600",paid:"ETB 38,400",pending:"ETB 7,200",state:"In review"},{name:"Car wash & detailing",gross:"ETB 31,500",paid:"ETB 26,750",pending:"ETB 4,750",state:"In review"}].map(x=><tr key={x.name}><td><b className="table-strong">{x.name}</b></td><td>{x.gross}</td><td className="money-cell">{x.paid}</td><td>{x.pending}</td><td><span className="status-pill amber">{x.state}</span></td></tr>)}</tbody></table></div>
            </> : active === "EV charging operations" ? <>
              <div className="tracking-kpis"><div><span>Installed ports</span><b>04</b><small>Sample site</small></div><div><span>Available</span><b>02</b><small>Sample status</small></div><div><span>Active sessions</span><b>02</b><small>Sample status</small></div><div><span>Energy delivered</span><b>186 kWh</b><small>Illustrative period</small></div></div>
              <div className="panel-heading subheading"><div><h3>Charging port monitor</h3><p>Live telemetry and payment records will replace these sample states after hardware integration.</p></div></div>
              <div className="table-wrap"><table><thead><tr><th>PORT</th><th>CONNECTOR</th><th>POWER</th><th>STATUS</th><th>SESSION TIME</th><th>ENERGY</th><th>PAYMENT</th></tr></thead><tbody>{[{id:"P01",type:"DC fast",power:"60 kW",state:"Available",time:"—",energy:"—",pay:"—"},{id:"P02",type:"AC",power:"22 kW",state:"Occupied",time:"00:42 left",energy:"18.4 kWh",pay:"Pending"},{id:"P03",type:"DC fast",power:"120 kW",state:"Available",time:"—",energy:"—",pay:"—"},{id:"P04",type:"AC",power:"22 kW",state:"Occupied",time:"01:15 left",energy:"9.2 kWh",pay:"Pending"}].map(x=><tr key={x.id}><td><b className="table-strong">{x.id}</b></td><td>{x.type}</td><td>{x.power}</td><td><span className={"status-pill "+(x.state==="Available"?"green":"blue")}>{x.state}</span></td><td>{x.time}</td><td>{x.energy}</td><td>{x.pay}</td></tr>)}</tbody></table></div>
            </> : active === "Car wash operations" ? <>
              <div className="tracking-kpis"><div><span>Vehicles in queue</span><b>03</b><small>Sample queue</small></div><div><span>In service</span><b>02</b><small>Sample jobs</small></div><div><span>Completed today</span><b>14</b><small>Illustrative count</small></div><div><span>Service income</span><b>ETB 26,750</b><small>Illustrative total</small></div></div>
              <div className="panel-heading subheading"><div><h3>Vehicle job board</h3><p>Queue, employee assignment and payment state.</p></div></div>
              <div className="table-wrap"><table><thead><tr><th>JOB ID</th><th>VEHICLE</th><th>SERVICE</th><th>ASSIGNED TEAM</th><th>STATUS</th><th>EST. FINISH</th><th>PAYMENT</th></tr></thead><tbody>{[{id:"W-104",car:"Sedan · Sample",service:"Full wash",team:"Wash Team A",state:"In service",finish:"10:35",pay:"Unpaid"},{id:"W-105",car:"SUV · Sample",service:"Interior refresh",team:"Wash Team B",state:"Queued",finish:"11:10",pay:"Pending"},{id:"W-106",car:"Pickup · Sample",service:"Premium detailing",team:"Detail Team",state:"In service",finish:"12:00",pay:"Unpaid"}].map(x=><tr key={x.id}><td className="muted-cell">{x.id}</td><td>{x.car}</td><td>{x.service}</td><td>{x.team}</td><td><span className="status-pill blue">{x.state}</span></td><td>{x.finish}</td><td>{x.pay}</td></tr>)}</tbody></table></div>
            </> : <>
              <div className="tracking-kpis"><div><span>Active employees</span><b>24</b><small>Illustrative headcount</small></div><div><span>On duty today</span><b>18</b><small>Illustrative roster</small></div><div><span>Assigned service teams</span><b>06</b><small>Across operations</small></div><div><span>Access reviews</span><b>03</b><small>Illustrative pending tasks</small></div></div>
              <div className="panel-heading subheading"><div><h3>Employee directory</h3><p>Role assignments and work areas — sample identities only.</p></div></div>
              <div className="table-wrap"><table><thead><tr><th>EMPLOYEE</th><th>TEAM</th><th>ROLE</th><th>LOCATION</th><th>SHIFT</th><th>ACCESS STATE</th></tr></thead><tbody>{[{name:"Sample Employee A",team:"Property",role:"Property Officer",loc:"Central Branch",shift:"Day",state:"Active"},{name:"Sample Employee B",team:"Finance",role:"Finance Officer",loc:"Central Branch",shift:"Day",state:"Active"},{name:"Sample Employee C",team:"EV Charging",role:"Charging Operator",loc:"Service Site 01",shift:"Day",state:"Active"},{name:"Sample Employee D",team:"Car Wash",role:"Wash Supervisor",loc:"Service Site 01",shift:"Day",state:"Review"}].map(x=><tr key={x.name}><td><b className="table-strong">{x.name}</b></td><td>{x.team}</td><td>{x.role}</td><td>{x.loc}</td><td>{x.shift}</td><td><span className={"status-pill "+(x.state==="Active"?"green":"amber")}>{x.state}</span></td></tr>)}</tbody></table></div>
            </>}
            <p className="tracking-note"><ShieldCheck size={14}/> These are interface examples only. Real staff identities, permissions, transactions and operational statuses must come from HARAMBEE PROPERTIES’ authenticated systems.</p>
          </section>
          : active === "Maintenance" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Maintenance work order board</h3><p>Follow reported issues from intake through assignment, repair and customer confirmation.</p></div><span className="demo-flag">INTERACTIVE DEMO QUEUE</span></div>
            <div className="tracking-kpis"><div><span>Open work orders</span><b>08</b><small>Sample campus total</small></div><div><span>High priority</span><b>02</b><small>Needs supervisor review</small></div><div><span>Assigned today</span><b>05</b><small>Illustrative count</small></div><div><span>Awaiting close-out</span><b>03</b><small>Quality check required</small></div></div>
            <div className="panel-heading subheading"><div><h3>Current work orders</h3><p>Use the action to move a sample task through its next operational state.</p></div></div>
            <div className="live-record-grid">
              {[{id:"WO-271",title:"Repair leaking kitchen tap",site:"Staff Residence A-04 · Bishoftu",priority:"High",team:"Plumbing team",next:"Assigned"},{id:"WO-274",title:"Inspect corridor lighting",site:"Commercial Block B · Campus 02",priority:"Normal",team:"Electrical team",next:"In progress"},{id:"WO-279",title:"Service split AC unit",site:"Office Suite 2F · Adama",priority:"Normal",team:"HVAC team",next:"Completed"}].map(task=>{const state=demoTaskState[task.id]||"Reported";const next=state==="Reported"?"Assign to team":state==="Assigned"?"Start work":state==="In progress"?"Complete job":"Completed";return <article className="live-record-card" key={task.id}><div className="live-record-heading"><b>{task.id} · {task.title}</b><span>{state}</span></div><dl><div><dt>Location</dt><dd>{task.site}</dd></div><div><dt>Priority / assigned team</dt><dd>{task.priority} · {task.team}</dd></div></dl><button className="outline-btn" disabled={state==="Completed"} onClick={()=>{const value=state==="Reported"?"Assigned":state==="Assigned"?"In progress":"Completed";setDemoTaskState(old=>({...old,[task.id]:value}));setNotice(task.id+" moved to "+value+". This change is local to the demo preview.");}}>{next}</button></article>})}
            </div><p className="tracking-note"><ShieldCheck size={14}/> Demo actions update this preview only. Production work orders require authenticated staff, campus permissions, audit records and approved vendor/service workflows.</p>
          </section>
          : active === "Tenants & agreements" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Tenant and agreement register</h3><p>See who occupies each property, the current agreement and the next customer action.</p></div><span className="demo-flag">SAMPLE TENANT RECORDS</span></div>
            <div className="tracking-kpis"><div><span>Active tenants</span><b>58</b><small>Illustrative portfolio</small></div><div><span>Agreements to review</span><b>06</b><small>Next 30 days</small></div><div><span>Pending documents</span><b>04</b><small>Sample queue</small></div><div><span>Customer requests</span><b>09</b><small>Illustrative open items</small></div></div>
            <div className="table-wrap"><table><thead><tr><th>TENANT</th><th>PROPERTY</th><th>AGREEMENT</th><th>MONTHLY RENT</th><th>LEASE END</th><th>STATUS</th><th>NEXT ACTION</th></tr></thead><tbody>{[{name:"Sample Tenant A",property:"Staff Residence A-04",agreement:"AGR-2026-014",rent:"18,500",end:"30 Jun 2027",status:"Active",action:"Payment review"},{name:"Sample Tenant B",property:"Commercial Unit 04",agreement:"AGR-2026-018",rent:"24,000",end:"31 Mar 2027",status:"Renewal review",action:"Prepare renewal"},{name:"Sample Tenant C",property:"Guest House 12",agreement:"AGR-2026-021",rent:"12,000",end:"15 Feb 2027",status:"Active",action:"Confirm documents"}].map(x=><tr key={x.agreement}><td><b className="table-strong">{x.name}</b></td><td>{x.property}</td><td>{x.agreement}</td><td className="money-cell">ETB {x.rent}</td><td>{x.end}</td><td><span className="status-pill blue">{x.status}</span></td><td><button className="row-more" title={x.action} onClick={()=>{setNotice(x.action+" opened for "+x.agreement+". Demo record only.");setActive(x.action==="Payment review"?"Payments":"Documents");}}><ArrowUpRight size={15}/></button></td></tr>)}</tbody></table></div>
            <p className="tracking-note"><ShieldCheck size={14}/> Sample tenant identities and agreements only. Real agreements, signatures and notices must be verified and stored in the approved university record system.</p>
          </section>
          : active === "Marketplace" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Public listing approval desk</h3><p>Review property information before it becomes visible in the public directory.</p></div><span className="demo-flag">EDITORIAL REVIEW DEMO</span></div>
            <div className="tracking-kpis"><div><span>Published examples</span><b>15</b><small>Sample property records</small></div><div><span>Awaiting review</span><b>04</b><small>Illustrative queue</small></div><div><span>Missing photos</span><b>02</b><small>Needs asset upload</small></div><div><span>Price checks</span><b>03</b><small>Finance approval</small></div></div>
            <div className="live-record-grid">{[{id:"HP-RES-021",name:"Garden-view city apartment",status:"Ready for review",detail:"Photos, room facts and draft rent entered"},{id:"HP-COM-014",name:"Modern commercial suite",status:"Needs price approval",detail:"Finance confirmation required"},{id:"HP-RES-026",name:"Modern urban residence",status:"Needs photo review",detail:"Confirm image rights and property match"}].map(x=><article className="live-record-card" key={x.id}><div className="live-record-heading"><b>{x.name}</b><span>{x.status}</span></div><dl><div><dt>Asset reference</dt><dd>{x.id}</dd></div><div><dt>Review note</dt><dd>{x.detail}</dd></div></dl><button className="outline-btn" onClick={()=>setNotice("Review checklist opened for "+x.id+". Confirm ownership, consent, photos, price and availability before publishing.")}>Open review checklist</button></article>)}</div>
            <Link className="public-btn-secondary" href="/properties">View public property directory <ArrowRight size={15}/></Link>
          </section>
          : active === "Reports" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Portfolio performance reports</h3><p>Bring property, lease, finance and service indicators into one management view.</p></div><span className="demo-flag">ILLUSTRATIVE REPORTING</span></div>
            <div className="tracking-kpis"><div><span>Portfolio occupancy</span><b>91.8%</b><small>Sample period</small></div><div><span>Rent collection</span><b>92.4%</b><small>Sample period</small></div><div><span>Open maintenance</span><b>08</b><small>Sample work orders</small></div><div><span>Service satisfaction</span><b>4.6 / 5</b><small>Sample feedback</small></div></div>
            <div className="live-record-grid"><article className="live-record-card"><div className="live-record-heading"><b>Monthly property report</b><span>Ready · demo</span></div><p>Occupancy, available assets, rental income, overdue balances and agreement renewals.</p><button className="outline-btn" onClick={()=>setNotice("Monthly property report preview selected. Connect approved reporting data to generate an official report.")}>Preview report</button></article><article className="live-record-card"><div className="live-record-heading"><b>Service performance report</b><span>Ready · demo</span></div><p>Charging utilisation, wash jobs, service uptime, customer feedback and operating exceptions.</p><button className="outline-btn" onClick={()=>setNotice("Service report preview selected. Live station and booking integrations are not connected.")}>Preview report</button></article></div>
          </section>
          : active === "Documents" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>University property document register</h3><p>Track controlled documents, their owner, review date and access status.</p></div><span className="demo-flag">DOCUMENT METADATA DEMO</span></div>
            <div className="table-wrap"><table><thead><tr><th>DOCUMENT ID</th><th>RECORD</th><th>DOCUMENT TYPE</th><th>OWNER</th><th>REVIEW DATE</th><th>ACCESS</th><th/></tr></thead><tbody>{[{id:"DOC-0182",record:"AGR-2026-014",type:"Signed lease agreement",owner:"Property Office",date:"30 Jun 2027",access:"Restricted"},{id:"DOC-0204",record:"HP-RES-021",type:"Property inspection report",owner:"Facilities",date:"15 Jan 2027",access:"Staff only"},{id:"DOC-0211",record:"PAY-2026-188",type:"Payment receipt evidence",owner:"Finance Office",date:"05 Jan 2027",access:"Restricted"}].map(x=><tr key={x.id}><td>{x.id}</td><td>{x.record}</td><td>{x.type}</td><td>{x.owner}</td><td>{x.date}</td><td><span className="status-pill amber">{x.access}</span></td><td><button className="row-more" aria-label={"Request access to "+x.id} onClick={()=>setNotice("Access request recorded in this preview for "+x.id+". No private file was opened or downloaded.")}><Eye size={15}/></button></td></tr>)}</tbody></table></div>
            <p className="tracking-note"><ShieldCheck size={14}/> This is a document index preview, not a live file store. Private documents require verified identity, role permissions, secure storage and access logging.</p>
          </section>
          : active === "Settings" ? <section className="panel tracking-panel">
            <div className="panel-heading"><div><h3>Workspace preferences</h3><p>Review the operating context and controls associated with this account.</p></div><span className="demo-flag">PREVIEW SETTINGS</span></div>
            <div className="live-record-grid"><article className="live-record-card"><div className="live-record-heading"><b>Account profile</b><span>Demo identity</span></div><p>{accountName||"Preview employee"} · {accountRole.replaceAll("_"," ")||"preview access"}</p><button className="outline-btn" onClick={()=>setNotice("Profile editing is disabled in the safe demonstration environment.")}>View profile details</button></article><article className="live-record-card"><div className="live-record-heading"><b>Campus scope</b><span>Preview only</span></div><p>Central Branch, Bishoftu, Adama and Campus 02/03 sample contexts.</p><button className="outline-btn" onClick={()=>setNotice("Campus permissions are assigned by the university administrator in production.")}>Review campus access</button></article><article className="live-record-card"><div className="live-record-heading"><b>Language & notifications</b><span>English preview</span></div><p>Amharic and Afaan Oromo language packs can be enabled after translation review.</p><button className="outline-btn" onClick={()=>setNotice("Language preferences are preview-only. The current interface is in English.")}>Language preferences</button></article></div>
          </section>
          : <section className="panel placeholder-panel"><div className="placeholder-icon"><ClipboardList size={26}/></div><h2>{active}</h2><p>Choose an operational module from the navigation to view its records and next actions.</p><div className="roadmap-tags"><span>Role-aware workspace</span><span>Campus context</span><span>Auditable workflows</span></div><button className="primary-btn" onClick={() => setActive("Overview")}>Return to overview</button></section>}
          <footer className="footer"><span>© 2026 HARAMBEE PROPERTIES</span><span><i className="footer-dot"/> System workspace <span className="footer-divider">·</span> Version 0.1.0</span></footer>
        </div>
      </main>
      {notificationsOpen && <div className="notification-popover" role="status"><div><strong>Workspace notifications</strong><button aria-label="Close notifications" onClick={() => setNotificationsOpen(false)}><X size={15}/></button></div>{accessState === "preview" ? <p>Live notifications appear after the university connects the account service.</p> : notifications.length ? notifications.map(item => <button className={"notification-item "+(item.read_at?"read":"unread")} key={item.id} onClick={() => {void markNotificationRead(item.id);if(item.destination)setActive(item.destination);}}><b>{item.title}</b><span>{item.body}</span><small>{item.read_at?"Read":"Mark as read"}</small></button>) : <p>No notifications yet. New account updates will appear here.</p>}<small>Notifications are private to your signed-in account.</small></div>}
      {notice && <div className="workspace-toast" role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss message"><X size={15}/></button></div>}
      {mobileNav && <div className="mobile-overlay" onClick={() => setMobileNav(false)}/>}
      {detailProperty && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setDetailProperty(null);}}>
        <section className="modal property-detail-modal" role="dialog" aria-modal="true" aria-label="Property record details">
          <div className="modal-head"><div><span className="eyebrow">PROPERTY RECORD · {detailProperty.id}</span><h2>{detailProperty.name}</h2><p>{detailProperty.branch} · {detailProperty.location} · {detailProperty.type}</p></div><button type="button" className="icon-button" onClick={()=>setDetailProperty(null)}><X size={19}/></button></div>
          <div className="property-detail-status"><span className={"status-pill "+statusClass(detailProperty.status)}>{detailProperty.status}</span><span className="status-pill blue">{detailProperty.listing==="Rent"?"Rental property":"Sale listing"}</span><span className="detail-id">Record {detailProperty.id}</span></div>
          <div className="property-detail-grid">
            <article><small>OCCUPANCY</small><b>{detailProperty.status==="Rented"?"Occupied":detailProperty.status==="Available"?"Vacant / available":detailProperty.status}</b><span>{detailProperty.status==="Rented"?"Current tenant: "+detailProperty.tenant:"No active tenant is assigned in this record."}</span></article>
            <article><small>MONTHLY RENT</small><b>{detailProperty.listing==="Rent"?money(detailProperty.rent):"Not applicable"}</b><span>Approved listing amount shown in the register</span></article>
            <article><small>PAYMENT POSITION</small><b>{detailProperty.paymentStatus||"Not available"}</b><span>{detailProperty.paidAmount!==undefined?money(detailProperty.paidAmount)+" received":"No verified payment total is available."}</span></article>
            <article><small>AGREEMENT</small><b>{detailProperty.agreement||"Not available"}</b><span>{detailProperty.leaseStart&&detailProperty.leaseEnd?detailProperty.leaseStart+" — "+detailProperty.leaseEnd:"No active lease dates recorded."}</span></article>
          </div>
          <div className="property-detail-section"><h3>Tenant & occupancy</h3><dl>
            <div><dt>Tenant / account holder</dt><dd>{detailProperty.tenant}</dd></div>
            <div><dt>Lease start</dt><dd>{detailProperty.leaseStart||"—"}</dd></div>
            <div><dt>Lease end / renewal</dt><dd>{detailProperty.leaseEnd||"—"}</dd></div>
            <div><dt>Contract duration</dt><dd>{detailProperty.leaseMonths?detailProperty.leaseMonths+" months":"—"}</dd></div>
            <div><dt>Security deposit</dt><dd>{detailProperty.deposit!==undefined?money(detailProperty.deposit):"—"}</dd></div>
          </dl></div>
          <div className="property-detail-section"><h3>Payment & collection history</h3><dl>
            <div><dt>Monthly charge</dt><dd>{detailProperty.listing==="Rent"?money(detailProperty.rent):"—"}</dd></div>
            <div><dt>Paid months</dt><dd>{detailProperty.paidMonths!==undefined?detailProperty.paidMonths+" of "+(detailProperty.leaseMonths||"—"):"Not connected"}</dd></div>
            <div><dt>Amount received</dt><dd>{detailProperty.paidAmount!==undefined?money(detailProperty.paidAmount):"Not connected"}</dd></div>
            <div><dt>Total scheduled</dt><dd>{detailProperty.totalAmount!==undefined?money(detailProperty.totalAmount):"Not connected"}</dd></div>
            <div><dt>Outstanding balance</dt><dd>{detailProperty.totalAmount!==undefined&&detailProperty.paidAmount!==undefined?money(Math.max(0,detailProperty.totalAmount-detailProperty.paidAmount)):"Not connected"}</dd></div>
            <div><dt>Last payment</dt><dd>{detailProperty.lastPayment||"—"}</dd></div>
            <div><dt>Next payment due</dt><dd>{detailProperty.nextDue||"—"}</dd></div>
            <div><dt>Collection state</dt><dd>{detailProperty.paymentStatus||"Not available"}</dd></div>
          </dl></div>
          <p className="property-detail-disclaimer"><ShieldCheck size={15}/> Preview values are illustrative. In the live workspace, tenant identity, signed lease dates, verified receipts and balances must come from approved university records.</p>
          <div className="modal-foot"><button type="button" className="outline-btn" onClick={()=>setDetailProperty(null)}>Close</button><button type="button" className="primary-btn" onClick={()=>{const p=detailProperty;setDetailProperty(null);setEditingId(p.id);setPhotoNames(p.photos);setForm({name:p.name,branch:p.branch,type:p.type,location:p.location,rent:String(p.rent),listing:p.listing,salePrice:String(p.salePrice)});setModal(true);}}>Edit property record</button></div>
        </section></div>}
      {modal && <div className="modal-backdrop" onMouseDown={e => {if(e.target === e.currentTarget) setModal(false);}}><form className="modal" onSubmit={addProperty}><div className="modal-head"><div><span className="eyebrow">PROPERTY REGISTRY</span><h2>{editingId?"Edit property":"Add a property"}</h2><p>{editingId?"Update listing details, pricing and property images.":"Create a rental or sale listing for the HARAMBEE PROPERTIES register."}</p></div><button type="button" className="icon-button" onClick={() => setModal(false)}><X size={19}/></button></div><label>Property name<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder="e.g. Staff Residence — Block D"/></label><div className="form-row"><label>Branch<select value={form.branch} onChange={e => setForm({...form,branch:e.target.value})}><option>Central Branch</option><option>Adama Branch</option><option>Bishoftu Branch</option></select></label><label>Property type<select value={form.type} onChange={e => setForm({...form,type:e.target.value})}><option>Residential</option><option>Commercial</option><option>Office</option><option>Land</option><option>Accommodation</option></select></label></div><div className="form-row"><label>Location<input value={form.location} onChange={e => setForm({...form,location:e.target.value})}/></label><label>Listing purpose<select value={form.listing} onChange={e=>setForm({...form,listing:e.target.value as "Rent"|"Sale"})}><option value="Rent">For rent</option><option value="Sale">For sale</option></select></label></div>
          {form.listing==="Rent"?<label>Monthly rent (ETB)<input required type="number" min="0" value={form.rent} onChange={e => setForm({...form,rent:e.target.value})}/></label>:<label>Sale price (ETB)<input required type="number" min="0" value={form.salePrice} onChange={e => setForm({...form,salePrice:e.target.value})}/></label>}
          <label>Property photographs<input type="file" accept="image/*" multiple onChange={e=>setPhotoNames(Array.from(e.target.files??[]).map(file=>file.name))}/><small className="photo-upload-note">{photoNames.length?photoNames.length+" selected: "+photoNames.join(", "):"Choose multiple property images. Files are not uploaded to a server in this preview."}</small></label><div className="modal-foot"><button type="button" className="outline-btn" onClick={() => setModal(false)}>Cancel</button><button className="primary-btn" type="submit"><Plus size={16}/> {editingId?"Save changes":"Save property"}</button></div></form></div>}
    </div>
  );
}