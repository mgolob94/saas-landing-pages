import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frajtonarica: nauči se diatonično harmoniko (demo)",
  description:
    "Interaktivna diatonična harmonika B-Es-As v brskalniku: gumbi s stiskom in potegom, basi in valček za vajo korak za korakom.",
  openGraph: {
    title: "Frajtonarica: nauči se diatonično harmoniko",
    description: "Zaigraj prvi valček na virtualni frajtonarici. Deluje na telefonu in računalniku.",
    type: "website",
    locale: "sl_SI",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7f1d1d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sl">
      <body>{children}</body>
    </html>
  );
}
