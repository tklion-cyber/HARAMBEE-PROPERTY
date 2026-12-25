import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { MotionReveal } from "./motion-reveal";

export function PageShell({ children }: { children: ReactNode }) {
  return <div className="public-site"><div className="public-grain"/><SiteHeader/><main><MotionReveal>{children}</MotionReveal></main><SiteFooter/></div>;
}
