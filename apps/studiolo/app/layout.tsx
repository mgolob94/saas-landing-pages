import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studiolo: class booking and memberships for small studios, no contract",
  description:
    "Simple booking, class passes and memberships for yoga, pilates and fitness studios with up to 5 instructors. Month to month, no annual contract, your data always exportable.",
  openGraph: {
    title: "Studiolo: studio software without the lock-in",
    description:
      "Class schedule, bookings, memberships and payments for small studios. Month to month, a fair flat price and a real human on support.",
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
