import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fairvet: is your vet estimate fair?",
  description:
    "Upload your pet's vet estimate and see each line explained, a typical price range for your area, what's urgent versus optional, and the questions to ask your vet.",
  openGraph: {
    title: "Fairvet: understand your vet estimate",
    description:
      "A $1,800 dental estimate and no idea if it's normal? Fairvet explains every line, shows typical local prices and what can safely wait.",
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
