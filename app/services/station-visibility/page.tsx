"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BatteryCharging, CheckCircle2, Clock3, PlugZap, ShieldCheck, Zap } from "lucide-react";
import { PageShell } from "../../../components/page-shell";

export default function StationVisibilityPage(){
 const [vehicleId,setVehicleId]=useState("");
 const [stationId,setStationId]=useState("HARAMBEE-ADAMA-01");
 const [startedAt,setStartedAt]=useState<number|null>(null);
 const [now,setNow]=useState(Date.now());
 const [target,setTarget]=useState(80);
 useEffect(()=>{if(!startedAt)return;const timer=window.setInterval(()=>setNow(Date.now()),1000);return()=>window.clearInterval(timer)},[startedAt]);
 const elapsed=startedAt?Math.max(0,Math.floor((now-startedAt)/1000)):0;
 const energy= Math.min(22*.88*elapsed/3600,50*(target-25)/100);
 const battery=Math.min(target,25+energy/50*100);
 const remaining=Math.max(0,(target-battery)/100*50/(22*.88)*3600);
 const eta=useMemo(()=>new Date(now+remaining*1000).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),[now,remaining]);
 const active=startedAt!==null&&battery<target;
 const begin=()=>{if(!vehicleId.trim())return;setNow(Date.now());setStartedAt(Date.now())};
 const reset=()=>{setStartedAt(null);setNow(Date.now())};
 return <PageShell><main className="ev-subpage section-wrap">
  <Link className="ev-back-link" href="/services/ev-charging"><ArrowLeft size={15}/> Back to EV charging</Link>
  <header className="ev-subpage-hero"><span className="section-kicker">EV MOBILITY / SESSION VISIBILITY</span><h1>Your vehicle.<br/><em>Your charging status.</em></h1><p>Enter your vehicle reference and station ID to open an interactive session-monitor preview. In a live deployment, these values are verified by the charger and account system.</p></header>
  {!startedAt?<section className="ev-info-panel ev-session-start"><div className="ev-panel-top"><span>START A DEMONSTRATION SESSION</span><PlugZap/></div><div className="ev-estimator-inputs"><label>Vehicle / user ID<input value={vehicleId} onChange={e=>setVehicleId(e.target.value)} placeholder="e.g. HU-EV-024" autoComplete="off"/></label><label>Station ID<input value={stationId} onChange={e=>setStationId(e.target.value)} placeholder="HARAMBEE-ADAMA-01"/></label><label>Target battery (%)<select value={target} onChange={e=>setTarget(Number(e.target.value))}><option value={70}>70%</option><option value={80}>80%</option><option value={90}>90%</option><option value={100}>100%</option></select></label></div><button className="public-btn-primary ev-start-session" type="button" disabled={!vehicleId.trim()||!stationId.trim()} onClick={begin}>Connect demo vehicle <ArrowRight size={15}/></button><p className="ev-data-note">Demo mode only. No physical charger is contacted and no real vehicle ID is authenticated.</p></section>:<section className="ev-session-dashboard">
   <article className="ev-info-panel ev-session-primary"><div className="ev-panel-top"><span>SESSION · {vehicleId.toUpperCase()}</span><span className="ev-status-pill live">DEMO RUNNING</span></div><h2>{active?"Charging in progress":"Target reached"}</h2><p>Station {stationId} · Port 01 · Type 2 AC · illustrative 22 kW rated station</p><div className="ev-battery-visual"><BatteryCharging/><b>{battery.toFixed(1)}%</b><small>Battery level · simulated</small></div><div className="ev-progress-track"><i style={{width:battery+"%"}}/></div><div className="ev-session-metrics"><div><small>ENERGY DELIVERED</small><b>{energy.toFixed(2)} kWh</b></div><div><small>ELAPSED TIME</small><b>{Math.floor(elapsed/60)}m {elapsed%60}s</b></div><div><small>ESTIMATED FULL</small><b>{active?eta:"Target reached"}</b></div></div><div className="ev-health-check"><CheckCircle2/><span><b>Demo charging signal normal</b><small>In production, charger fault codes, voltage, current and meter readings determine equipment health.</small></span></div><div className="ev-action-row"><button type="button" className="public-btn-secondary" onClick={reset}>End demo session</button><Link className="public-btn-primary" href={`/services/charging-payment?energy=${energy.toFixed(2)}`}>Review session payment <ArrowRight size={14}/></Link></div></article>
   <article className="ev-info-panel"><div className="ev-panel-top"><span>SESSION DETAILS</span><Clock3/></div><dl className="ev-session-details"><div><dt>Vehicle reference</dt><dd>{vehicleId.toUpperCase()}</dd></div><div><dt>Station reference</dt><dd>{stationId}</dd></div><div><dt>Connector</dt><dd>Type 2 · AC</dd></div><div><dt>Rated station output</dt><dd>22 kW · listed</dd></div><div><dt>Charging condition</dt><dd>Simulated normal</dd></div><div><dt>Target charge</dt><dd>{target}%</dd></div></dl><p className="ev-data-note">All live readings on this page are simulated locally for demonstration. Real monitoring requires charger OCPP/API integration.</p></article>
  </section>}
  <div className="ev-page-next"><Link href="/services/charging-information">View station capacity <ArrowRight size={15}/></Link><Link href="/services/charging-payment">Go to payment <ArrowRight size={15}/></Link></div>
 </main></PageShell>
}
