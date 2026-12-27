"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, CalendarDays, FileText, LogOut, Receipt, ShieldCheck, CarFront, PlugZap, MessageCircle } from "lucide-react";
import { PageShell } from "../../components/page-shell";
import { getSupabaseClient, isStaffRole } from "../../lib/supabase/client";

type Lease = { id:string; agreement_code:string; status:string; start_date:string; end_date:string; rent_amount:number; currency:string };
type Obligation = { id:string; charge_type:string; description:string|null; amount_due:number; amount_received:number; currency:string; due_date:string; status:string };

export default function CustomerPortal(){
 const router=useRouter();
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 const [name,setName]=useState("Customer");
 const [leases,setLeases]=useState<Lease[]>([]);
 const [payments,setPayments]=useState<Obligation[]>([]);
 const [email,setEmail]=useState("");
 const [isDemo,setIsDemo]=useState(false);

 useEffect(()=>{
  let active=true;
  const load=async()=>{
   if(new URLSearchParams(window.location.search).get("demo")==="client"){
    setIsDemo(true);setName("Demo Customer");setEmail("Sample account · no sign-in required");
    setLeases([{id:"demo-lease-1",agreement_code:"DEMO-LEASE-024",status:"active",start_date:"2026-09-01",end_date:"2027-08-31",rent_amount:18500,currency:"ETB"}]);
    setPayments([{id:"demo-payment-1",charge_type:"monthly_rent",description:"September 2026 rental payment",amount_due:18500,amount_received:18500,currency:"ETB",due_date:"2026-09-05",status:"paid"},{id:"demo-payment-2",charge_type:"monthly_rent",description:"October 2026 rental payment",amount_due:18500,amount_received:7500,currency:"ETB",due_date:"2026-10-05",status:"partially_paid"},{id:"demo-payment-3",charge_type:"monthly_rent",description:"November 2026 rental payment",amount_due:18500,amount_received:0,currency:"ETB",due_date:"2026-11-05",status:"overdue"}]);
    setLoading(false);return;
   }
   const supabase=getSupabaseClient();
   if(!supabase){if(active){setError("Customer accounts are not configured yet. The university administrator must connect Supabase before personal records can be displayed.");setLoading(false);}return;}
   const {data:{user}}=await supabase.auth.getUser();
   if(!user){router.replace("/login");return;}
   const {data:profile,error:profileError}=await supabase.from("profiles").select("display_name,role,is_active").eq("id",user.id).single();
   if(profileError||!profile||!profile.is_active){await supabase.auth.signOut();router.replace("/login");return;}
   if(isStaffRole(profile.role)){router.replace("/workspace");return;}
   if(!active)return;
   setName(profile.display_name||"Customer");setEmail(user.email||"");
   const [leaseResult,paymentResult]=await Promise.all([
    supabase.from("leases").select("id,agreement_code,status,start_date,end_date,rent_amount,currency").eq("tenant_id",user.id).order("created_at",{ascending:false}),
    supabase.from("payment_obligations").select("id,charge_type,description,amount_due,amount_received,currency,due_date,status").eq("payer_id",user.id).order("due_date",{ascending:true})
   ]);
   if(!active)return;
   if(leaseResult.error||paymentResult.error){setError("We could not load your account records. Please contact the property office if this continues.");}
   setLeases((leaseResult.data||[]) as Lease[]);setPayments((paymentResult.data||[]) as Obligation[]);setLoading(false);
  };
  void load();
  return()=>{active=false;};
 },[router]);

 const signOut=async()=>{await getSupabaseClient()?.auth.signOut();router.replace("/login");};
 const money=(amount:number,currency:string)=>new Intl.NumberFormat("en-ET",{style:"currency",currency:currency||"ETB",maximumFractionDigits:2}).format(Number(amount||0));
 return <PageShell>
  <section className="customer-content section-wrap customer-live-account">
   <div className="customer-welcome"><div><span className="section-kicker">HARAMBEE PROPERTY / CUSTOMER PORTAL</span><h1>Your account.<br/><em>Your records.</em></h1><p>{email ? "Signed in as " + email : "Your personal property and service information."}</p></div><div className="customer-status">{isDemo?<span className="demo-flag">CLIENT DEMO · SAMPLE DATA</span>:<span className="demo-flag">SECURE ACCOUNT</span>}<b>Welcome, {name}</b>{isDemo?<Link className="account-action" href="/properties">Browse properties <ArrowRight size={13}/></Link>:<button type="button" className="account-action" onClick={signOut}><LogOut size={14}/> Sign out</button>}</div></div>
   <nav className="customer-quick-nav" aria-label="Customer quick links">
    <Link href="/properties"><Building2/><span><b>Browse properties</b><small>Find a place to rent or buy</small></span><ArrowRight/></Link>
    <Link href="/services/ev-charging"><PlugZap/><span><b>EV charging</b><small>Find a charging location</small></span><ArrowRight/></Link>
    <Link href="/services/car-wash"><CarFront/><span><b>Car wash</b><small>Explore vehicle-care services</small></span><ArrowRight/></Link>
    <Link href="/contact"><MessageCircle/><span><b>Contact support</b><small>Ask a question or request help</small></span><ArrowRight/></Link>
   </nav>
   {loading&&<div className="customer-account-card"><p>Loading your account securely…</p></div>}
   {error&&<div className="customer-account-card" role="alert"><h3>Account connection</h3><p>{error}</p><Link className="account-action" href="/contact">Contact support <ArrowRight size={13}/></Link></div>}
   {!loading&&!error&&<>
    <div className="customer-activity">
     <div className="customer-activity-head"><div><span className="section-kicker">01 / RENTAL AGREEMENTS</span><h2>Your agreements</h2></div></div>
     {leases.length?leases.map(lease=><article className="customer-live-row" key={lease.id}><FileText/><div><b>{lease.agreement_code}</b><span>{lease.start_date} — {lease.end_date}</span></div><strong>{money(lease.rent_amount,lease.currency)} / period</strong><span className="demo-flag">{lease.status.replaceAll("_"," ")}</span></article>):<div className="customer-empty"><Building2/><b>No rental agreements linked</b><p>When the university links an approved agreement to your account, it will appear here.</p><Link href="/properties">Browse property information <ArrowRight size={13}/></Link></div>}
    </div>
    <div className="customer-activity">
     <div className="customer-activity-head"><div><span className="section-kicker">02 / PAYMENT SCHEDULE</span><h2>Your payment obligations</h2></div></div>
     {payments.length?payments.map(payment=><article className="customer-live-row" key={payment.id}><Receipt/><div><b>{payment.description||payment.charge_type.replaceAll("_"," ")}</b><span>Due {payment.due_date} · {payment.status.replaceAll("_"," ")}</span></div><strong>{money(payment.amount_due-payment.amount_received,payment.currency)} outstanding</strong><span className="demo-flag">{payment.status.replaceAll("_"," ")}</span></article>):<div className="customer-empty"><CalendarDays/><b>No payment schedule available</b><p>Verified payment obligations linked to your account will be shown here.</p></div>}
    </div>
    <section className="customer-services-hub">
      <div className="customer-activity-head"><div><span className="section-kicker">03 / UNIVERSITY SERVICES</span><h2>More services in one account</h2></div></div>
      <div className="customer-service-cards">
        <article><span className="customer-service-icon">⚡</span><h3>EV charging</h3><p>Review charging guidance, compare estimated charging costs and times, and check external public-station references before travelling.</p><Link href="/services/ev-charging">Explore charging <ArrowRight size={14}/></Link></article>
        <article><span className="customer-service-icon">✦</span><h3>Car wash & detailing</h3><p>Compare packages, estimate service costs, check water-use assumptions and request service information.</p><Link href="/services/car-wash">Explore vehicle care <ArrowRight size={14}/></Link></article>
        <article><span className="customer-service-icon">⌂</span><h3>Property maintenance</h3><p>Use the contact channel to report a repair, share a property concern or ask about your lease and handover records.</p><Link href="/services/property-management">Property support <ArrowRight size={14}/></Link></article>
      </div>
    </section>
    {isDemo&&<section className="customer-demo-overview">
      <div className="customer-demo-heading"><div><span className="section-kicker">YOUR RENTAL OVERVIEW</span><h2>Everything about<br/><em>your current stay.</em></h2></div><p>A single view of your property, agreement, payment progress and support requests.</p></div>
      <div className="customer-demo-stats">
        <article><span>MONTHLY RENT</span><b>ETB 18,500</b><small>Due on the 5th of each month</small></article>
        <article><span>TOTAL PAID</span><b>ETB 26,000</b><small>Across the sample account period</small></article>
        <article><span>OUTSTANDING</span><b>ETB 29,000</b><small>Illustrative balance from sample records</small></article>
        <article><span>LEASE STATUS</span><b>Active</b><small>Ends 31 August 2027</small></article>
      </div>
      <article className="customer-demo-property">
        <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85" alt="Illustrative modern apartment interior" loading="lazy"/>
        <div><span className="section-kicker">YOUR CURRENT PROPERTY · DEMO</span><h3>Garden-view city apartment</h3><p><Building2 size={14}/> Residential · Bishoftu · University district</p><div className="customer-property-tags"><span>2 bedrooms</span><span>2 bathrooms</span><span>112 m²</span><span>Balcony</span></div><small>Property reference HP-RES-021 · Illustrative photo, not a verified university property.</small><Link href="/properties">Explore other spaces <ArrowRight size={14}/></Link></div>
      </article>
      <div className="customer-demo-detail-grid">
        <article><span className="section-kicker">AGREEMENT DETAILS</span><h3>DEMO-LEASE-024</h3><dl><div><dt>Lease period</dt><dd>01 Sep 2026 – 31 Aug 2027</dd></div><div><dt>Payment frequency</dt><dd>Monthly</dd></div><div><dt>Monthly amount</dt><dd>ETB 18,500</dd></div><div><dt>Deposit</dt><dd>ETB 18,500 · sample</dd></div><div><dt>Renewal review</dt><dd>01 Jul 2027</dd></div></dl></article>
        <article><span className="section-kicker">NEXT IMPORTANT DATES</span><h3>Your rental timeline</h3><div className="customer-timeline"><div><i/><span><b>Next rent review</b><small>05 January 2027 · sample schedule</small></span></div><div><i/><span><b>Agreement review window</b><small>01 July 2027 · 60 days before expiry</small></span></div><div><i/><span><b>Lease end date</b><small>31 August 2027 · renewal subject to approval</small></span></div></div></article>
        <article><span className="section-kicker">PROPERTY CARE</span><h3>Maintenance & support</h3><p>Use this area to report a repair, ask about building access or follow up on a property issue.</p><div className="customer-demo-request"><b>No open maintenance requests</b><small>When you submit a request, its status, assigned team and updates will appear here.</small></div><Link href="/contact?type=property">Contact property support <ArrowRight size={14}/></Link></article>
        <article><span className="section-kicker">DOCUMENT CENTRE</span><h3>Your rental documents</h3><div className="customer-document-row"><FileText/><span><b>Rental agreement</b><small>DEMO-LEASE-024 · sample record</small></span><span className="demo-flag">Example</span></div><div className="customer-document-row"><Receipt/><span><b>Payment history</b><small>September – November 2026</small></span><span className="demo-flag">Example</span></div><p className="customer-document-note">Document downloads will be enabled when approved files are securely connected to your account.</p></article>
      </div>
    </section>}
    <p className="customer-disclaimer"><ShieldCheck size={15}/> {isDemo?"Demonstration only: these records are fictional examples and no real payment or account action is performed.":"Your account displays only records linked to your signed-in profile. If something looks incorrect, contact the university property or finance office."}</p>
   </>}
  </section>
 </PageShell>;
}
