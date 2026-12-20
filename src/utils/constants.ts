/**
 * Shared utility functions
 */

export const UNIVERSES = {
  horlogerie: {
    name: 'Horlogerie',
    label: 'Ssæa Montres',
    slug: 'horlogerie',
    color: 'from-amber-900 to-amber-700',
  },
  informatique: {
    name: 'Informatique',
    label: 'Ordinateurs',
    slug: 'informatique',
    color: 'from-slate-900 to-slate-700',
  },
}

/** Image affichée quand un produit n'a pas de photo (fichier dans public/). */
export const PLACEHOLDER_IMAGE = '/images/placeholder.jpg'

export const SERVICES = {
  horlogerie: {
    repair: 'Réparation, Restauration & Révision',
    custom: 'Montre Personnalisée / Sur-mesure',
  },
  informatique: {
    repair: 'Réparation',
    buyback: 'Reprise d\'ordinateur',
  },
}

/**
 * Format currency to EUR
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(price)
}

/** Prix sans centimes quand ils sont nuls (170 €), avec sinon (15,50 €). */
export function formatPrixCourt(price: number): string {
  const entier = Number.isInteger(Number(price))
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: entier ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(price)
}
