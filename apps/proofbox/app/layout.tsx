import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Proofbox: every receipt, warranty and return deadline, found for you",
  description:
    "Proofbox pulls receipts from your inbox, tracks warranties and return windows, keeps serial numbers safe and reminds you before you lose money.",
  openGraph: {
    title: "Proofbox: never lose a receipt or warranty again",
    description:
      "Your purchases, receipts, warranties, serial numbers and return deadlines in one place, filled in automatically from your inbox.",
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
