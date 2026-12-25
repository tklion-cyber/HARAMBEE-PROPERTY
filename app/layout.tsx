import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Harambee Property | Spaces, Services & Places", template: "%s | Harambee Property" },
  description: "Discover rental spaces, property services, EV charging locations and car-wash places through Harambee Property.",
  metadataBase: new URL("https://tklion-cyber.github.io/HARAMBEE-PROPERTY/"),
  openGraph: { title: "Harambee Property", description: "Spaces, services and places in one connected platform.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}