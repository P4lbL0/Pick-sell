import Link from 'next/link'
import Image from 'next/image'
import type { ProduitCarte } from '@/lib/catalogue'
import { etatStock, lienProduit } from '@/lib/boutique'
import { formatPrixCourt, PLACEHOLDER_IMAGE } from '@/utils/constants'

/** Carte d'un produit dans une grille de la collection. */
export function CarteProduit({ produit, prioritaire = false }: { produit: ProduitCarte; prioritaire?: boolean }) {
  const detail = produit.short_description?.replace(/\s+/g, ' ').trim()

  return (
    <Link href={lienProduit(produit.id)} className="group block">
      <span className="relative block overflow-hidden rounded-[18px] bg-[#E9E3D8]">
        <span className="relative block aspect-[4/5]">
          <Image
            src={produit.image_url?.trim() || PLACEHOLDER_IMAGE}
            alt={produit.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
            priority={prioritaire}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-ivoire/95 px-2.5 py-1 text-xs font-medium">
          {etatStock(produit.stock)}
        </span>
      </span>
      <span className="block px-1 pt-4">
        <span className="mb-1 block font-display text-[21px] font-medium leading-tight">{produit.title}</span>
        {detail && <span className="mb-2.5 block truncate text-sm text-pierre">{detail}</span>}
        <span className="block font-semibold">{formatPrixCourt(produit.price)}</span>
      </span>
    </Link>
  )
}
