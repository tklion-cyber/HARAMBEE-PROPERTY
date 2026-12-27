"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, CircleDollarSign, CreditCard, Receipt, ShieldCheck, Smartphone } from "lucide-react";
import { PageShell } from "../../../components/page-shell";

export default function ChargingPaymentPage(){
 const [energy,setEnergy]=useState("12.4");
 const [tariff,setTariff]=useState("18");
 const [method,setMethod]=useState("Mobile banking");
 const [paid,setPaid]=useState(false);
 const amount=useMemo(()=>Math.max(0,Number(energy||0)*Math.max(0,Number(tariff||0))),[energy,tariff]);
 useEffect(()=>{const value=new URLSearchParams(window.location.search).get("energy");if(value&&Number.isFinite(Number(value))){setEnergy(String(Math.max(0,Number(value))));}},[]);
 return <PageShell><main className="ev-subpage section-wrap">
  <Link className="ev-back-link" href="/services/ev-charging"><ArrowLeft size={15}/> Back to EV charging</Link>
  <header className="ev-subpage-hero"><span className="section-kicker">EV MOBILITY / SESSION BILLING</span><h1>Clear energy use.<br/><em>Transparent payment.</em></h1><p>Review a charging session's energy, tariff basis and amount due. This preview demonstrates the billing journey; no payment is collected.</p></header>
  <div className="ev-payment-grid">
   <section className="ev-info-panel"><div className="ev-panel-top"><span>SESSION BILLING SUMMARY</span><Receipt/></div><label className="ev-payment-field">Energy delivered (kWh)<input type="number" min="0" step="0.1" value={energy} onChange={e=>{setEnergy(e.target.value);setPaid(false)}}/></label><label className="ev-payment-field">Illustrative tariff (ETB / kWh)<input type="number" min="0" step="0.5" value={tariff} onChange={e=>{setTariff(e.target.value);setPaid(false)}}/></label><div className="ev-invoice-line"><span>Energy charge</span><b>ETB {amount.toLocaleString("en-ET",{minimumFractionDigits:2,maximumFractionDigits:2})}</b></div><div className="ev-invoice-line"><span>Service fee</span><b>ETB 0.00</b></div><div className="ev-invoice-total"><span>Sample amount due</span><b>ETB {amount.toLocaleString("en-ET",{minimumFractionDigits:2,maximumFractionDigits:2})}</b></div><p className="ev-data-note">18 ETB/kWh is an illustrative input only, not a published Harambe University tariff. The official tariff, taxes, service charges and metered kWh must be configured by the operator.</p></section>
   <section className="ev-info-panel"><div className="ev-panel-top"><span>PAYMENT METHOD</span><CircleDollarSign/></div><div className="ev-payment-methods"><button type="button" className={method==="Mobile banking"?"selected":""} onClick={()=>{setMethod("Mobile banking");setPaid(false)}}><Smartphone/><span><b>Mobile banking</b><small>Bank or wallet integration required</small></span></button><button type="button" className={method==="Card"?"selected":""} onClick={()=>{setMethod("Card");setPaid(false)}}><CreditCard/><span><b>Bank card</b><small>Secure payment gateway required</small></span></button><button type="button" className={method==="Pay at station"?"selected":""} onClick={()=>{setMethod("Pay at station");setPaid(false)}}><Receipt/><span><b>Pay at station</b><small>Operator receipt and cashier workflow</small></span></button></div><button type="button" className="public-btn-primary ev-pay-button" onClick={()=>setPaid(true)} disabled={amount<=0}>Simulate payment <ArrowRight size={15}/></button>{paid&&<div className="ev-payment-success" role="status"><CheckCircle2/><span><b>Demo payment recorded</b><small>Method: {method} · Amount: ETB {amount.toFixed(2)} · Reference: DEMO-EV-2026-001</small></span></div>}<p className="ev-data-note"><ShieldCheck size={14}/> Demonstration only. No bank, wallet, card or university finance system is connected.</p></section>
  </div>
  <div className="ev-page-next"><Link href="/services/station-visibility">Back to session monitor <ArrowRight size={15}/></Link><Link href="/services/charging-locations">Find a charging location <ArrowRight size={15}/></Link></div>
 </main></PageShell>
}
