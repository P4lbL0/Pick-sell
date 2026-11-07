'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/types'
import { formatPrice, PLACEHOLDER_IMAGE } from '@/utils/constants'
import { getCategoryLabel } from '@/lib/product-helpers'
import { track } from '@/lib/track'

interface ProductCardProps {
  product: Product
  universe: 'horlogerie' | 'informatique'
}

export function ProductCard({ product, universe }: ProductCardProps) {
  const imageUrl = product.image_url?.trim() || PLACEHOLDER_IMAGE

  const handleClick = () => {
    track({
      event_type: 'view_product',
      product_id: product.id,
      universe,
      metadata: { title: product.title, category: product.category, from: 'card' },
    })
  }

  return (
    <Link href={`/${universe}/products/${product.id}`} onClick={handleClick} className="block">
      <div className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
        {/* Photo */}
        <div className="relative w-full aspect-square bg-gray-100 overflow-hidden">
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Stock */}
          <div className="absolute top-3 right-3">
            {product.stock > 0 ? (
              <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Stock : {product.stock}
              </span>
            ) : (
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Rupture
              </span>
            )}
          </div>
        </div>

        {/* Contenu */}
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 mb-1">
            {product.title}
          </h3>

          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {product.short_description}
          </p>

          <div className="flex justify-between items-center gap-2">
            <span className="text-xl font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
              {getCategoryLabel(product.category)}
            </span>
          </div>

          {/* Toute la carte est un lien : pas de vrai bouton imbriqué dedans */}
          <span className="mt-4 block w-full bg-gray-900 text-white py-2 rounded-md font-medium text-center group-hover:bg-gray-800 transition">
            Voir détails
          </span>
        </div>
      </div>
    </Link>
  )
}
