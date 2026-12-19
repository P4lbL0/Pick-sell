/** Adresse publique du site (liens absolus : sitemap, partage, Google). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'https://pick-sell.vercel.app'
).replace(/\/$/, '')

/**
 * L'univers Informatique est masqué (décision du 2026-11-07, un seul produit en ligne) :
 * ses pages restent accessibles par leur adresse, mais ne sont plus liées depuis le site
 * ni listées dans le sitemap. Repasser à true pour le réafficher.
 */
export const INFORMATIQUE_VISIBLE = false

/** Clé de session : animation d'arrivée (logo) déjà vue. */
export const CLE_INTRO = 'ssaea-intro'
