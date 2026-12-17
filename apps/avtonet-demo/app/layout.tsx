import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "avto4.0 | Rabljena in nova vozila (demo)", template: "%s | avto4.0 demo" },
  description: "Demo koncept prenovljenega oglasnika za vozila. Vsi oglasi so izmišljeni.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#133780" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sl">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
