"use client";
import Link from "next/link";
import { useState } from "react";
import { Activity, ArrowLeft, ArrowRight, BatteryCharging, Clock3, Gauge, PlugZap, ShieldCheck, Zap } from "lucide-react";
import { PageShell } from "../../../components/page-shell";

export default function ChargingInformationPage(){
 const [previewBusy,setPreviewBusy]=useState(false);
 const [battery,setBattery]=useState("60");
 const [current,setCurrent]=useState("25");
 const [target,setTarget]=useState("80");
 const capacity=22;
 const remaining=Math.max(0,(Number(battery)*(Number(target)-Number(current))/100));
 const hours=remaining/(capacity*.88);
 const minutes=Math.round(hours*60);
 const duration=minutes>=60?Math.floor(minutes/60)+" h "+(minutes%60)+" min":minutes+" min";
 return <PageShell><main className="ev-subpage section-wrap">
  <Link className="ev-back-link" href="/services/ev-charging"><ArrowLeft size={15}/> Back to EV charging</Link>
  <header className="ev-subpage-hero"><span className="section-kicker">EV MOBILITY / STATION CAPACITY</span><h1>Know the station.<br/><em>Plan your charging time.</em></h1><p>Review the published charger specification, bay capacity, occupancy data status and a vehicle-based charging-time estimate.</p></header>
  <section className="ev-capacity-overview"><article className="ev-info-panel"><span className="ev-panel-label">HARAMBEE UNIVERSITY · PUBLIC DIRECTORY RECORD</span><div className="ev-capacity-number">01 <small>listed port</small></div><div className="ev-capacity-bar"><i style={{width:"100%"}}/></div><div className="ev-capacity-foot"><span>Connector: Type 2</span><span>Rated output: 22 kW</span></div><p>One connector is listed by Electromaps. This is the published station capacity, not a confirmed count of marked parking bays.</p></article>
   <article className="ev-info-panel ev-live-state"><div className="ev-panel-top"><span>LIVE OCCUPANCY</span><Activity/></div><b className="ev-live-status">Not connected</b><p>No charger telemetry is currently connected to this website. It cannot confirm whether the port is occupied, faulted, offline or available right now.</p><div className="ev-occupancy-placeholder"><span className="ev-port-icon"><PlugZap/></span><div><b>Port 01 · Type 2</b><small>Occupancy feed not available</small></div><span className="ev-status-pill">UNKNOWN</span></div></article></section>
  <section className="ev-info-panel ev-queue-panel"><div className="ev-panel-top"><span>IF THE PORT IS OCCUPIED</span><Clock3/></div><h2>How long until it is free?</h2><p>For a reliable wait estimate, the system needs the active session's battery target, delivered energy and charger status. Until the station operator connects that feed, an exact queue time cannot be shown.</p><div className="ev-demo-toggle"><div><b>Preview an occupied port</b><small>Illustrative status only — not live station data.</small></div><button type="button" aria-pressed={previewBusy} onClick={()=>setPreviewBusy(v=>!v)}>{previewBusy?"Show unavailable state":"Preview busy state"}</button></div>{previewBusy&&<div className="ev-queue-preview"><span className="ev-status-pill busy">DEMO · OCCUPIED</span><b>Example remaining session: 34 minutes</b><p>When real charger telemetry is integrated, this panel will show the actual estimated release time and update when charging power or target changes.</p></div>}</section>
  <section className="ev-info-panel ev-time-estimator"><div className="ev-panel-top"><span>CHARGING TIME ESTIMATOR</span><Gauge/></div><h2>Estimate your charge window</h2><p>Uses the listed 22 kW rating and an illustrative 88% delivery efficiency. Your car may charge more slowly due to its onboard charger, battery temperature, charging curve or site power sharing.</p><div className="ev-estimator-inputs"><label>Battery capacity (kWh)<input type="number" min="10" max="200" value={battery} onChange={e=>setBattery(e.target.value)}/></label><label>Current battery (%)<input type="number" min="0" max="99" value={current} onChange={e=>setCurrent(e.target.value)}/></label><label>Target battery (%)<input type="number" min="1" max="100" value={target} onChange={e=>setTarget(e.target.value)}/></label></div><div className="ev-estimate-result"><span>Indicative time</span><b>{Number.isFinite(minutes)&&minutes>=0?duration:"Check your inputs"}</b><small>{remaining.toFixed(1)} kWh estimated energy needed · AC limit and vehicle compatibility apply.</small></div></section>
  <div className="ev-page-next"><Link href="/services/station-visibility">Monitor your charging session <ArrowRight size={15}/></Link><Link href="/services/charging-payment">Review charging payment <ArrowRight size={15}/></Link></div>
  <p className="ev-source-line">Station specification source: <a href="https://www.electromaps.com/en/charging-stations/ethiopia/east-shewa/nazret/harambee-university-harambe-avenue" target="_blank" rel="noreferrer">Electromaps — Harambee University</a>. Actual occupancy and queue estimates require an operator telemetry integration.</p>
 </main></PageShell>
}
