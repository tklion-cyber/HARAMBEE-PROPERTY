import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function PageShell({ children }: { children: ReactNode }) {
  return <div className="public-site"><div className="public-grain"/><SiteHeader/><main>{children}</main><SiteFooter/></div>;
}
