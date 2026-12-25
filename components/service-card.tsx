import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

export function ServiceCard({ number, title, description, href, icon: Icon, tag }: {
  number: string; title: string; description: string; href: string; icon: LucideIcon; tag: string;
}) {
  return <article className="service-tile">
    <div className="service-tile-top"><span>{number} / SERVICE</span><Icon size={22}/></div>
    <div className="service-tile-icon"><Icon size={25}/></div>
    <span className="service-tile-tag">{tag}</span>
    <h3>{title}</h3><p>{description}</p>
    <Link href={href}>Explore service <ArrowUpRight size={15}/></Link>
  </article>;
}
