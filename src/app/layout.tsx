import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Pick Sell — Montres Seiko MOD, vintage et sur-mesure",
  description: "Montres Seiko MOD exclusives, pièces vintage restaurées, réparation et création sur-mesure. Devis en ligne, achat sécurisé via Vinted.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Pick Sell",
    images: [{ url: "/og-horlogerie.jpg", width: 1200, height: 630, alt: "Montre Seiko MOD cadran noir, lunette cannelée" }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: '/icon.jpeg',
    apple: '/icon.jpeg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
