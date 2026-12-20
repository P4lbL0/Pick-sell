import type { Metadata } from 'next'
import type { Product } from '@/lib/types'
import { formatPrice } from '@/utils/constants'
import { resume } from '@/lib/texte'
import { lienProduit } from '@/lib/boutique'

/** Titre, description et photo de partage (WhatsApp, Instagram, Google) d'une fiche produit ; `adresse` remplace l'URL canonique par défaut. */
export function productMetadata(product: Product | null, marque: string, adresse?: string): Metadata {
  if (!product) return { title: `Produit introuvable — ${marque}` }

  const title = `${product.title.trim()} — ${formatPrice(product.price)} | ${marque}`
  const description = resume(product.short_description || product.long_description) || product.title
  const image = product.image_url?.trim()
  const url = adresse ?? lienProduit(product.id)

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title,
      description,
      url,
      images: image ? [{ url: image, alt: product.title }] : undefined,
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description },
  }
}
