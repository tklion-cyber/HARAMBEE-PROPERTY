import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harambee Property | University Property Portal",
  description: "Property discovery and management platform for Harambe University."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}