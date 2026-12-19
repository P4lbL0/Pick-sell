import type { Metadata } from "next";
import { Bodoni_Moda, Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/site";

// Polices chargées une seule fois ici, pour tout le site (et l'admin)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ssæa Paris — Horlogerie, créations et atelier",
  description: "Nos propres créations, des montres choisies une à une, des pièces détachées, et un atelier pour réparer et entretenir la vôtre.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Ssæa Paris",
    images: [{ url: "/og-horlogerie.jpg", width: 1200, height: 630, alt: "Montre Ssæa, cadran noir, lunette cannelée" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-intro est posé avant l'affichage par le script de app/(site)/layout.tsx
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${bodoni.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
