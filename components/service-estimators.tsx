"use client";

import { useMemo, useState } from "react";
import { BatteryCharging, Calculator, Clock3, Droplets, Info, Zap, PlugZap } from "lucide-react";

const vehiclePresets = [
  {name:"BYD Yuan Plus 430 km",battery:49.92,dc:70,ac:7,connector:"Confirm exact vehicle inlet and market specification"},
  {name:"BYD Yuan Plus 510 km",battery:60.48,dc:80,ac:7,connector:"Confirm exact vehicle inlet and market specification"},
  {name:"BYD Dolphin / compact EV (illustrative)",battery:45,dc:60,ac:7,connector:"Use the vehicle's actual VIN/market specification"},
  {name:"Mid-size EV (illustrative)",battery:60,dc:100,ac:11,connector:"Use the vehicle's actual VIN/market specification"},
  {name:"Large electric SUV (illustrative)",battery:80,dc:150,ac:11,connector:"Use the vehicle's actual VIN/market specification"},
  {name:"Enter my own battery details",battery:60,dc:100,ac:11,connector:"Enter verified vehicle-manufacturer specifications"}
];
const tariffRates = {offpeak:14.85,standard:16.57,peak:18.28};

export function EvChargingEstimator(){
 const [model,setModel]=useState(vehiclePresets[0].name);
 const preset=vehiclePresets.find(v=>v.name===model)||vehiclePresets[0];
 const [capacity,setCapacity]=useState(String(preset.battery));
 const [vehicleLimit,setVehicleLimit]=useState(String(preset.dc));
 const [acLimit,setAcLimit]=useState("7");
 const [mode,setMode]=useState<"AC"|"DC">("DC");
 const [start,setStart]=useState("20");
 const [target,setTarget]=useState("80");
 const [charger,setCharger]=useState("120");
 const [efficiency,setEfficiency]=useState("90");
 const [tariff,setTariff]=useState<keyof typeof tariffRates>("offpeak");
 const [queue,setQueue]=useState("0");
 const [parallel,setParallel]=useState("2");
 const [average,setAverage]=useState("35");
 const [siteLimit,setSiteLimit]=useState("120");
 const result=useMemo(()=>{
  const cap=Math.max(1,Number(capacity)||1),from=Math.min(99,Math.max(0,Number(start)||0)),to=Math.min(100,Math.max(from,Number(target)||from));
  const needed=cap*(to-from)/100,eff=Math.min(100,Math.max(50,Number(efficiency)||90))/100;
  const vehiclePower=mode==="AC"?(Number(acLimit)||1):(Number(vehicleLimit)||1);
  const power=Math.max(.1,Math.min(Number(charger)||1,vehiclePower,Number(siteLimit)||1));
  const grid=needed/eff,rate=tariffRates[tariff],hours=grid/power;
  const taper=to>80?1+((to-80)/20)*.25:1;
  const minutes=hours*60*taper;
  const ahead=Math.max(0,Number(queue)||0),servers=Math.max(1,Number(parallel)||1),service=Math.max(1,Number(average)||1);
  const wait=Math.ceil(ahead/servers)*service;
  return {needed,grid,power,cost:grid*rate,minutes,wait,total:wait+minutes};
 },[capacity,start,target,efficiency,charger,vehicleLimit,acLimit,mode,siteLimit,tariff,queue,parallel,average]);
 const chooseModel=(value:string)=>{setModel(value);const v=vehiclePresets.find(x=>x.name===value);if(v){setCapacity(String(v.battery));setVehicleLimit(String(v.dc));setAcLimit(String(v.ac));}};
 return <section className="decision-tool ev-calculator">
  <div className="decision-tool-heading"><span className="section-kicker">INTERACTIVE TOOL / 01</span><h2>How much will your<br/><em>next charge cost?</em></h2><p>Estimate battery energy, grid energy, charging duration and session cost. Change the inputs to match your vehicle and the charger you plan to use.</p></div>
  <div className="decision-tool-grid">
   <div className="decision-tool-inputs">
    <label>Vehicle model<select value={model} onChange={e=>chooseModel(e.target.value)}>{vehiclePresets.map(v=><option key={v.name}>{v.name}</option>)}</select></label>
    <div className="decision-two-inputs"><label>Usable battery capacity (kWh)<input type="number" min="1" max="250" step=".1" value={capacity} onChange={e=>setCapacity(e.target.value)}/></label><label>Vehicle max DC rate (kW)<input type="number" min="1" max="500" value={vehicleLimit} onChange={e=>setVehicleLimit(e.target.value)}/></label></div>
    <div className="decision-two-inputs"><label>Starting battery (%)<input type="number" min="0" max="99" value={start} onChange={e=>setStart(e.target.value)}/></label><label>Target battery (%)<input type="number" min="1" max="100" value={target} onChange={e=>setTarget(e.target.value)}/></label></div>
    <div className="decision-two-inputs"><label>Charging method<select value={mode} onChange={e=>setMode(e.target.value as "AC"|"DC")}><option value="AC">AC destination</option><option value="DC">DC fast charging</option></select></label><label>Charger power (kW)<select value={charger} onChange={e=>setCharger(e.target.value)}><option value="7">7 kW AC</option><option value="11">11 kW AC</option><option value="22">22 kW AC</option><option value="30">30 kW DC</option><option value="60">60 kW DC</option><option value="80">80 kW DC</option><option value="120">120 kW DC</option><option value="180">180 kW DC</option></select></label><label>Site power available (kW)<input type="number" min="1" value={siteLimit} onChange={e=>setSiteLimit(e.target.value)}/></label></div>
    <div className="decision-two-inputs"><label>Vehicle max AC onboard rate (kW)<input type="number" min="1" max="100" value={acLimit} onChange={e=>setAcLimit(e.target.value)}/></label><label>Charging efficiency (%)<input type="number" min="50" max="100" value={efficiency} onChange={e=>setEfficiency(e.target.value)}/></label><label>Tariff period<select value={tariff} onChange={e=>setTariff(e.target.value as keyof typeof tariffRates)}><option value="offpeak">Example off-peak · 14.85 ETB/kWh</option><option value="standard">Example standard · 16.57 ETB/kWh</option><option value="peak">Example peak · 18.28 ETB/kWh</option></select></label></div>
   </div>
   <div className="decision-tool-results">
    <div className="decision-result-main"><span>ESTIMATED SESSION COST</span><strong>ETB {result.cost.toLocaleString("en-ET",{maximumFractionDigits:0})}</strong><small>At {tariffRates[tariff].toFixed(2)} ETB per grid kWh · before any separate service fee/tax</small></div>
    <div className="decision-result-grid"><article><BatteryCharging/><span>Energy stored</span><b>{result.needed.toFixed(1)} kWh</b></article><article><Zap/><span>Energy billed</span><b>{result.grid.toFixed(1)} kWh</b></article><article><Clock3/><span>Charge time</span><b>{Math.floor(result.minutes/60)}h {Math.round(result.minutes%60)}m</b></article><article><Calculator/><span>Effective power</span><b>{result.power.toFixed(0)} kW</b></article></div>
    <div className="decision-queue"><h3>When all chargers are occupied</h3><p>Estimate queue delay using the number of compatible vehicles ahead and the number of ports serving that vehicle type.</p><div className="decision-two-inputs"><label>Vehicles ahead<input type="number" min="0" max="30" value={queue} onChange={e=>setQueue(e.target.value)}/></label><label>Compatible ports<input type="number" min="1" max="30" value={parallel} onChange={e=>setParallel(e.target.value)}/></label></div><label>Average session per vehicle (minutes)<input type="number" min="5" max="240" value={average} onChange={e=>setAverage(e.target.value)}/></label><div className="decision-queue-total"><span>Estimated queue wait</span><b>{Math.floor(result.wait/60)}h {Math.round(result.wait%60)}m</b></div><div className="decision-queue-total"><span>Wait + your charging time</span><b>{Math.floor(result.total/60)}h {Math.round(result.total%60)}m</b></div></div>
   </div>
  </div>
  <div className="decision-assumptions"><Info size={16}/><p><b>How this estimate works:</b> energy stored = battery capacity × (target % − start %). Grid energy divides that by assumed efficiency. Charging power is limited by charger, vehicle and site. The model uses the AC onboard limit for AC sessions and the DC acceptance limit for DC sessions, then adds a simplified taper allowance above 80%; real charging curves vary by vehicle, temperature, battery condition and station load. The sample 7 kW AC input must be checked against the exact vehicle trim. Queue estimates are planning estimates—not a live prediction.</p></div>
  <div className="decision-source-note">The tariff values above are illustrative calculation inputs only, not a confirmed HARAMBEE PROPERTY tariff or a guaranteed public-network rate. The operator must enter its approved local price per kWh, service fee and applicable taxes before presenting a live quote.</div><style jsx global>{`
.decision-tool{max-width:1180px;margin:45px auto;padding:clamp(20px,4vw,38px);border:1px solid #dfe5ec;border-radius:22px;background:linear-gradient(145deg,#fff,#f5f6fc);box-shadow:0 18px 50px #10162b0d;color:#20263a}.decision-tool-heading{max-width:690px;margin-bottom:26px}.decision-tool-heading h2{font:800 clamp(28px,4vw,44px)/1.08 Manrope,sans-serif;letter-spacing:-1.5px;margin:12px 0}.decision-tool-heading h2 em{font-style:normal;color:#6366f1}.decision-tool-heading p,.decision-assumptions p{color:#697386;line-height:1.75}.decision-tool-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}.decision-tool-inputs,.decision-tool-results{display:grid;gap:13px;align-content:start}.decision-tool label{display:grid;gap:7px;color:#515b70;font-size:12px;font-weight:700}.decision-tool input,.decision-tool select{width:100%;min-width:0;padding:12px 13px;border:1px solid #dce2eb;border-radius:10px;background:#fff;color:#20263a}.decision-two-inputs{display:grid;grid-template-columns:1fr 1fr;gap:12px}.decision-result-main{padding:22px;border-radius:15px;background:#17152a;color:#fff;display:grid;gap:8px}.decision-result-main span,.decision-result-main small{font-size:10px;letter-spacing:1px;color:#c4c5d6}.decision-result-main strong{font:800 clamp(28px,4vw,40px) Manrope;color:#d6b98c}.decision-result-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.decision-result-grid article{padding:14px;border:1px solid #e2e5ed;border-radius:12px;background:#fff;display:grid;gap:7px}.decision-result-grid svg{color:#6366f1}.decision-result-grid span{font-size:11px;color:#778094}.decision-result-grid b{font-size:14px;overflow-wrap:anywhere}.decision-queue{padding:17px;border-radius:13px;background:#eeeff8}.decision-queue h3{margin:0 0 7px;font:700 15px Manrope}.decision-queue p,.decision-queue li{font-size:12px;line-height:1.65;color:#687187}.decision-queue-total{display:flex;justify-content:space-between;gap:12px;padding-top:10px;margin-top:8px;border-top:1px solid #d9dced;font-size:12px}.decision-queue-total b{color:#3730a3}.decision-assumptions{display:flex;gap:11px;padding:15px 0 0;margin-top:22px;border-top:1px solid #e1e5ed}.decision-assumptions svg{flex:none;color:#6366f1;margin-top:4px}.decision-assumptions p{margin:0;font-size:11px}.decision-source-note{margin-top:12px;color:#858b9b;font-size:10px;line-height:1.6}.wash-option-summary{padding:14px;border-radius:12px;background:#f0f2fa}.wash-option-summary p{font-size:12px;color:#697386;line-height:1.6}.wash-option-summary span{font-size:10px;color:#6366f1}.decision-addon-list{padding:13px;border:1px solid #e1e5ed;border-radius:12px;background:#fff}.decision-addon-list>b{display:block;margin-bottom:10px}.decision-addon-list label{display:flex;align-items:center;gap:8px;padding:9px 0;border-top:1px solid #eef0f4;font-weight:500}.decision-addon-list input,.decision-toggle input{width:auto}.decision-addon-list span{flex:1}.decision-addon-list strong{font-size:11px}.decision-tool .decision-toggle{display:flex;align-items:center;gap:9px;padding:12px;border-radius:10px;background:#f1f3f7}.decision-tool .decision-toggle input{width:auto}.decision-queue ul{padding-left:18px}@media(max-width:760px){.decision-tool-grid{grid-template-columns:1fr}.decision-two-inputs{grid-template-columns:1fr 1fr}.decision-result-grid{grid-template-columns:1fr 1fr}}@media(max-width:420px){.decision-two-inputs{grid-template-columns:1fr}}
`}</style>
 </section>;
}

const washOptions=[
 {name:"Exterior wash",price:350,minutes:25,water:90,desc:"Pre-rinse, pH-appropriate body shampoo, wheel-face cleaning, rinse, towel dry and tyre wipe."},
 {name:"Interior refresh",price:500,minutes:35,water:25,desc:"Cabin vacuum, mats, dashboard, console, door trims and interior glass. No deep extraction."},
 {name:"Full wash",price:750,minutes:50,water:120,desc:"Exterior wash plus cabin vacuum, mats, dashboard wipe and interior glass."},
 {name:"Premium detailing",price:2200,minutes:120,water:180,desc:"Detailed exterior and interior clean, decontamination where suitable, trim care and finish inspection."},
 {name:"Exterior detail & polish",price:2800,minutes:150,water:160,desc:"Paint-safe decontamination, hand polish and protective finishing. Paint correction scope assessed first."},
 {name:"Deep interior detailing",price:2600,minutes:150,water:45,desc:"Detailed vacuum, fabric/leather-safe cleaning, crevice work and interior finish. Extraction subject to material check."},
 {name:"Seat & upholstery extraction",price:1800,minutes:100,water:70,desc:"Targeted or full fabric-seat and carpet extraction, drying time may extend collection."},
 {name:"Engine bay careful clean",price:650,minutes:35,water:10,desc:"Low-moisture wipe-down only; no high-pressure water near electrical components."},
 {name:"Fleet wash",price:650,minutes:40,water:110,desc:"Per-vehicle planning price for scheduled fleet cleaning; volume discounts by written quote."}
];
export function CarWashEstimator(){
 const [vehicle,setVehicle]=useState("Sedan / hatchback");
 const [service,setService]=useState("Full wash");
 const [addon,setAddon]=useState<string[]>([]);
 const [soil,setSoil]=useState("Normal");
 const [waterSaving,setWaterSaving]=useState(true);
 const option=washOptions.find(x=>x.name===service)||washOptions[2];
 const sizeFactor=vehicle==="SUV / 4x4"?1.2:vehicle==="Pickup / van"?1.35:vehicle==="Large SUV / minibus"?1.55:1;
 const soilFactor=soil==="Heavy mud / sand"?1.25:soil==="Pet hair / heavy interior soil"?1.3:1;
 const extras=[{name:"Tyre dressing",price:120,minutes:8},{name:"Upholstery spot treatment",price:250,minutes:20},{name:"Odour treatment",price:220,minutes:15},{name:"Pet-hair removal",price:300,minutes:25},{name:"Headlight restoration",price:450,minutes:35},{name:"Spray wax protection",price:350,minutes:15},{name:"Glass water-spot treatment",price:400,minutes:25}];
 const total=option.price*sizeFactor*soilFactor+extras.filter(x=>addon.includes(x.name)).reduce((s,x)=>s+x.price,0);
 const minutes=option.minutes*soilFactor+extras.filter(x=>addon.includes(x.name)).reduce((s,x)=>s+x.minutes,0);
 const water=option.water*sizeFactor*(waterSaving ? 0.7 : 1);
 return <section className="decision-tool wash-calculator">
  <div className="decision-tool-heading"><span className="section-kicker">INTERACTIVE TOOL / 02</span><h2>Build your wash<br/><em>and estimate the cost.</em></h2><p>Select vehicle size, package and add-ons. The estimate updates immediately. It shows a sample package price, vehicle-size adjustment, add-ons, estimated service time and water use. Ask for a final inspection quote for heavy stains or specialist work.</p></div>
  <div className="decision-tool-grid">
   <div className="decision-tool-inputs">
    <label>Vehicle category<select value={vehicle} onChange={e=>setVehicle(e.target.value)}><option>Sedan / hatchback</option><option>SUV / 4x4</option><option>Pickup / van</option><option>Large SUV / minibus</option></select></label>
    <label>Wash package<select value={service} onChange={e=>setService(e.target.value)}>{washOptions.map(x=><option key={x.name}>{x.name}</option>)}</select></label>
    <div className="wash-option-summary"><b>{option.name}</b><p>{option.desc}</p><span>Base price ETB {option.price.toLocaleString("en-US")} · {option.minutes} min · {option.water} L planning water allowance</span><p>Vehicle-size adjustment: {Math.round((sizeFactor-1)*100)}% · condition adjustment: {Math.round((soilFactor-1)*100)}%</p></div>
    <label>Vehicle condition<select value={soil} onChange={e=>setSoil(e.target.value)}><option>Normal</option><option>Heavy mud / sand</option><option>Pet hair / heavy interior soil</option></select></label>
    <div className="decision-addon-list"><b>Optional add-ons</b>{extras.map(x=><label key={x.name}><input type="checkbox" checked={addon.includes(x.name)} onChange={e=>setAddon(old=>e.target.checked?[...old,x.name]:old.filter(y=>y!==x.name))}/><span>{x.name}</span><strong>+ETB {x.price}</strong></label>)}</div>
    <label className="decision-toggle"><input type="checkbox" checked={waterSaving} onChange={e=>setWaterSaving(e.target.checked)}/> Apply water-saving workflow assumption (30% less water; planning estimate)</label>
   </div>
   <div className="decision-tool-results">
    <div className="decision-result-main"><span>ILLUSTRATIVE SERVICE ESTIMATE</span><strong>ETB {Math.round(total).toLocaleString("en-US")}</strong><small>Sample planning price only · not an approved Harambe tariff</small></div>
    <div className="decision-result-grid"><article><Clock3/><span>Service duration</span><b>{Math.round(minutes)} min</b></article><article><Droplets/><span>Water estimate</span><b>{Math.round(water)} L</b></article><article><CarWashIcon/><span>Vehicle category</span><b>{vehicle}</b></article><article><Calculator/><span>Package base</span><b>ETB {option.price.toLocaleString("en-US")}</b></article><article><Calculator/><span>Vehicle / condition factor</span><b>ETB {Math.round(option.price*(sizeFactor*soilFactor-1)).toLocaleString("en-US")}</b></article><article><SparklesIcon/><span>Selected extras</span><b>ETB {extras.filter(x=>addon.includes(x.name)).reduce((sum,x)=>sum+x.price,0).toLocaleString("en-US")}</b></article></div>
    <div className="decision-queue"><h3>What affects the final quote?</h3><p>Vehicle dimensions, condition, stain removal, fabric type, requested add-ons, staff availability and water-reuse equipment can change the final price and turnaround.</p><ul><li>Confirm all add-ons and the total before the job begins.</li><li>Record existing damage and customer instructions at check-in.</li><li>Ask before using a chemical or treatment on sensitive trim, leather or electronics.</li></ul></div>
   </div>
  </div>
  <div className="decision-assumptions"><Info size={16}/><p>Prices and package timings in this estimator are editable planning examples, not confirmed service prices. Water use varies widely by wash method; published hand-wash estimates range broadly (roughly 50–500 L per wash). Site-specific measurement is needed before publishing actual consumption.</p></div><style jsx global>{`
.decision-tool{max-width:1180px;margin:45px auto;padding:clamp(20px,4vw,38px);border:1px solid #dfe5ec;border-radius:22px;background:linear-gradient(145deg,#fff,#f5f6fc);box-shadow:0 18px 50px #10162b0d;color:#20263a}.decision-tool-heading{max-width:690px;margin-bottom:26px}.decision-tool-heading h2{font:800 clamp(28px,4vw,44px)/1.08 Manrope,sans-serif;letter-spacing:-1.5px;margin:12px 0}.decision-tool-heading h2 em{font-style:normal;color:#6366f1}.decision-tool-heading p,.decision-assumptions p{color:#697386;line-height:1.75}.decision-tool-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}.decision-tool-inputs,.decision-tool-results{display:grid;gap:13px;align-content:start}.decision-tool label{display:grid;gap:7px;color:#515b70;font-size:12px;font-weight:700}.decision-tool input,.decision-tool select{width:100%;min-width:0;padding:12px 13px;border:1px solid #dce2eb;border-radius:10px;background:#fff;color:#20263a}.decision-two-inputs{display:grid;grid-template-columns:1fr 1fr;gap:12px}.decision-result-main{padding:22px;border-radius:15px;background:#17152a;color:#fff;display:grid;gap:8px}.decision-result-main span,.decision-result-main small{font-size:10px;letter-spacing:1px;color:#c4c5d6}.decision-result-main strong{font:800 clamp(28px,4vw,40px) Manrope;color:#d6b98c}.decision-result-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.decision-result-grid article{padding:14px;border:1px solid #e2e5ed;border-radius:12px;background:#fff;display:grid;gap:7px}.decision-result-grid svg{color:#6366f1}.decision-result-grid span{font-size:11px;color:#778094}.decision-result-grid b{font-size:14px;overflow-wrap:anywhere}.decision-queue{padding:17px;border-radius:13px;background:#eeeff8}.decision-queue h3{margin:0 0 7px;font:700 15px Manrope}.decision-queue p,.decision-queue li{font-size:12px;line-height:1.65;color:#687187}.decision-queue-total{display:flex;justify-content:space-between;gap:12px;padding-top:10px;margin-top:8px;border-top:1px solid #d9dced;font-size:12px}.decision-queue-total b{color:#3730a3}.decision-assumptions{display:flex;gap:11px;padding:15px 0 0;margin-top:22px;border-top:1px solid #e1e5ed}.decision-assumptions svg{flex:none;color:#6366f1;margin-top:4px}.decision-assumptions p{margin:0;font-size:11px}.decision-source-note{margin-top:12px;color:#858b9b;font-size:10px;line-height:1.6}.wash-option-summary{padding:14px;border-radius:12px;background:#f0f2fa}.wash-option-summary p{font-size:12px;color:#697386;line-height:1.6}.wash-option-summary span{font-size:10px;color:#6366f1}.decision-addon-list{padding:13px;border:1px solid #e1e5ed;border-radius:12px;background:#fff}.decision-addon-list>b{display:block;margin-bottom:10px}.decision-addon-list label{display:flex;align-items:center;gap:8px;padding:9px 0;border-top:1px solid #eef0f4;font-weight:500}.decision-addon-list input,.decision-toggle input{width:auto}.decision-addon-list span{flex:1}.decision-addon-list strong{font-size:11px}.decision-tool .decision-toggle{display:flex;align-items:center;gap:9px;padding:12px;border-radius:10px;background:#f1f3f7}.decision-tool .decision-toggle input{width:auto}.decision-queue ul{padding-left:18px}@media(max-width:760px){.decision-tool-grid{grid-template-columns:1fr}.decision-two-inputs{grid-template-columns:1fr 1fr}.decision-result-grid{grid-template-columns:1fr 1fr}}@media(max-width:420px){.decision-two-inputs{grid-template-columns:1fr}}
`}</style>
 </section>;
}
function CarWashIcon(){return <Droplets/>}
function SparklesIcon(){return <Calculator/>}

const demoPorts=[
 {id:"B01",site:"Bishoftu · Central hub",kind:"DC fast",power:120,connector:"CCS2",status:"Available",remaining:0},
 {id:"B02",site:"Bishoftu · Central hub",kind:"DC fast",power:60,connector:"CCS2",status:"Occupied",remaining:18},
 {id:"B03",site:"Bishoftu · Central hub",kind:"AC",power:22,connector:"Type 2",status:"Available",remaining:0},
 {id:"B04",site:"Bishoftu · Central hub",kind:"AC",power:22,connector:"Type 2",status:"Occupied",remaining:32},
 {id:"A01",site:"Adama · Service point",kind:"DC fast",power:80,connector:"CCS2",status:"Occupied",remaining:12},
 {id:"A02",site:"Adama · Service point",kind:"DC fast",power:60,connector:"CCS2",status:"Available",remaining:0},
 {id:"A03",site:"Adama · Service point",kind:"AC",power:22,connector:"Type 2",status:"Occupied",remaining:45},
 {id:"A04",site:"Adama · Service point",kind:"AC",power:11,connector:"Type 2",status:"Available",remaining:0}
];
export function EvPortBoard(){
 const [filter,setFilter]=useState("All ports");
 const [ahead,setAhead]=useState("2");
 const [average,setAverage]=useState("30");
 const [simulateFull,setSimulateFull]=useState(false);
 const statusOf=(p:typeof demoPorts[number])=>simulateFull?"Occupied":p.status;
 const visible=demoPorts.filter(p=>filter==="All ports"||statusOf(p)===filter);
 const available=demoPorts.filter(p=>statusOf(p)==="Available").length;
 const occupied=demoPorts.filter(p=>statusOf(p)==="Occupied").length;
 const availableDc=demoPorts.filter(p=>p.kind==="DC fast"&&statusOf(p)==="Available").length;
 const compatibleFull=demoPorts.filter(p=>statusOf(p)==="Occupied"&&p.kind==="DC fast");
 const next=compatibleFull.length?Math.min(...compatibleFull.map(p=>p.remaining)):0;
 const aheadCount=Math.max(0,Number(ahead)||0);
 const avg=Math.max(5,Number(average)||30);
 const wait=aheadCount<availableDc?0:compatibleFull.length?next+Math.floor(Math.max(0,aheadCount-availableDc)/compatibleFull.length)*avg:0;
 return <section className="decision-tool ev-port-board">
  <div className="decision-tool-heading"><span className="section-kicker">LIVE-STYLE DEMO / PORT DIRECTORY</span><h2>See every port.<br/><em>Know before you arrive.</em></h2><p>Choose a site and check the port reference, connector, rated power and current demonstration status. These are sample states, not live charger readings.</p></div>
  <div className="ev-port-summary"><article><span>TOTAL PORTS</span><b>{demoPorts.length}</b></article><article><span>AVAILABLE</span><b className="port-open">{available}</b></article><article><span>OCCUPIED</span><b className="port-busy">{occupied}</b></article><article><span>NETWORK</span><b>DEMO DATA</b></article></div>
  <div className="ev-port-toolbar"><label>Show ports<select value={filter} onChange={e=>setFilter(e.target.value)}><option>All ports</option><option>Available</option><option>Occupied</option></select></label><label>Queue scenario<select value={simulateFull?"All ports occupied":"Current demo status"} onChange={e=>setSimulateFull(e.target.value==="All DC ports occupied")}><option>Current demo status</option><option>All ports occupied</option></select></label><small>Port status changes only when real charger telemetry is connected.</small></div>
  <div className="ev-port-grid">{visible.map(p=><article className="ev-port-card" key={p.id}><div><b>{p.id}</b><span className={statusOf(p)==="Available"?"port-pill open":"port-pill busy"}>{statusOf(p)}</span></div><h3><PlugZap size={17}/>{p.kind} · {p.power} kW</h3><p>{p.site}</p><dl><div><dt>Connector</dt><dd>{p.connector}</dd></div><div><dt>Port status</dt><dd>{statusOf(p)}</dd></div><div><dt>{statusOf(p)==="Occupied"?"Estimated time left":"Next session"}</dt><dd>{statusOf(p)==="Occupied"?p.remaining+" min":"Ready in demo"}</dd></div></dl></article>)}</div>
  <div className="ev-queue-panel"><div><span className="section-kicker">QUEUE ESTIMATOR</span><h3>What if every compatible port is occupied?</h3><p>For this example, the estimate uses the earliest occupied DC port completion, your position in the queue and an assumed average session length. Actual wait depends on connector compatibility and real session behaviour.</p></div><div className="decision-two-inputs"><label>Vehicles ahead of you<input type="number" min="0" max="30" value={ahead} onChange={e=>setAhead(e.target.value)}/></label><label>Average session length (minutes)<input type="number" min="5" max="240" value={average} onChange={e=>setAverage(e.target.value)}/></label></div><div className="ev-queue-result"><span>Estimated wait for a compatible DC port</span><b>{availableDc>0&&aheadCount<availableDc?"No wait in this demo":Math.floor(wait/60)+"h "+wait%60+"m"}</b></div><small>In this scenario, {occupied} of {demoPorts.length} ports are occupied and {available} are available. The queue estimate uses DC-compatible ports; AC and DC plugs are not interchangeable. This scenario marks every sample port as occupied.</small></div>
  <div className="decision-assumptions"><Info size={16}/><p>Port IDs, locations, counts and occupied durations are fictional demonstration data. The production version should read live charger telemetry and calculate queue position using the selected vehicle connector, charger power, session state and reservation rules.</p></div>
  <style jsx global>{`.ev-port-summary{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0}.ev-port-summary article{padding:15px;border:1px solid #e2e5ed;border-radius:12px;background:#fff;display:grid;gap:7px}.ev-port-summary span{font-size:9px;letter-spacing:1px;color:#7c8495}.ev-port-summary b{font-size:20px}.ev-port-summary .port-open{color:#16835b}.ev-port-summary .port-busy{color:#b65b42}.ev-port-toolbar{display:flex;align-items:end;justify-content:space-between;gap:15px;margin:16px 0}.ev-port-toolbar label{display:grid;gap:7px;font-size:12px;font-weight:700}.ev-port-toolbar select{padding:10px;border:1px solid #dce2eb;border-radius:9px;background:white}.ev-port-toolbar small,.ev-queue-panel small{font-size:10px;color:#7c8495}.ev-port-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.ev-port-card{padding:14px;border:1px solid #e2e5ed;border-radius:13px;background:white}.ev-port-card>div{display:flex;justify-content:space-between;align-items:center;gap:8px}.ev-port-card>div>b{font-size:11px}.port-pill{font-size:9px;padding:5px 7px;border-radius:20px}.port-pill.open{background:#e2f5ec;color:#16835b}.port-pill.busy{background:#fff0e9;color:#b65b42}.ev-port-card h3{display:flex;align-items:center;gap:7px;font-size:13px;margin:15px 0 7px}.ev-port-card p{font-size:10px;color:#7c8495;min-height:26px}.ev-port-card dl{margin:10px 0 0}.ev-port-card dl div{display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-top:1px solid #eef0f4;font-size:10px}.ev-port-card dt{color:#7c8495}.ev-port-card dd{margin:0;font-weight:700;text-align:right}.ev-queue-panel{margin-top:16px;padding:18px;border-radius:14px;background:#eef0fa;display:grid;gap:12px}.ev-queue-panel h3{font-size:17px;margin:7px 0}.ev-queue-panel p{font-size:12px;line-height:1.65;color:#687187}.ev-queue-result{display:flex;justify-content:space-between;gap:12px;padding:14px;background:#fff;border-radius:10px;font-size:12px}.ev-queue-result b{color:#3730a3}.ev-queue-panel>small{line-height:1.6}@media(max-width:760px){.ev-port-summary{grid-template-columns:repeat(2,1fr)}.ev-port-grid{grid-template-columns:repeat(2,1fr)}.ev-port-toolbar{align-items:start;flex-direction:column}}@media(max-width:420px){.ev-port-grid{grid-template-columns:1fr}}`}</style>
 </section>;
}
