import Link from "next/link";
import { ArrowRight, ArrowUpRight, BatteryCharging, CarFront, Building2, ShieldCheck } from "lucide-react";
import { PageShell } from "../components/page-shell";

const featuredHomes = [
  { id:"HP-RES-021", name:"Garden-view city apartment", place:"Bishoftu · Lakeside neighbourhood", detail:"2 bedrooms · 112 m²", price:"ETB 24,500 / month", image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1500&q=90", alt:"Contemporary home with warm natural materials and landscaped surroundings" },
  { id:"HP-RES-022", name:"Contemporary family residence", place:"Bishoftu · Lakeside area", detail:"3 bedrooms · 148 m²", price:"ETB 38,500 / month", image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1500&q=90", alt:"Modern family house with a clean architectural facade" },
  { id:"HP-RES-025", name:"Executive two-bedroom home", place:"Bishoftu · Quiet residential area", detail:"2 bedrooms · 105 m²", price:"ETB 31,000 / month", image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=90", alt:"Bright premium residential interior with refined finishes" }
];

export default function HomePage() {
  return <PageShell>
    <main className="minimal-home">
      <section className="minimal-hero">
        <div className="minimal-hero-copy">
          <span className="minimal-eyebrow">HARAMBEE PROPERTY <i/> SPACE · MOBILITY · SERVICES</span>
          <h1>Find a place<br/><em>to call yours.</em></h1>
          <p>Thoughtfully presented spaces for living, working and doing business — with useful services to make everyday life easier.</p>
          <div className="minimal-actions">
            <Link className="minimal-primary" href="/properties">Explore properties <ArrowRight size={16}/></Link>
            <Link className="minimal-secondary" href="/services">Discover our services <ArrowUpRight size={15}/></Link>
          </div>
          <div className="minimal-trust"><ShieldCheck size={16}/><span>A simpler way to explore property and everyday services.</span></div>
        </div>
        <div className="minimal-hero-image">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=92" alt="Modern contemporary house surrounded by a landscaped garden"/>
          <span className="minimal-image-caption">A PLACE FOR WHAT'S NEXT <b>01 / 03</b></span>
        </div>
      </section>

      <section className="minimal-featured">
        <div className="minimal-section-head">
          <div><span className="minimal-eyebrow">A PLACE TO BEGIN</span><h2>Spaces worth<br/><em>coming home to.</em></h2></div>
          <div className="minimal-section-aside"><p>Explore a considered selection of homes and spaces. Clear details help you compare before you enquire.</p><Link href="/properties">View all properties <ArrowRight size={15}/></Link></div>
        </div>
        <div className="minimal-property-grid">
          {featuredHomes.map((home,index)=><Link className="minimal-property-card" href={`/property-demo/${home.id}`} key={home.id}>
            <div className="minimal-property-image"><img src={home.image} alt={home.alt} loading="lazy"/><span>0{index+1}</span></div>
            <div className="minimal-property-info"><div><h3>{home.name}</h3><p>{home.place}</p></div><ArrowUpRight size={18}/></div>
            <div className="minimal-property-meta"><span>{home.detail}</span><b>{home.price}</b></div>
          </Link>)}
        </div>
        <p className="minimal-disclaimer">Illustrative sample listings and prices. Availability, measurements and terms must be verified before any commitment.</p>
      </section>

      <section className="minimal-services">
        <div><span className="minimal-eyebrow">MORE THAN PROPERTY</span><h2>Everything you need,<br/><em>in one place.</em></h2></div>
        <div className="minimal-service-list">
          <Link href="/services/ev-charging"><span className="minimal-service-icon"><BatteryCharging size={19}/></span><span><b>EV charging</b><small>Charging information and journey planning</small></span><ArrowUpRight size={18}/></Link>
          <Link href="/services/car-wash"><span className="minimal-service-icon"><CarFront size={19}/></span><span><b>Car wash & detailing</b><small>Vehicle care, packages and estimates</small></span><ArrowUpRight size={18}/></Link>
          <Link href="/services/property-management"><span className="minimal-service-icon"><Building2 size={19}/></span><span><b>Property management</b><small>Organised property and tenancy services</small></span><ArrowUpRight size={18}/></Link>
        </div>
      </section>

      <section className="minimal-bottom">
        <div><span className="minimal-eyebrow">A CLEARER WAY FORWARD</span><h2>Your next move<br/><em>starts here.</em></h2><p>Browse available spaces or sign in to manage your account and services.</p></div>
        <div className="minimal-bottom-actions"><Link className="minimal-primary" href="/properties">Find your space <ArrowRight size={16}/></Link><Link className="minimal-secondary" href="/login">Sign in to your account <ArrowUpRight size={15}/></Link></div>
      </section>
      <footer className="minimal-footer"><b>HARAMBEE PROPERTY</b><span>AN INDEPENDENT DIGITAL PLATFORM</span><Link href="/workspace?demo=employee">Employee workspace <ArrowUpRight size={13}/></Link></footer>
    </main>
  </PageShell>;
}
