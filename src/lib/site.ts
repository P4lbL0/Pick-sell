/** Adresse publique du site (liens absolus : sitemap, partage, Google). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'https://pick-sell.vercel.app'
).replace(/\/$/, '')

/** Clé de session : animation d'arrivée (logo) déjà vue. */
export const CLE_INTRO = 'ssaea-intro'
