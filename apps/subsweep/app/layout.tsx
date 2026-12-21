import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Subsweep: find and cancel subscriptions without linking your bank",
  description:
    "Upload a bank or card statement, see every recurring charge, and cancel with step-by-step guides. One-time price, no bank connection, no subscription to manage your subscriptions.",
  openGraph: {
    title: "Subsweep: the subscription cleaner that isn't a subscription",
    description:
      "Find every recurring charge from a statement upload, get reminders before trials end, and cancel with clear steps. Pay once.",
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
