import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fairlet: simple, honest software for small landlords",
  description:
    "Leases, rent collection, maintenance and move-in/move-out photo reports for landlords with 1 to 10 units. One flat price, no hidden fees for your tenants.",
  openGraph: {
    title: "Fairlet: fair software for small landlords and their tenants",
    description:
      "Rent collection without surprise tenant fees, maintenance that gets handled, and photo reports that settle deposit disputes.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
