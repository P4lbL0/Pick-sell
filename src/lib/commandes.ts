import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { CATEGORIES_BOUTIQUE } from '@/lib/boutique'

export interface LigneDemandee {
  id: string
  quantite: number
}

export interface ArticlePrepare {
  product_id: number
  titre: string
  /** Prix unitaire en centimes (relu en base, jamais celui du navigateur) */
  centimes: number
  quantite: number
  image: string | null
}

export type Preparation =
  | { ok: true; articles: ArticlePrepare[]; sousTotalCentimes: number }
  | { ok: false; erreur: string }

export const QUANTITE_MAX = 20

/** Vérifie et normalise les lignes envoyées par le navigateur (identifiants, quantités, doublons). */
export function lireLignes(valeur: unknown): LigneDemandee[] | null {
  if (!Array.isArray(valeur) || valeur.length === 0 || valeur.length > QUANTITE_MAX) return null
  const parId = new Map<string, number>()
  for (const l of valeur) {
    const id = typeof l?.id === 'string' ? l.id : String(l?.id ?? '')
    const quantite = Number(l?.quantite)
    if (!/^\d{1,12}$/.test(id) || !Number.isInteger(quantite) || quantite < 1 || quantite > QUANTITE_MAX) return null
    parId.set(id, Math.min((parId.get(id) ?? 0) + quantite, QUANTITE_MAX))
  }
  return [...parId].map(([id, quantite]) => ({ id, quantite }))
}

/**
 * Relit prix et stock en base pour chaque ligne du panier.
 * Refuse la commande si un article n'existe plus ou n'est plus disponible dans la quantité demandée.
 */
export async function preparerCommande(lignes: LigneDemandee[]): Promise<Preparation> {
  const { data, error } = await getSupabaseAdmin()
    .from('products')
    .select('id, title, price, stock, image_url')
    .eq('universe', 'horlogerie')
    .in('category', CATEGORIES_BOUTIQUE.map(c => c.categorie))
    .in('id', lignes.map(l => l.id))
  if (error) {
    console.error('[commandes] lecture des produits', error.message)
    return { ok: false, erreur: 'Le panier n’a pas pu être vérifié. Réessayez dans un instant.' }
  }

  const produits = new Map((data ?? []).map(p => [String(p.id), p]))
  const articles: ArticlePrepare[] = []
  for (const l of lignes) {
    const p = produits.get(l.id)
    if (!p || (p.stock ?? 0) < 1) {
      return { ok: false, erreur: `${p ? `« ${p.title} »` : 'Un article de votre panier'} n’est plus disponible. Retirez-le pour continuer.` }
    }
    if (p.stock < l.quantite) {
      return { ok: false, erreur: `Il ne reste que ${p.stock} exemplaire${p.stock > 1 ? 's' : ''} de « ${p.title} ».` }
    }
    articles.push({
      product_id: Number(p.id),
      titre: p.title,
      centimes: Math.round(Number(p.price) * 100),
      quantite: l.quantite,
      image: p.image_url?.trim() || null,
    })
  }
  const sousTotalCentimes = articles.reduce((t, a) => t + a.centimes * a.quantite, 0)
  return { ok: true, articles, sousTotalCentimes }
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function emailValide(email: unknown): email is string {
  return typeof email === 'string' && email.length <= 254 && EMAIL.test(email)
}

/** Texte libre court : espaces nettoyés, longueur bornée, vide → null. */
export function texteCourt(valeur: unknown, max: number): string | null {
  if (typeof valeur !== 'string') return null
  const propre = valeur.replace(/\s+/g, ' ').trim().slice(0, max)
  return propre || null
}
