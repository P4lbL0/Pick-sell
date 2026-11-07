import type { MetadataRoute } from 'next'
import { supabase } from '@/lib/supabase'
import { INFORMATIQUE_VISIBLE, SITE_URL } from '@/lib/site'

export const revalidate = 3600

const PAGES_HORLOGERIE = ['', '/services', '/services/repair', '/services/custom']
const PAGES_INFORMATIQUE = ['', '/services', '/services/repair', '/services/buyback']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const univers = INFORMATIQUE_VISIBLE ? ['horlogerie', 'informatique'] : ['horlogerie']

  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/contact`, changeFrequency: 'monthly', priority: 0.5 },
    ...PAGES_HORLOGERIE.map(p => ({ url: `${SITE_URL}/horlogerie${p}`, changeFrequency: 'weekly' as const, priority: p ? 0.6 : 0.9 })),
    ...(INFORMATIQUE_VISIBLE
      ? PAGES_INFORMATIQUE.map(p => ({ url: `${SITE_URL}/informatique${p}`, changeFrequency: 'weekly' as const, priority: p ? 0.5 : 0.7 }))
      : []),
  ]

  const { data } = await supabase
    .from('products')
    .select('id, universe, created_at')
    .in('universe', univers)
    .order('created_at', { ascending: false })

  const produits: MetadataRoute.Sitemap = (data ?? []).map(p => ({
    url: `${SITE_URL}/${p.universe}/products/${p.id}`,
    lastModified: p.created_at ? new Date(p.created_at) : undefined,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  return [...pages, ...produits]
}
