import Link from "next/link";
import { ArrowRight, ArrowUpRight, BatteryCharging, Building2, CarFront, CircleDot, Clock3, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { PageShell } from "../components/page-shell";

const destinations = [
  { n: "01", icon: Building2, title: "Property marketplace", text: "Explore apartments, homes, offices, shops and commercial spaces for rent or sale.", href: "/properties", action: "Explore properties", tag: "FIND YOUR SPACE" },
  { n: "02", icon: BatteryCharging, title: "EV charging", text: "Plan an electric journey with charging guidance, session estimates and location information.", href: "/services/ev-charging", action: "Explore charging", tag: "POWER YOUR DRIVE" },
  { n: "03", icon: CarFront, title: "Car wash & detailing", text: "Discover vehicle-care packages, compare services and estimate your visit.", href: "/services/car-wash", action: "Explore vehicle care", tag: "CARE IN MOTION" },
];

export default function HomePage() {
  return <PageShell>
    <section className="home-hero home-hero-future">
      <div className="home-hero-copy">
        <span className="eyebrow-line"><i/> HARAMBEE PROPERTY <b>·</b> SPACE, MOBILITY & MORE</span>
        <h1>Space to live.<br/><em>Freedom to move.</em></h1>
        <p>Discover places, power your journey and take better care of your vehicle. HARAMBEE PROPERTY brings essential property and mobility services into one seamless digital experience.</p>
        <div className="home-hero-actions">
          <Link className="public-btn-primary" href="/properties">Discover the platform <ArrowRight size={16}/></Link>
          <Link className="public-text-link" href="/services">Explore all services <ArrowUpRight size={15}/></Link>
        </div>
        <div className="hero-note"><ShieldCheck size={18}/><span><b>One independent platform</b><small>Built to make property discovery and everyday services simpler.</small></span></div>
      </div>
      <div className="home-hero-visual future-visual" aria-label="Futuristic architectural city illustration">
        <div className="future-grid-plane"/><div className="hero-visual-orbit orbit-one"/><div className="hero-visual-orbit orbit-two"/>
        <div className="future-city"><div className="city-tower tower-a"><i/><i/><i/><i/><i/><i/></div><div className="city-tower tower-b"><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="city-tower tower-c"><i/><i/><i/><i/><i/><i/></div><div className="city-house"><span/><i/><i/><i/></div></div>
        <div className="future-signal signal-a"><Sparkles size={14}/> SPACES THAT INSPIRE</div><div className="future-signal signal-b"><CircleDot size={13}/> SERVICES IN MOTION</div>
        <div className="future-scanline"/><span className="visual-caption">H / PROPERTY · MOBILITY · LIFESTYLE</span>
      </div>
      <div className="home-hero-bottom"><span>DISCOVER · CONNECT · MOVE</span><span>INDEPENDENT DIGITAL PLATFORM</span></div>
    </section>

    <section className="home-highlights section-wrap">
      <div className="section-intro"><div><span className="section-kicker">01 / A NEW WAY TO CONNECT</span><h2>More than a listing.<br/><em>A better experience.</em></h2></div><p>From the first property search to the next charging stop or vehicle-care visit, find useful information and clear next steps in one connected experience.</p></div>
      <div className="highlight-grid">
        <article className="highlight-item"><Building2 size={23}/><h3>Find your place</h3><p>Browse spaces, compare details and take the next step with confidence.</p></article>
        <article className="highlight-item"><BatteryCharging size={23}/><h3>Keep moving</h3><p>Explore EV charging information and estimate the energy your journey needs.</p></article>
        <article className="highlight-item"><CarFront size={23}/><h3>Stay road-ready</h3><p>Compare vehicle-care options and plan a smarter service visit.</p></article>
      </div>
    </section>

    <section className="home-services section-wrap">
      <div className="section-topline"><span className="section-kicker">02 / EXPLORE HARAMBEE PROPERTY</span><Link href="/services">View every service <ArrowUpRight size={14}/></Link></div>
      <div className="section-intro compact"><div><h2>Designed for the way<br/><em>life moves.</em></h2></div><p>Choose a destination and explore the tools, information and services available.</p></div>
      <div className="future-destination-grid">{destinations.map(d => <article className="future-destination" key={d.n}><div className="destination-top"><span>{d.n} / {d.tag}</span><d.icon size={23}/></div><h3>{d.title}</h3><p>{d.text}</p><Link href={d.href}>{d.action} <ArrowUpRight size={14}/></Link></article>)}</div>
    </section>

    <section className="home-purpose section-wrap">
      <div className="purpose-copy"><span className="section-kicker">03 / A CLEARER WAY TO MANAGE</span><h2>One view.<br/><em>More control.</em></h2><p>For teams and service operators, dedicated workspaces bring property records, agreements, customer accounts, payment tracking and service activity into a more organised workflow.</p><div className="home-demo-actions"><Link className="public-btn-outline" href="/customer?demo=client">Explore customer experience <ArrowRight size={15}/></Link><Link className="public-btn-outline" href="/workspace?demo=employee">Explore operations workspace <ArrowRight size={15}/></Link><Link className="public-text-link" href="/login">Sign in to your account</Link></div></div>
      <div className="future-ops-list"><div><Building2/><span><b>Property & agreements</b><small>Listings, occupancy, tenants and renewals</small></span><ArrowUpRight/></div><div><Wallet/><span><b>Accounts & payments</b><small>Collections, balances and payment history</small></span><ArrowUpRight/></div><div><Clock3/><span><b>Service operations</b><small>Charging activity, vehicle care and team tasks</small></span><ArrowUpRight/></div></div>
    </section>

    <section className="home-cta"><span className="section-kicker">04 / YOUR NEXT STEP STARTS HERE</span><h2>Find your space.<br/><em>Move with possibility.</em></h2><p>Explore HARAMBEE PROPERTY and make your next move with more clarity.</p><div className="home-cta-actions"><Link className="public-btn-primary" href="/properties">Browse properties <ArrowRight size={16}/></Link><Link className="public-btn-outline" href="/services">Explore services</Link><Link className="public-btn-outline" href="/customer?demo=client">Customer demo</Link></div><span className="cta-coordinate">HARAMBEE PROPERTY · AN INDEPENDENT DIGITAL PLATFORM</span></section>
  </PageShell>;
}
