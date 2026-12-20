import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Pas de SVG dans l'optimiseur d'images (faille Next.js 2026 sur les SVG) : les icônes sont en ligne
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Uniquement les images du stockage Supabase (évite un proxy d'images ouvert)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  // Adresses de l'ancien site Pick Sell (refonte Ssæa Paris, 2026-12) : les liens partagés et
  // les résultats Google mènent à la bonne page. Les paramètres (ex. ?c= du configurateur) suivent.
  redirects() {
    return [
      { source: '/horlogerie', destination: '/collection/ssaea', permanent: true },
      { source: '/horlogerie/products/:id', destination: '/produit/:id', permanent: true },
      { source: '/horlogerie/configurateur', destination: '/creation/configurateur', permanent: true },
      { source: '/horlogerie/services/custom', destination: '/creation', permanent: true },
      { source: '/horlogerie/services/:rest*', destination: '/services', permanent: true },
      { source: '/horlogerie/:rest*', destination: '/collection/ssaea', permanent: true },
      // Informatique : temporaire, à faire pointer vers le futur petit site Pick Sell quand il existera
      { source: '/informatique/:rest*', destination: '/', permanent: false },
    ]
  },
};

export default nextConfig;
