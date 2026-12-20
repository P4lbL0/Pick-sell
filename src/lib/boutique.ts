import type { IconName } from '@/components/common/Icon'
import type { Product, StatutCommande } from '@/lib/types'

/**
 * Les trois catégories de la collection (refonte Ssæa Paris, 2026-12).
 * `categorie` est la valeur en base (inchangée), `slug` l'adresse publique.
 */
export const CATEGORIES_BOUTIQUE = [
  {
    slug: 'ssaea',
    categorie: 'seiko-mod',
    titre: 'Notre collection Ssæa',
    accroche: 'Nos propres modèles, conçus et montés par Ssæa.',
    intro: 'Nos propres modèles, conçus et montés par Ssæa. Mouvements automatiques ou quartz, en petite série.',
  },
  {
    slug: 'montres-diverses',
    categorie: 'diverse',
    titre: 'Montres diverses',
    accroche: 'Vintage et occasion, choisies et vérifiées une à une.',
    intro: 'Vintage et occasion, choisies et vérifiées une à une avant la mise en vente.',
  },
  {
    slug: 'pieces-et-accessoires',
    categorie: 'accessories',
    titre: 'Pièces et accessoires',
    accroche: 'Cadrans, mouvements, bracelets et pièces détachées.',
    intro: 'Cadrans, mouvements, bracelets et pièces détachées, pour vos projets ou vos réparations.',
  },
] as const satisfies readonly { slug: string; categorie: Product['category']; titre: string; accroche: string; intro: string }[]

export type CategorieBoutique = (typeof CATEGORIES_BOUTIQUE)[number]

export function categorieParSlug(slug: string): CategorieBoutique | undefined {
  return CATEGORIES_BOUTIQUE.find(c => c.slug === slug)
}

export function categorieDuProduit(categorie: Product['category']): CategorieBoutique | undefined {
  return CATEGORIES_BOUTIQUE.find(c => c.categorie === categorie)
}

/** Libellé de chaque catégorie en base, pour l'admin (les catégories informatique viennent de l'ancien site). */
export const LIBELLES_CATEGORIE: Record<Product['category'], string> = {
  'seiko-mod': 'Notre collection Ssæa',
  diverse: 'Montres diverses',
  accessories: 'Pièces et accessoires',
  computer: 'Ordinateurs (ancien site)',
  'computer-accessories': 'Accessoires informatique (ancien site)',
}

/** Libellé de disponibilité affiché sur les cartes et les fiches. */
export function etatStock(stock: number): string {
  if (stock <= 0) return 'Vendu'
  return stock === 1 ? 'Pièce unique' : 'En stock'
}

/**
 * Modes de livraison (décision du 2026-12-19).
 * Le tarif Colissimo reste à fixer par la boutique : tant qu'il vaut null,
 * il s'affiche « à confirmer » et la commande en Colissimo ne peut pas être payée.
 */
export const TARIF_COLISSIMO: number | null = null

export const MODES_LIVRAISON = [
  {
    id: 'colissimo',
    titre: 'Colissimo suivi',
    texte: 'Livraison à domicile partout en France, avec numéro de suivi.',
    recap: 'Livraison Colissimo',
    prix: TARIF_COLISSIMO,
  },
  {
    id: 'main-propre',
    titre: 'Remise en main propre',
    texte: 'En Île-de-France, sur rendez-vous fixé avec vous après la commande.',
    recap: 'Remise en main propre',
    prix: 0,
  },
] as const satisfies readonly { id: string; titre: string; texte: string; recap: string; prix: number | null }[]

export type ModeLivraison = (typeof MODES_LIVRAISON)[number]['id']

/** Adresse publique d'une fiche produit. */
export function lienProduit(id: string | number): string {
  return `/produit/${id}`
}

/**
 * Liste type des interventions de l'atelier (décision du 2026-12-19 : la boutique corrige).
 * Tous les prix sont « sur devis » tant que la boutique n'a pas fixé de tarifs.
 */
export const SERVICES_ATELIER: { cle: string; titre: string; texte: string; icone: IconName }[] = [
  { cle: 'revision', titre: 'Révision complète', texte: 'Démontage, nettoyage, huilage et réglage du mouvement.', icone: 'wrench' },
  { cle: 'pile', titre: 'Changement de pile', texte: 'Pile neuve, joint vérifié et contrôle du fonctionnement.', icone: 'battery' },
  { cle: 'verre', titre: 'Remplacement de verre', texte: 'Verre minéral ou saphir, selon le modèle.', icone: 'verre' },
  { cle: 'polissage', titre: 'Polissage', texte: 'Boîtier et bracelet, finition brossée ou polie.', icone: 'sparkle' },
  { cle: 'etancheite', titre: "Contrôle d'étanchéité", texte: 'Test du boîtier et remplacement des joints si besoin.', icone: 'goutte' },
  { cle: 'mise-a-taille', titre: 'Mise à taille du bracelet', texte: 'Retrait ou ajout de maillons, réglage de la boucle.', icone: 'maillons' },
  { cle: 'bracelet', titre: 'Remplacement de bracelet', texte: 'Cuir, acier, caoutchouc ou NATO, avec pose.', icone: 'bracelet' },
  { cle: 'reglage', titre: 'Réglage de la marche', texte: 'Votre montre avance ou retarde : mesure et réglage.', icone: 'clock' },
]

/** Libellés des statuts de commande (admin et espace client). */
export const STATUTS_COMMANDE: Record<StatutCommande, string> = {
  demande: 'Demande à traiter',
  attente_paiement: 'En attente de paiement',
  payee: 'Payée',
  a_verifier: 'Payée, stock à vérifier',
  expediee: 'Expédiée',
  remise: 'Remise en main propre',
  annulee: 'Annulée',
}

/** Espace client (lien de connexion par email) : activé au lancement, une fois l'envoi d'emails branché. */
export const COMPTES_CLIENTS_ACTIFS = process.env.NEXT_PUBLIC_COMPTES_CLIENTS === '1'
