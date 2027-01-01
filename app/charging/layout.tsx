import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Charge Ethiopia | National EV Charging Network",
  description: "Discover electric vehicle charging stations, check charging bay availability and estimate charging time and cost across Ethiopia.",
  openGraph: {
    title: "Charge Ethiopia — Power your journey",
    description: "Find charging stations, check bay availability and plan your EV charge across Ethiopia.",
    type: "website"
  }
};

export default function ChargingLayout({children}:{children:React.ReactNode}) {
  return children;
}
