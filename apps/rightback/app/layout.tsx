import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rightback: get your money back from bad purchases, deposits and charges",
  description:
    "Rightback turns a consumer dispute into a step-by-step case: the evidence you need, the deadlines that matter, and ready-to-send letters and chargeback requests.",
  openGraph: {
    title: "Rightback: get your money back",
    description:
      "Wrong item delivered? Deposit withheld? A charge you don't recognise? Rightback builds your case and tells you exactly what to send, and when.",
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
