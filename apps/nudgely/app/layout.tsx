import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nudgely: automatic follow-ups for quotes and unpaid invoices",
  description:
    "For small service businesses. Nudgely follows up on every quote and overdue invoice by email and SMS, on a schedule you set, so you win more jobs and get paid faster.",
  openGraph: {
    title: "Nudgely: stop chasing quotes and invoices by hand",
    description:
      "Polite, automatic follow-ups for quotes and overdue invoices. Works with the tools you already use. Built for trades and home-service businesses.",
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
