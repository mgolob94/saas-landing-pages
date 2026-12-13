import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quotewise: is your contractor's quote fair?",
  description:
    "Upload a home-improvement quote and get a line-by-line breakdown, a fair local price range, red flags and the questions to ask before you sign.",
  openGraph: {
    title: "Quotewise: is this quote fair?",
    description:
      "Know if a contractor quote is fair before you sign. Line-by-line breakdown, local price ranges and red flags in minutes.",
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
