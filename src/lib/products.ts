import { cache } from 'react'
import { supabase } from '@/lib/supabase'
import type { Product } from '@/lib/types'

type Universe = Product['universe']

/** Un produit d'un univers donné (partagé entre la page et ses métadonnées). */
export const getProduct = cache(async (universe: Universe, id: string): Promise<Product | null> => {
  if (!/^\d+$/.test(id)) return null
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .eq('universe', universe)
      .single()
    if (error || !data) return null
    return data as Product
  } catch {
    return null
  }
})
