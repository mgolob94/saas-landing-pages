import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mowline: simple software for lawn care and landscaping crews",
  description:
    "Recurring visits, routes, quotes and invoices for lawn care and landscaping businesses with 1 to 15 people. Any payment processor, month to month, cancel in one click.",
  openGraph: {
    title: "Mowline: run your lawn care business without the lock-in",
    description:
      "Seasonal contracts, daily routes and quote-to-invoice in one simple app. Use your own payment processor and leave any time with your data.",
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
