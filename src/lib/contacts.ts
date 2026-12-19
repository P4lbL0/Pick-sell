import { cache } from 'react'
import { supabase } from '@/lib/supabase'
import { isPlatform, normalizeContact, type Platform } from '@/components/common/PlatformIcon'

export interface ContactBoutique {
  platform: Platform
  url: string
}

// Ordre d'affichage : les moyens de répondre d'abord, les réseaux ensuite
const ORDRE: Platform[] = ['email', 'whatsapp', 'instagram', 'tiktok', 'vinted']

/** Contacts de l'horlogerie gérés dans l'admin (table contacts), une entrée par plateforme. */
export const getContactsBoutique = cache(async (): Promise<ContactBoutique[]> => {
  const { data, error } = await supabase.from('contacts').select('platform, url, universe')
  if (error) {
    console.error('[contacts]', error.message)
    return []
  }
  const tous = (data ?? [])
    .map(normalizeContact)
    .filter((c): c is typeof c & { platform: Platform } => !!c.url && isPlatform(c.platform))
  const horlogerie = tous.filter(c => c.universe === 'horlogerie')
  const liste = horlogerie.length > 0 ? horlogerie : tous
  const uniques = [...new Map(liste.map(c => [c.platform, { platform: c.platform, url: c.url }])).values()]
  return uniques.sort((a, b) => ORDRE.indexOf(a.platform) - ORDRE.indexOf(b.platform))
})
