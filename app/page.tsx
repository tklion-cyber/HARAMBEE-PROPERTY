import Link from "next/link";
import { ArrowRight, ArrowUpRight, BatteryCharging, Building2, CarFront, CircleDot, Clock3, PlugZap, ShieldCheck, Waves, Zap } from "lucide-react";
import { PageShell } from "../components/page-shell";

const destinations = [
  { n: "01", icon: Building2, title: "Property marketplace", text: "Apartments, offices, shops and spaces for rent or sale.", href: "/services/rentals", action: "Explore properties" },
  { n: "02", icon: PlugZap, title: "EV charging", text: "Find a charging port, check session progress and plan your stop.", href: "/services/ev-charging", action: "Explore charging" },
  { n: "03", icon: Waves, title: "Car wash & detailing", text: "Compare vehicle-care services, queue information and booking options.", href: "/services/car-wash", action: "Explore car wash" },
];

export default function HomePage() {
 return <PageShell>
  <section className="home-hero home-hero-future">
   <div className="home-hero-copy"><span className="eyebrow-line"><i/> HARAMBEE PROPERTIES <b>·</b> ONE CONNECTED ECOSYSTEM</span>
    <h1>Places move<br/><em>life forward.</em></h1>
    <p>Discover spaces. Power your journey. Care for your vehicle. One intelligent destination for property and everyday services.</p>
    <div className="home-hero-actions"><Link className="public-btn-primary" href="/services/rentals">Explore the platform <ArrowRight size={16}/></Link><Link className="public-text-link" href="/properties">Browse properties <ArrowUpRight size={15}/></Link></div>
    <div className="hero-note"><ShieldCheck size={17}/><span><b>Harambe University platform</b><small>University-managed spaces and services, brought together in one trusted place.</small></span></div>
   </div>
   <div className="home-hero-visual future-visual" aria-label="Animated architectural city illustration">
    <div className="future-grid-plane"/><div className="hero-visual-orbit orbit-one"/><div className="hero-visual-orbit orbit-two"/>
    <div className="future-city"><div className="city-tower tower-a"><i/><i/><i/><i/><i/><i/></div><div className="city-tower tower-b"><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="city-tower tower-c"><i/><i/><i/><i/><i/><i/></div><div className="city-house"><span/><i/><i/><i/></div></div>
    <div className="future-signal signal-a"><Zap size={14}/> CONNECTED PLACES</div><div className="future-signal signal-b"><CircleDot size={13}/> LIVE-READY SERVICES</div>
    <div className="future-scanline"/><span className="visual-caption">H / PLACE · MOBILITY · CARE</span>
   </div>
   <div className="home-hero-bottom"><span>DISCOVER · CONNECT · MANAGE</span><span>01 — HARAMBEE PROPERTIES</span></div>
  </section>
  <section className="home-highlights section-wrap"><div className="section-intro"><div><span className="section-kicker">01 / A CONNECTED ECOSYSTEM</span><h2>One platform.<br/><em>More ways forward.</em></h2></div><p>From finding the right space to charging an electric vehicle or booking vehicle care, move between essential services through one clear digital experience.</p></div>
   <div className="highlight-grid"><article className="highlight-item"><Building2 size={22}/><h3>Find your space</h3><p>Explore residential, commercial and professional properties.</p></article><article className="highlight-item"><BatteryCharging size={22}/><h3>Power your journey</h3><p>Understand charger availability, session progress and energy use.</p></article><article className="highlight-item"><CarFront size={22}/><h3>Care for your vehicle</h3><p>Compare services, check waiting times and request a slot.</p></article></div>
  </section>
  <section className="home-services section-wrap"><div className="section-topline"><span className="section-kicker">02 / EXPLORE THE SERVICES</span><Link href="/services">All services <ArrowUpRight size={14}/></Link></div><div className="section-intro compact"><div><h2>Designed around<br/><em>real-world movement.</em></h2></div><p>Choose a service to see the information, tools and next steps available through the platform.</p></div>
   <div className="future-destination-grid">{destinations.map(d=><article className="future-destination" key={d.n}><div className="destination-top"><span>{d.n} / SERVICE</span><d.icon size={22}/></div><h3>{d.title}</h3><p>{d.text}</p><Link href={d.href}>{d.action} <ArrowUpRight size={14}/></Link></article>)}</div>
  </section>
  <section className="home-purpose section-wrap"><div className="purpose-copy"><span className="section-kicker">03 / COMPANY OPERATIONS</span><h2>Every detail.<br/><em>In one workspace.</em></h2><p>A dedicated employee environment for property records, rental agreements, payment monitoring, service operations, financial reporting and team coordination.</p><div className="home-demo-actions"><Link className="public-btn-outline" href="/customer?demo=client">Explore client demo <ArrowRight size={15}/></Link><Link className="public-btn-outline" href="/workspace?demo=employee">Explore employee demo <ArrowRight size={15}/></Link><Link className="public-text-link" href="/login">Secure staff / customer sign in</Link></div></div><div className="future-ops-list"><div><Building2/><span><b>Property & agreements</b><small>Inventory, tenants, occupancy and renewals</small></span><ArrowUpRight/></div><div><WalletIcon/><span><b>Finance & payments</b><small>Collections, service revenue and reconciliation</small></span><ArrowUpRight/></div><div><Clock3/><span><b>Service operations</b><small>Charging sessions, wash queue and employee tasks</small></span><ArrowUpRight/></div></div></section>
  <section className="home-cta"><span className="section-kicker">04 / START YOUR JOURNEY</span><h2>One destination.<br/><em>Everyday made clearer.</em></h2><p>Discover university-managed spaces and everyday services.</p><div className="home-cta-actions"><Link className="public-btn-primary" href="/properties">Browse properties <ArrowRight size={16}/></Link><Link className="public-btn-outline" href="/customer?demo=client">Client demo</Link><Link className="public-btn-outline" href="/workspace?demo=employee">Employee demo</Link><Link className="public-btn-outline" href="/owner">Owner command demo</Link><Link className="public-btn-outline" href="/demos">Compare system demos</Link></div><span className="cta-coordinate">HARAMBEE PROPERTIES · PLACE · POSSIBILITY</span></section>
 </PageShell>;
}

function WalletIcon() { return <span className="wallet-glyph">ETB</span>; }
