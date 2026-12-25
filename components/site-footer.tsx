import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return <footer className="public-footer">
    <Link className="public-brand" href="/"><span className="public-brand-mark">H<span>✳</span></span><span><b>HARAMBEE</b><small>PROPERTY</small></span></Link>
    <p>One connected experience for spaces, services and property operations.</p>
    <div className="public-footer-links"><Link href="/services">Services</Link><Link href="/properties">Properties</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/workspace">Staff workspace <ArrowUpRight size={12}/></Link></div>
    <small className="public-footer-bottom">© {new Date().getFullYear()} HARAMBEE PROPERTY · UNIVERSITY PROPERTY PLATFORM</small>
  </footer>;
}
