"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowDownUp, ArrowRight, BatteryCharging, CalendarClock, CarFront,
  Check, ChevronDown, CircleHelp, Clock3, Crosshair, Filter, Gauge, MapPin,
  Menu, Navigation, PlugZap, Search, ShieldCheck, Smartphone, Zap
} from "lucide-react";
import styles from "./charging.module.css";

type Station = {
  id: number; name: string; city: string; area: string; distance: string;
  total: number; occupied: number; fast: number; slow: number; price: number;
  status: "Live" | "Busy";
};

const stations: Station[] = [
  { id: 1, name: "Bole International Hub", city: "Addis Ababa", area: "Bole · Airport Road", distance: "2.4 km", total: 12, occupied: 8, fast: 6, slow: 6, price: 12.5, status: "Live" },
  { id: 2, name: "Kazanchis Mobility Point", city: "Addis Ababa", area: "Kazanchis · UNECA", distance: "4.8 km", total: 8, occupied: 3, fast: 4, slow: 4, price: 11.8, status: "Live" },
  { id: 3, name: "Adama Express Charge", city: "Adama", area: "Mebrat Hail · Highway", distance: "48 km", total: 10, occupied: 5, fast: 8, slow: 2, price: 10.5, status: "Live" },
  { id: 4, name: "Hawassa Lakeside Station", city: "Hawassa", area: "Piazza · Lake Road", distance: "218 km", total: 6, occupied: 2, fast: 2, slow: 4, price: 10.9, status: "Live" },
  { id: 5, name: "Bahir Dar City Charge", city: "Bahir Dar", area: "Kebele 14 · City Centre", distance: "560 km", total: 8, occupied: 8, fast: 4, slow: 4, price: 11.2, status: "Busy" },
];

const vehicles = [
  { name: "BYD Atto 3", capacity: 60.5, power: 88 },
  { name: "BYD Dolphin", capacity: 44.9, power: 60 },
  { name: "Hyundai Kona Electric", capacity: 64, power: 100 },
  { name: "Tesla Model 3", capacity: 60, power: 170 },
  { name: "Other / enter manually", capacity: 60, power: 80 },
];

export default function ChargingNetworkPage() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All Ethiopia");
  const [selectedId, setSelectedId] = useState(1);
  const [charger, setCharger] = useState<"Fast" | "Slow">("Fast");
  const [vehicle, setVehicle] = useState(vehicles[0].name);
  const [battery, setBattery] = useState(24);
  const [target, setTarget] = useState(100);
  const [showBooking, setShowBooking] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [reserved, setReserved] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filtered = useMemo(() => stations.filter(s =>
    (city === "All Ethiopia" || s.city === city) &&
    (s.name + " " + s.city + " " + s.area).toLowerCase().includes(query.toLowerCase())
  ), [city, query]);
  const selected = stations.find(s => s.id === selectedId) ?? stations[0];
  const free = selected.total - selected.occupied;
  const selectedVehicle = vehicles.find(v => v.name === vehicle) ?? vehicles[0];
  const energy = Math.max(0, selectedVehicle.capacity * (target - battery) / 100);
  const rate = charger === "Fast" ? selected.fast : selected.slow;
  const hours = energy / Math.max(1, rate);
  const minutes = Math.round(hours * 60);
  const cost = energy * selected.price;
  const formatTime = minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : `${minutes} min`;

  function sendCode() {
    if (name.trim() && /^\+?[0-9\s-]{9,15}$/.test(phone.trim())) setOtpSent(true);
  }
  function confirmReservation() {
    if (otp.length >= 4 && name.trim() && phone.trim()) {
      setReserved(true);
      setShowBooking(false);
    }
  }

  return (
    <main className={styles.shell}>
      <header className={styles.nav}>
        <a className={styles.brand} href="/charging" aria-label="Charge Ethiopia home">
          <span className={styles.brandMark}><Zap size={20} fill="currentColor" /></span>
          <span>charge<span className={styles.brandAccent}>ethiopia</span><small>THE NATIONAL EV NETWORK</small></span>
        </a>
        <nav className={mobileMenu ? styles.navLinksOpen : styles.navLinks}>
          <a className={styles.activeLink} href="#stations">Find a station</a>
          <a href="#how">How it works</a>
          <a href="#calculator">Charging calculator</a>
          <a href="#partners">For station partners</a>
        </nav>
        <div className={styles.navActions}>
          <button className={styles.loginBtn} onClick={() => setShowBooking(true)}>Sign in</button>
          <button className={styles.primaryBtn} onClick={() => setShowBooking(true)}>Get started <ArrowRight size={15}/></button>
          <button className={styles.menuBtn} onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation"><Menu/></button>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}><span className={styles.liveDot}/> THE FUTURE OF DRIVING, CONNECTED</div>
          <h1>Power your journey.<br/><em>Anywhere in Ethiopia.</em></h1>
          <p>Find available charging bays, reserve your place, and know your charging cost before you plug in.</p>
          <div className={styles.heroActions}>
            <a href="#stations" className={styles.primaryBtn}>Explore live stations <ArrowRight size={16}/></a>
            <a href="#how" className={styles.textBtn}>See how it works <ArrowDownUp size={16}/></a>
          </div>
          <div className={styles.heroStats}>
            <div><strong>05</strong><span>Demo locations</span></div>
            <div><strong>44</strong><span>Charging bays</span></div>
            <div><strong>04</strong><span>Cities covered</span></div>
          </div>
          <p className={styles.demoNote}>Interactive prototype · Station availability shown is sample data</p>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.orbit orbitOne}/><div className={styles.orbit orbitTwo}/>
          <div className={styles.heroGlow}/>
          <div className={styles.heroCar}>
            <img src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=85" alt="Electric vehicle charging at a modern charging station"/>
          </div>
          <div className={styles.floatingCard + " " + styles.cardTop}><span className={styles.floatIcon}><Activity size={17}/></span><span><b>Network status</b><small>Demo network online</small></span><i/></div>
          <div className={styles.floatingCard + " " + styles.cardBottom}><span className={styles.batteryIcon}><BatteryCharging size={19}/></span><span><b>Charge with confidence</b><small>Know before you go</small></span></div>
          <div className={styles.heroTag}>ETHIOPIA <span>·</span> ELECTRIC MOBILITY</div>
        </div>
      </section>

      <section className={styles.networkStrip}>
        <div><span className={styles.liveDot}/> NETWORK OVERVIEW <small>Illustrative demo network</small></div>
        <div><strong>44</strong><span>Total bays</span></div>
        <div><strong>18</strong><span>Available now</span></div>
        <div><strong>26</strong><span>Occupied</span></div>
        <div><strong>04</strong><span>Connected cities</span></div>
      </section>

      <section className={styles.stationSection} id="stations">
        <div className={styles.sectionHeading}>
          <div><div className={styles.eyebrow}>CHARGING, MADE SIMPLE</div><h2>Find your next <em>charge.</em></h2><p>Explore charging points and check bay availability before you arrive.</p></div>
          <div className={styles.mapLegend}><span><i className={styles.greenDot}/> Available</span><span><i className={styles.orangeDot}/> Full / busy</span></div>
        </div>
        <div className={styles.finder}>
          <div className={styles.mapPanel}>
            <div className={styles.mapTop}><span><MapPin size={16}/> ETHIOPIA NETWORK MAP</span><span className={styles.mapLive}><i/> DEMO LIVE VIEW</span></div>
            <div className={styles.mapCanvas}>
              <div className={styles.mapGrid}/>
              <svg className={styles.ethiopiaOutline} viewBox="0 0 440 420" aria-label="Stylized map outline of Ethiopia"><path d="M70 85 L130 45 L195 62 L238 38 L305 68 L350 115 L330 165 L370 205 L340 260 L295 278 L275 340 L220 365 L178 330 L125 345 L100 295 L55 265 L72 215 L42 175 Z" /></svg>
              <div className={styles.mapLabel labelAddis}>ADDIS ABABA</div><div className={styles.mapLabel labelAdama}>ADAMA</div><div className={styles.mapLabel labelHawassa}>HAWASSA</div><div className={styles.mapLabel labelBahir}>BAHIR DAR</div>
              {stations.map((s, i) => <button key={s.id} onClick={() => setSelectedId(s.id)} className={`${styles.mapPin} ${s.id === selectedId ? styles.pinSelected : ""} ${s.occupied === s.total ? styles.pinBusy : ""} ${[styles.pinA,styles.pinB,styles.pinC,styles.pinD,styles.pinE][i]}`} aria-label={s.name}><MapPin size={16} fill="currentColor"/></button>)}
              <div className={styles.mapScale}>SCHEMATIC MAP · NOT FOR NAVIGATION</div>
            </div>
            <div className={styles.mapFooter}><span><Crosshair size={15}/> Coverage across Ethiopia</span><button onClick={() => {setCity("All Ethiopia");setQuery("");}}>View all locations <ArrowRight size={14}/></button></div>
          </div>
          <div className={styles.stationList}>
            <div className={styles.listHeader}><div><h3>Charging stations</h3><p>{filtered.length} locations in view</p></div><span className={styles.filterIcon}><Filter size={17}/></span></div>
            <label className={styles.searchBox}><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search city or station..."/></label>
            <div className={styles.citySelect}><MapPin size={15}/><select value={city} onChange={e=>setCity(e.target.value)}><option>All Ethiopia</option><option>Addis Ababa</option><option>Adama</option><option>Hawassa</option><option>Bahir Dar</option></select><ChevronDown size={15}/></div>
            <div className={styles.stationCards}>
              {filtered.map(s => <button key={s.id} onClick={()=>setSelectedId(s.id)} className={`${styles.stationCard} ${selectedId===s.id?styles.stationSelected:""}`}>
                <div className={styles.stationCardTop}><span className={styles.stationGlyph}><PlugZap size={19}/></span><span className={s.occupied===s.total?styles.fullStatus:styles.availableStatus}><i/>{s.occupied===s.total?"All bays occupied":"Bays available"}</span></div>
                <b>{s.name}</b><small><MapPin size={12}/>{s.area} · {s.distance}</small>
                <div className={styles.occupancy}><div className={styles.occupancyBar}><i style={{width:`${s.occupied/s.total*100}%`}}/></div><span>{s.total-s.occupied}/{s.total} free</span></div>
              </button>)}
              {filtered.length===0&&<div className={styles.noResults}>No stations match this search. Try another city.</div>}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.detailsSection}>
        <div className={styles.detailsIntro}><div className={styles.eyebrow}>STATION DETAILS</div><h2>See the space.<br/><em>Choose your bay.</em></h2><p>Get a clear picture of the selected station before making a reservation.</p><div className={styles.selectedStation}><MapPin size={17}/><span><b>{selected.name}</b><small>{selected.area}, {selected.city}</small></span></div><a className={styles.directionsLink} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.name+" "+selected.city+" Ethiopia")}`} target="_blank" rel="noreferrer"><Navigation size={15}/> Get directions <ArrowRight size={14}/></a></div>
        <div className={styles.bayPanel}>
          <div className={styles.bayHeader}><div><span className={styles.eyebrow}>LIVE BAY OVERVIEW · DEMO DATA</span><h3>{selected.total} charging bays</h3></div><span className={styles.availabilityPill}><i/>{free} available</span></div>
          <div className={styles.bayGrid}>{Array.from({length:selected.total},(_,i)=><button key={i} onClick={()=>i>=free?undefined:setShowBooking(true)} disabled={i>=free} className={`${styles.bay} ${i<free?styles.bayFree:styles.bayOccupied}`}><span>{i<free?<PlugZap size={19}/>:<CarFront size={20}/>}</span><b>B{i+1}</b><small>{i<free?"Available":"Occupied"}</small></button>)}</div>
          <div className={styles.bayFooter}><span><i className={styles.greenDot}/> Available</span><span><i className={styles.orangeDot}/> Occupied</span><span><i className={styles.greyDot}/> Offline (not shown)</span></div>
        </div>
      </section>

      <section className={styles.calculatorSection} id="calculator">
        <div className={styles.calculatorCopy}><div className={styles.eyebrow}>PLAN YOUR CHARGE</div><h2>Know your cost<br/>before you <em>plug in.</em></h2><p>Choose your vehicle and charging speed. Get an estimate of the energy, time and cost to reach your target battery level.</p><div className={styles.calculatorTrust}><ShieldCheck size={19}/><span>Transparent estimates. No surprises.</span></div></div>
        <div className={styles.calcCard}>
          <div className={styles.calcTitle}><span><Gauge size={18}/></span><div><b>Charging estimator</b><small>Estimate for {selected.name}</small></div><span className={styles.demoTag}>DEMO</span></div>
          <label className={styles.fieldLabel}>YOUR VEHICLE</label><div className={styles.selectField}><CarFront size={17}/><select value={vehicle} onChange={e=>setVehicle(e.target.value)}>{vehicles.map(v=><option key={v.name}>{v.name}</option>)}</select><ChevronDown size={16}/></div>
          <div className={styles.batteryInputs}><div><label className={styles.fieldLabel}>CURRENT BATTERY</label><div className={styles.numberField}><input type="number" min="0" max="99" value={battery} onChange={e=>setBattery(Math.min(99,Math.max(0,Number(e.target.value))))}/><span>%</span></div></div><div className={styles.targetArrow}><ArrowRight size={17}/></div><div><label className={styles.fieldLabel}>TARGET BATTERY</label><div className={styles.numberField}><input type="number" min="1" max="100" value={target} onChange={e=>setTarget(Math.min(100,Math.max(battery,Number(e.target.value))))}/><span>%</span></div></div></div>
          <div className={styles.fieldLabel}>CHARGING SPEED</div><div className={styles.speedChoices}><button className={charger==="Fast"?styles.speedActive:""} onClick={()=>setCharger("Fast")}><Zap size={18}/><b>Fast charge</b><small>Up to {selected.fast} kW</small></button><button className={charger==="Slow"?styles.speedActive:""} onClick={()=>setCharger("Slow")}><PlugZap size={18}/><b>Slow charge</b><small>Up to {selected.slow} kW</small></button></div>
          <div className={styles.estimateBox}><div className={styles.estimateHead}>YOUR CHARGING ESTIMATE <span>APPROXIMATE</span></div><div className={styles.estimateMain}><div><small>Estimated total</small><strong>{Math.round(cost).toLocaleString("en-US")} <i>ETB</i></strong></div><div><small>Time to target</small><strong>{formatTime}</strong></div></div><div className={styles.estimateMeta}><span>Energy required <b>{energy.toFixed(1)} kWh</b></span><span>Rate <b>{selected.price.toFixed(2)} ETB/kWh</b></span></div></div>
          <button className={styles.reserveBtn} onClick={()=>setShowBooking(true)} disabled={free===0}>Reserve a charging bay <ArrowRight size={17}/></button>
          <p className={styles.disclaimer}><CircleHelp size={13}/> Estimate only. Actual time and cost depend on vehicle limits, charger output and operator tariff.</p>
        </div>
      </section>

      <section className={styles.stepsSection} id="how"><div className={styles.eyebrow}>A BETTER WAY TO CHARGE</div><h2>From search to charge.<br/><em>Four simple steps.</em></h2><div className={styles.stepsGrid}>{[{n:"01",icon:<Search/>,title:"Find a station",desc:"Explore the national map and discover nearby charging points."},{n:"02",icon:<Activity/>,title:"Check availability",desc:"See occupied and available bays before you set off."},{n:"03",icon:<BatteryCharging/>,title:"Plan your charge",desc:"Select your vehicle and charging speed to estimate time and cost."},{n:"04",icon:<Smartphone/>,title:"Reserve & pay",desc:"Verify your phone, reserve a bay and continue to payment."}].map(step=><div className={styles.step} key={step.n}><span className={styles.stepNumber}>{step.n}</span><div className={styles.stepIcon}>{step.icon}</div><h3>{step.title}</h3><p>{step.desc}</p></div>)}</div></section>

      <section className={styles.partnerSection} id="partners"><div><div className={styles.eyebrow}>GROW THE NETWORK</div><h2>Operate a charging station?<br/><em>Connect with Ethiopia.</em></h2><p>Bring your charging points online, publish bay availability and help EV drivers find you.</p></div><a href="mailto:partners@chargeethiopia.example" className={styles.partnerBtn}>Become a station partner <ArrowRight size={16}/></a></section>
      <footer className={styles.footer}><a className={styles.brand} href="/charging"><span className={styles.brandMark}><Zap size={18} fill="currentColor"/></span><span>charge<span className={styles.brandAccent}>ethiopia</span><small>THE NATIONAL EV NETWORK</small></span></a><span>Building a connected electric future.</span><span>© 2027 Charge Ethiopia · Prototype</span></footer>

      {showBooking&&<div className={styles.modalBackdrop} onClick={()=>setShowBooking(false)}><div className={styles.modal} onClick={e=>e.stopPropagation()}><button className={styles.modalClose} onClick={()=>setShowBooking(false)}>×</button>{reserved?<><div className={styles.modalIcon}><Check/></div><h2>Reservation request saved</h2><p>Your demo reservation is ready. Live SMS and payment services must be connected before real bookings can be confirmed.</p><button className={styles.reserveBtn} onClick={()=>{setReserved(false);setShowBooking(false)}}>Done</button></>:<><div className={styles.eyebrow}>YOUR CHARGING RESERVATION</div><h2>Let's get you <em>connected.</em></h2><p className={styles.modalSub}>Create a verified customer profile to continue with your reservation.</p><label className={styles.fieldLabel}>FULL NAME</label><input className={styles.modalInput} value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your full name"/><label className={styles.fieldLabel}>PHONE NUMBER</label><input className={styles.modalInput} value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+251 9XX XXX XXX" type="tel"/>{otpSent&&<><label className={styles.fieldLabel}>VERIFICATION CODE</label><input className={styles.modalInput} value={otp} onChange={e=>setOtp(e.target.value)} placeholder="Enter demo code (any 4 digits)" inputMode="numeric"/></>}<button className={styles.reserveBtn} onClick={otpSent?confirmReservation:sendCode}>{otpSent?"Verify & continue":"Send verification code"} <ArrowRight size={16}/></button><p className={styles.disclaimer}><ShieldCheck size={13}/> Prototype only: no SMS is sent and no Telebirr payment is processed.</p></>}</div></div>}
    </main>
  );
}
