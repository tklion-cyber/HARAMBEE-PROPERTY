import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/customer", label: "My account" },
];

export function SiteHeader() {
  return <header className="public-header">
    <Link className="public-brand" href="/" aria-label="Harambee Property home">
      <span className="public-brand-mark">H<span>✳</span></span>
      <span><b>HARAMBEE</b><small>PROPERTY</small></span>
    </Link>
    <nav className="public-nav" aria-label="Main navigation">
      {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
    </nav>
    <div className="public-header-actions">
      <Link className="public-staff-link" href="/workspace">Management portal <ArrowUpRight size={14}/></Link>
      <details className="public-mobile-menu">
        <summary aria-label="Open navigation"><Menu size={20}/></summary>
        <div>{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}<Link href="/customer">My account</Link><Link href="/workspace">Management portal</Link></div>
      </details>
    </div>
  </header>;
}
