import type { Metadata } from "next";
import "./globals.css";
import "./holographic.css";
import { ConnectionHub } from "../components/connection-hub";

export const metadata: Metadata = {
  title: { default: "HARAMBEE PROPERTIES | Property & Services", template: "%s | HARAMBEE PROPERTIES" },
  description: "Explore trusted rental and sale properties, property management and convenient services with HARAMBEE PROPERTIES.",
  metadataBase: new URL("https://tklion-cyber.github.io/HARAMBEE-PROPERTY/"),
  openGraph: { title: "HARAMBEE PROPERTIES", description: "Property, mobility and everyday services in one trusted platform.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<ConnectionHub/></body></html>;
}