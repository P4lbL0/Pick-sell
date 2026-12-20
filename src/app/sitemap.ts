import type { MetadataRoute } from 'next'
import { supabase } from '@/lib/supabase'
import { CATEGORIES_BOUTIQUE, lienProduit } from '@/lib/boutique'
import { CATALOGUE_DEMO } from '@/lib/configurateur/catalogue'
import { SITE_URL } from '@/lib/site'

export const revalidate = 3600

const PAGES: { chemin: string; priorite: number; frequence: 'weekly' | 'monthly' | 'yearly' }[] = [
  { chemin: '/', priorite: 1, frequence: 'weekly' },
  ...CATEGORIES_BOUTIQUE.map(c => ({ chemin: `/collection/${c.slug}`, priorite: 0.9, frequence: 'weekly' as const })),
  { chemin: '/creation', priorite: 0.8, frequence: 'monthly' },
  // Le configurateur reste hors des moteurs tant que son catalogue est une démo
  ...(CATALOGUE_DEMO ? [] : [{ chemin: '/creation/configurateur', priorite: 0.6, frequence: 'monthly' as const }]),
  { chemin: '/services', priorite: 0.8, frequence: 'monthly' },
  { chemin: '/contact', priorite: 0.5, frequence: 'monthly' },
  { chemin: '/livraison-et-retours', priorite: 0.4, frequence: 'yearly' },
  { chemin: '/conditions-de-vente', priorite: 0.2, frequence: 'yearly' },
  { chemin: '/mentions-legales', priorite: 0.2, frequence: 'yearly' },
  { chemin: '/confidentialite', priorite: 0.2, frequence: 'yearly' },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = PAGES.map(p => ({
    url: `${SITE_URL}${p.chemin}`,
    changeFrequency: p.frequence,
    priority: p.priorite,
  }))

  // Fiches des trois catégories de la boutique (les produits informatique restent en base, hors site)
  const { data } = await supabase
    .from('products')
    .select('id, created_at')
    .eq('universe', 'horlogerie')
    .in('category', CATEGORIES_BOUTIQUE.map(c => c.categorie))
    .order('created_at', { ascending: false })

  const produits: MetadataRoute.Sitemap = (data ?? []).map(p => ({
    url: `${SITE_URL}${lienProduit(p.id)}`,
    lastModified: p.created_at ? new Date(p.created_at) : undefined,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  return [...pages, ...produits]
}
