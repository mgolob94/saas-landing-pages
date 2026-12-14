import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kidbridge: calm, reliable co-parenting communication",
  description:
    "Messaging, calendar and shared expenses for separated parents. Records you can export for court, notifications that actually arrive, and a fair price for both parents.",
  openGraph: {
    title: "Kidbridge: co-parenting that just works",
    description:
      "Tired of paying for a co-parenting app that freezes and loses messages? Kidbridge keeps a reliable, court-ready record for a fair price.",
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
