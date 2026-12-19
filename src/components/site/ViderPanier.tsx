'use client'

import { useEffect } from 'react'
import { viderPanier } from '@/lib/panier'

/** Vide le panier une fois la commande enregistrée (page de confirmation). */
export function ViderPanier() {
  useEffect(() => {
    viderPanier()
  }, [])
  return null
}
