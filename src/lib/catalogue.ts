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
