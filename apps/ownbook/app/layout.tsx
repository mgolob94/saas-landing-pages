import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ownbook: online booking for stylists and barbers, with zero commission",
  description:
    "Simple booking, deposits and reminders for independent stylists, barbers and beauty pros. One flat monthly price, no new-client fees, and your clients stay yours.",
  openGraph: {
    title: "Ownbook: your clients, your bookings, zero commission",
    description:
      "Booking app for independent beauty pros. Flat price, no marketplace fees, no competitor ads to your clients, payouts on time.",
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
