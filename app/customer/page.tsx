"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, CalendarDays, FileText, LogOut, Receipt, ShieldCheck } from "lucide-react";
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
    setPayments([{id:"demo-payment-1",charge_type:"monthly_rent",description:"September rental payment",amount_due:18500,amount_received:18500,currency:"ETB",due_date:"2026-09-05",status:"paid"},{id:"demo-payment-2",charge_type:"monthly_rent",description:"October rental payment",amount_due:18500,amount_received:7500,currency:"ETB",due_date:"2026-10-05",status:"partially_paid"}]);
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
    <p className="customer-disclaimer"><ShieldCheck size={15}/> {isDemo?"Demonstration only: these records are fictional examples and no real payment or account action is performed.":"Your account displays only records linked to your signed-in profile. If something looks incorrect, contact the university property or finance office."}</p>
   </>}
  </section>
 </PageShell>;
}
