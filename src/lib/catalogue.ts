import { cache } from 'react'
import { supabase } from '@/lib/supabase'
import type { Product } from '@/lib/types'
import { getProduct } from '@/lib/products'
import { CATEGORIES_BOUTIQUE, categorieDuProduit, type CategorieBoutique } from '@/lib/boutique'

/** Champs utiles aux listes (cartes produit, vignettes). */
export type ProduitCarte = Pick<Product, 'id' | 'title' | 'price' | 'category' | 'stock' | 'image_url' | 'short_description'>

const CHAMPS_CARTE = 'id, title, price, category, stock, image_url, short_description'

/** Produits en stock d'une catégorie, les plus récents d'abord. */
export const getProduitsCategorie = cache(async (categorie: Product['category']): Promise<ProduitCarte[]> => {
  const { data, error } = await supabase
    .from('products')
    .select(CHAMPS_CARTE)
    .eq('universe', 'horlogerie')
    .eq('category', categorie)
    .gt('stock', 0)
    .order('created_at', { ascending: false })
  if (error) {
    console.error('[catalogue] produits de la catégorie', categorie, error.message)
    return []
  }
  return (data ?? []) as ProduitCarte[]
})

/** Nombre de produits en stock par catégorie (onglets de la collection). */
export const getNombresParCategorie = cache(async (): Promise<Record<string, number>> => {
  const { data, error } = await supabase
    .from('products')
    .select('category')
    .eq('universe', 'horlogerie')
    .gt('stock', 0)
  const nombres: Record<string, number> = {}
  if (error) return nombres
  for (const p of data ?? []) nombres[p.category] = (nombres[p.category] ?? 0) + 1
  return nombres
})

export interface VignettesAccueil {
  /** Une photo par catégorie, pour les cartes de l'univers Collection. */
  categories: { categorie: CategorieBoutique; image: string | null }[]
  /** Une montre de la collection Ssæa et des pièces, pour l'univers Création. */
  montre: ProduitCarte | null
  pieces: ProduitCarte[]
}

export const getVignettesAccueil = cache(async (): Promise<VignettesAccueil> => {
  const { data } = await supabase
    .from('products')
    .select(CHAMPS_CARTE)
    .eq('universe', 'horlogerie')
    .gt('stock', 0)
    .not('image_url', 'is', null)
    .neq('image_url', '')
    .order('created_at', { ascending: false })
    .limit(80)
  const produits = (data ?? []) as ProduitCarte[]
  const parCategorie = (c: Product['category']) => produits.filter(p => p.category === c)

  return {
    categories: CATEGORIES_BOUTIQUE.map(categorie => ({
      categorie,
      image: parCategorie(categorie.categorie)[0]?.image_url ?? null,
    })),
    montre: parCategorie('seiko-mod')[0] ?? null,
    pieces: parCategorie('accessories').slice(0, 4),
  }
})

/** Un produit vendu sur la boutique (horlogerie, dans une des trois catégories), vendu ou non. */
export const getProduitBoutique = cache(async (id: string): Promise<{ produit: Product; categorie: CategorieBoutique } | null> => {
  const produit = await getProduct('horlogerie', id)
  const categorie = produit && categorieDuProduit(produit.category)
  return produit && categorie ? { produit, categorie } : null
})

/** Produits du panier : relus en base à chaque affichage (prix et stock à jour). */
export async function getProduitsParIds(ids: string[]): Promise<ProduitCarte[]> {
  if (!ids.length) return []
  const { data, error } = await supabase
    .from('products')
    .select(CHAMPS_CARTE)
    .eq('universe', 'horlogerie')
    .in('category', CATEGORIES_BOUTIQUE.map(c => c.categorie))
    .in('id', ids)
  if (error) {
    console.error('[catalogue] produits du panier', error.message)
    return []
  }
  return (data ?? []) as ProduitCarte[]
}

export interface VisuelsAtelier {
  /** Une montre de la collection Ssæa, au centre de la composition Création. */
  montre: ProduitCarte | null
  /** Jusqu'à six pièces en stock, chacune avec un nom générique (Cadran, Mouvement…). */
  pieces: { nom: string; produit: ProduitCarte }[]
  /** Une photo de mouvement pour la bannière Services. */
  atelier: ProduitCarte | null
}

// Nom affiché sous chaque pièce : générique, pour ne pas reprendre les titres de la base
const TYPES_PIECE: [RegExp, string][] = [
  [/cadran/i, 'Cadran'],
  [/mouvement/i, 'Mouvement'],
  [/bo[iî]tier/i, 'Boîtier'],
  [/bracelet/i, 'Bracelet'],
  [/rotor/i, 'Rotor'],
  [/disque/i, 'Disque de date'],
  [/balancier/i, 'Balancier'],
]

/** Photos des pièces détachées en stock, pour les pages Création et Services. */
export const getVisuelsAtelier = cache(async (): Promise<VisuelsAtelier> => {
  const { data } = await supabase
    .from('products')
    .select(CHAMPS_CARTE)
    .eq('universe', 'horlogerie')
    .in('category', ['accessories', 'seiko-mod'])
    .gt('stock', 0)
    .not('image_url', 'is', null)
    .neq('image_url', '')
    .order('created_at', { ascending: false })
    .limit(60)
  const produits = (data ?? []) as ProduitCarte[]
  const accessoires = produits.filter(p => p.category === 'accessories')

  // Une pièce de chaque type tant que possible, dans l'ordre de TYPES_PIECE
  const pieces: VisuelsAtelier['pieces'] = []
  const pris = new Set<string>()
  for (const [motif, nom] of TYPES_PIECE) {
    const p = accessoires.find(a => !pris.has(a.id) && motif.test(a.title))
    if (p && pieces.length < 6) {
      pieces.push({ nom, produit: p })
      pris.add(p.id)
    }
  }

  return {
    montre: produits.find(p => p.category === 'seiko-mod') ?? null,
    pieces,
    atelier: accessoires.find(a => /mouvement/i.test(a.title)) ?? accessoires[0] ?? null,
  }
})
