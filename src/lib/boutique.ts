import type { IconName } from '@/components/common/Icon'
import type { Product } from '@/lib/types'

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
