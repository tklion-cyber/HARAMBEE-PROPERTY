import Link from "next/link";
import { ArrowRight, ArrowUpRight, BatteryCharging, CarFront, Building2, House, KeyRound, ShieldCheck, Store, BriefcaseBusiness, MapPin } from "lucide-react";
import { PageShell } from "../components/page-shell";

const featuredHomes = [
  { id:"HP-RES-021", name:"Garden-view city apartment", place:"Bishoftu · Lakeside neighbourhood", detail:"2 bedrooms · 112 m²", price:"ETB 24,500 / month", image:"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=90", alt:"Photorealistic contemporary residential property with landscaped garden" },
  { id:"HP-RES-022", name:"Contemporary family residence", place:"Bishoftu · Lakeside area", detail:"3 bedrooms · 148 m²", price:"ETB 38,500 / month", image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=90", alt:"Modern detached family house with realistic exterior architecture" },
  { id:"HP-RES-025", name:"Executive two-bedroom home", place:"Bishoftu · Quiet residential area", detail:"2 bedrooms · 105 m²", price:"ETB 31,000 / month", image:"https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=90", alt:"Modern residential building with natural landscaping" },
  { id:"HP-RES-026", name:"Modern urban residence", place:"Adama · Central district", detail:"3 bedrooms · 156 m²", price:"ETB 42,000 / month", image:"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=90", alt:"High quality modern residential interior with daylight and realistic materials" }
];

const quickLinks = [
  { title:"Find a home", text:"Apartments and houses for rent or sale.", href:"/properties", icon:House },
  { title:"Explore rentals", text:"Browse rental options and leasing details.", href:"/services/rentals", icon:KeyRound },
  { title:"Commercial spaces", text:"Offices, shops and business properties.", href:"/properties", icon:BriefcaseBusiness },
  { title:"Property management", text:"Property operations and tenancy support.", href:"/services/property-management", icon:Building2 }
];

export default function HomePage() {
  return <PageShell>
    <main className="minimal-home">
      <section className="minimal-hero">
        <div className="minimal-hero-copy">
          <span className="minimal-eyebrow">HARAMBEE PROPERTY <i/> SPACE · MOBILITY · SERVICES</span>
          <h1>Find a place<br/><em>to call yours.</em></h1>
          <p>Discover homes, workspaces and essential services in one clear, easy-to-use place. Explore the details, compare your options and take the next step with confidence.</p>
          <div className="minimal-actions">
            <Link className="minimal-primary" href="/properties">Explore properties <ArrowRight size={16}/></Link>
            <Link className="minimal-secondary" href="/services">Explore all services <ArrowUpRight size={15}/></Link><Link className="minimal-secondary" href="/demos">See how it works <ArrowUpRight size={15}/></Link>
          </div>
          <div className="minimal-trust"><ShieldCheck size={16}/><span>Clear property information. A simpler way to move forward.</span></div>
        </div>
        <div className="minimal-hero-gallery" aria-label="Featured architecture and residential buildings">
          <Link href="/properties" className="minimal-gallery-main"><img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=92" alt="Contemporary multi-level residential house with landscaped frontage"/><span>DISCOVER YOUR NEXT ADDRESS</span></Link>
          <Link href="/properties" className="minimal-gallery-tile"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=90" alt="Modern residential architecture with warm natural finishes"/></Link>
          <Link href="/properties" className="minimal-gallery-tile"><img src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=90" alt="Contemporary house exterior with landscaped garden"/></Link>
          <Link href="/properties" className="minimal-gallery-tile"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=90" alt="Bright modern residential interior"/></Link>
        </div>
      </section>

      <section className="minimal-quick">
        <div className="minimal-quick-heading"><span className="minimal-eyebrow">START WITH WHAT YOU NEED</span><h2>Make your next move<br/><em>with a clear direction.</em></h2></div>
        <div className="minimal-quick-grid">
          {quickLinks.map((item)=>{const Icon=item.icon;return <Link href={item.href} className="minimal-quick-card" key={item.title}><span className="minimal-quick-icon"><Icon size={19}/></span><span><b>{item.title}</b><small>{item.text}</small></span><ArrowUpRight size={17}/></Link>;})}
        </div>
      </section>

      <section className="minimal-featured">
        <div className="minimal-section-head">
          <div><span className="minimal-eyebrow">FEATURED SPACES</span><h2>Spaces worth<br/><em>coming home to.</em></h2></div>
          <div className="minimal-section-aside"><p>Explore a considered selection of homes and spaces. Open any listing to see its details, layout and sample costs.</p><Link href="/properties">View all properties <ArrowRight size={15}/></Link></div>
        </div>
        <div className="minimal-property-grid">
          {featuredHomes.map((home,index)=><Link className="minimal-property-card" href={`/property-demo/${home.id}`} key={home.id}>
            <div className="minimal-property-image"><img src={home.image} alt={home.alt} loading="lazy"/><span>0{index+1}</span></div>
            <div className="minimal-property-info"><div><h3>{home.name}</h3><p><MapPin size={11}/>{home.place}</p></div><ArrowUpRight size={18}/></div>
            <div className="minimal-property-meta"><span>{home.detail}</span><b>{home.price}</b></div>
          </Link>)}
        </div>
        <div className="minimal-featured-action"><p>Looking for something different? Browse the complete property directory.</p><Link className="minimal-primary" href="/properties">Browse all properties <ArrowRight size={15}/></Link></div>
        <p className="minimal-disclaimer">Illustrative sample listings and prices. Availability, measurements and terms must be verified before any commitment.</p>
      </section>

      <section className="minimal-services">
        <div><span className="minimal-eyebrow">MORE THAN PROPERTY</span><h2>Useful services.<br/><em>One destination.</em></h2><p className="minimal-services-intro">Explore the additional services available through HARAMBEE PROPERTY.</p><Link className="minimal-text-link" href="/services">See all services <ArrowRight size={15}/></Link></div>
        <div className="minimal-service-list">
          <Link href="/services/ev-charging"><span className="minimal-service-icon"><BatteryCharging size={19}/></span><span><b>EV charging</b><small>Charging information, estimates and locations</small></span><ArrowUpRight size={18}/></Link>
          <Link href="/services/car-wash"><span className="minimal-service-icon"><CarFront size={19}/></span><span><b>Car wash & detailing</b><small>Vehicle care packages and cost estimates</small></span><ArrowUpRight size={18}/></Link>
          <Link href="/services/property-management"><span className="minimal-service-icon"><Building2 size={19}/></span><span><b>Property management</b><small>Organised property and tenancy services</small></span><ArrowUpRight size={18}/></Link>
          <Link href="/services/rentals"><span className="minimal-service-icon"><KeyRound size={19}/></span><span><b>Rental services</b><small>Explore spaces and rental information</small></span><ArrowUpRight size={18}/></Link>
        </div>
      </section>

      <section className="minimal-bottom">
        <div><span className="minimal-eyebrow">READY WHEN YOU ARE</span><h2>Your next move<br/><em>starts here.</em></h2><p>Find a property, get in touch with our team or access your account.</p></div>
        <div className="minimal-bottom-actions"><Link className="minimal-primary" href="/properties">Find your space <ArrowRight size={16}/></Link><Link className="minimal-secondary" href="/contact">Talk to our team <ArrowUpRight size={15}/></Link><Link className="minimal-secondary" href="/login">Sign in to your account <ArrowUpRight size={15}/></Link></div>
      </section>
      <footer className="minimal-footer"><b>HARAMBEE PROPERTY</b><span>AN INDEPENDENT DIGITAL PLATFORM</span><nav><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/login">Sign in</Link><Link href="/workspace?demo=employee">Employee workspace</Link></nav></footer>
    </main>
  </PageShell>;
}
