import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, CarFront, CheckCircle2, MapPin, PlugZap, ShieldCheck, Waves } from "lucide-react";
import { PageShell } from "../components/page-shell";

const highlights = [
 { icon: Building2, title: "Spaces for every purpose", text: "Retail, residential, office and mixed-use spaces in one property portfolio." },
 { icon: PlugZap, title: "EV charging locations", text: "Discover electric-vehicle charging places and the information drivers need." },
 { icon: CarFront, title: "Car wash locations", text: "Find convenient vehicle-care locations and explore available services." },
];
export default function HomePage() {
 return <PageShell>
  <section className="home-hero">
   <div className="home-hero-copy"><span className="eyebrow-line"><i/> HARAMBEE PROPERTY <b>·</b> ONE CONNECTED PLATFORM</span>
    <h1>Space for life.<br/><em>Room for business.</em></h1>
    <p>A connected platform for discovering rental spaces, property services and useful locations—designed to make access clearer and property operations more organised.</p>
    <div className="home-hero-actions"><Link className="public-btn-primary" href="/services">Explore our services <ArrowRight size={16}/></Link><Link className="public-text-link" href="/about">Discover the platform <ArrowUpRight size={15}/></Link></div>
    <div className="hero-note"><ShieldCheck size={17}/><span><b>One organised experience</b><small>Explore spaces and services through one clear destination.</small></span></div>
   </div>
   <div className="home-hero-visual" aria-label="Abstract architectural illustration"><div className="hero-visual-orbit orbit-one"/><div className="hero-visual-orbit orbit-two"/><div className="hero-architecture"><div className="architecture-wing"/><div className="architecture-main"><div className="architecture-roof"/><div className="architecture-windows">{Array.from({length:18},(_,i)=><i key={i}/>)}</div><div className="architecture-door"/></div><div className="architecture-base"/></div><div className="hero-float-card float-left"><Building2 size={17}/><span><small>PROPERTY PORTFOLIO</small><b>Spaces that work</b></span></div><div className="hero-float-card float-right"><PlugZap size={17}/><span><small>CONNECTED SERVICES</small><b>More than property</b></span></div><span className="visual-caption">H / PROPERTY · SERVICE · PLACE</span></div>
   <div className="home-hero-bottom"><span>DISCOVER · CONNECT · MANAGE</span><span>01 — HARAMBEE PROPERTY</span></div>
  </section>
  <section className="home-highlights section-wrap"><div className="section-intro"><div><span className="section-kicker">01 / THE PLATFORM</span><h2>Everything starts<br/><em>with the right place.</em></h2></div><p>From a space to rent to a place to recharge or refresh your vehicle, find the services that fit the way you live and work.</p></div>
   <div className="highlight-grid">{highlights.map((item,i)=><article className="highlight-item" key={item.title}><span>0{i+1}</span><item.icon size={22}/><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
  </section>
  <section className="home-services section-wrap"><div className="section-topline"><span className="section-kicker">02 / WHAT WE DO</span><Link href="/services">All services <ArrowUpRight size={14}/></Link></div><div className="section-intro compact"><div><h2>Useful places.<br/><em>Thoughtful services.</em></h2></div><p>A growing service ecosystem built around property access, everyday convenience and reliable information.</p></div>
   <div className="home-service-grid"><article className="home-service-feature"><div className="feature-art"><div className="feature-building"><i/><i/><i/><i/><i/><i/></div><span>01 / SPACE</span></div><div><span className="section-kicker">RENTAL PROPERTIES</span><h3>Find a space<br/>for your next chapter.</h3><p>Retail shops, homes, offices and more—explore spaces by use, size and location.</p><Link href="/services/rentals">Explore rentals <ArrowUpRight size={14}/></Link></div></article>
    <div className="home-service-stack"><article><div className="mini-service-icon"><PlugZap size={23}/></div><div><span className="section-kicker">EV CHARGING</span><h3>Power your journey.</h3><p>Charging locations and driver-focused information.</p><Link href="/services/ev-charging">Explore charging <ArrowUpRight size={14}/></Link></div></article><article><div className="mini-service-icon"><Waves size={23}/></div><div><span className="section-kicker">CAR WASH</span><h3>Keep moving, refreshed.</h3><p>Vehicle wash locations and service information.</p><Link href="/services/car-wash">Explore car washes <ArrowUpRight size={14}/></Link></div></article></div>
   </div>
  </section>
  <section className="home-purpose section-wrap"><div className="purpose-copy"><span className="section-kicker">03 / BUILT AROUND YOUR NEEDS</span><h2>One destination.<br/><em>Different purposes.</em></h2><p>Whether you are looking for a place to live, a space to open a business, a professional office or an everyday vehicle service, the platform helps you find the right starting point.</p><Link className="public-btn-outline" href="/properties">Explore properties <ArrowRight size={15}/></Link></div><div className="purpose-list">{["Retail shops & commercial spaces","Residential & living areas","Offices & workspaces","Mixed-use and other property types"].map((x,i)=><div key={x}><span>0{i+1}</span><b>{x}</b><CheckCircle2 size={16}/></div>)}</div></section>
  <section className="home-cta"><span className="section-kicker">04 / START HERE</span><h2>Find your place<br/><em>in the bigger picture.</em></h2><p>Explore the services and spaces available through Harambee Property.</p><Link className="public-btn-primary" href="/services">View services <ArrowRight size={16}/></Link><span className="cta-coordinate"><MapPin size={13}/> PROPERTY · PLACE · POSSIBILITY</span></section>
 </PageShell>;
}