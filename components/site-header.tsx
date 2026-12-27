import Link from "next/link";
import { ArrowUpRight, Menu, UserRound, BriefcaseBusiness } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/properties", label: "Properties" },
  { href: "/demos", label: "Demo hub" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },

];

export function SiteHeader() {
  return <header className="public-header">
    <Link className="public-brand" href="/" aria-label="HARAMBEE PROPERTIES home">
      <span className="public-brand-mark">H<span>✳</span></span>
      <span><b>HARAMBEE</b><small>PROPERTIES</small></span>
    </Link>
    <nav className="public-nav" aria-label="Main navigation">
      {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
    </nav>
    <div className="public-header-actions">
      <Link className="public-staff-link" href="/customer?demo=client"><UserRound size={14}/> Client demo</Link><Link className="public-staff-link" href="/workspace?demo=employee"><BriefcaseBusiness size={14}/> Employee demo</Link><Link className="public-staff-link" href="/login">Sign in <ArrowUpRight size={14}/></Link>
      <details className="public-mobile-menu">
        <summary aria-label="Open navigation"><Menu size={20}/></summary>
        <div>{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}<Link href="/customer?demo=client">Client demo</Link><Link href="/workspace?demo=employee">Employee demo</Link><Link href="/login">Sign in</Link></div>
      </details>
    </div>
  </header>;
}
