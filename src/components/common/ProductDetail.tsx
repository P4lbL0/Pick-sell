import Image from 'next/image'
import Link from 'next/link'
import type { Product, ProductColor } from '@/lib/types'
import { formatPrice, PLACEHOLDER_IMAGE } from '@/utils/constants'
import { getCategoryLabel } from '@/lib/product-helpers'
import { SITE_URL } from '@/lib/site'
import { resume } from '@/lib/texte'
import { ProductColors } from '@/components/common/ProductColors'
import { TrackPageView } from '@/components/common/TrackPageView'
import { VintedButton } from '@/components/common/VintedButton'
import { ServiceLink } from '@/components/common/ServiceLink'
import { TexteRiche } from '@/components/common/TexteRiche'
import { Icon } from '@/components/common/Icon'

const THEME = {
  horlogerie: {
    nom: 'Horlogerie',
    fil: 'bg-amber-50 border-amber-100',
    filActif: 'text-amber-700',
    filHover: 'hover:text-amber-700',
    tag: 'bg-amber-100 text-amber-800',
    reparation: 'bg-amber-50 text-amber-800 hover:bg-amber-100 border-amber-200',
    lien: 'text-amber-700',
  },
  informatique: {
    nom: 'Informatique',
    fil: 'bg-slate-50 border-slate-100',
    filActif: 'text-slate-700',
    filHover: 'hover:text-slate-700',
    tag: 'bg-blue-100 text-blue-800',
    reparation: 'bg-blue-50 text-blue-800 hover:bg-blue-100 border-blue-200',
    lien: 'text-blue-700',
  },
} as const

interface ProductDetailProps {
  product: Product
  colors: ProductColor[]
}

/** Fiche produit, commune aux deux univers. */
export function ProductDetail({ product, colors }: ProductDetailProps) {
  const universe = product.universe
  const t = THEME[universe]
  const id = String(product.id)
  const imageUrl = product.image_url?.trim() || PLACEHOLDER_IMAGE
  const categoryLabel = getCategoryLabel(product.category)
  const enStock = product.stock > 0

  // Données structurées pour Google (prix, disponibilité, photo)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: resume(product.long_description || product.short_description, 500),
    image: product.image_url?.trim() ? [product.image_url.trim()] : undefined,
    category: categoryLabel,
    offers: {
      '@type': 'Offer',
      price: Number(product.price).toFixed(2),
      priceCurrency: 'EUR',
      availability: enStock ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
      url: `${SITE_URL}/${universe}/products/${id}`,
    },
  }

  return (
    <main className="min-h-screen bg-white">
      <TrackPageView universe={universe} productId={id} event="view_product" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Fil d'Ariane */}
      <div className={`border-b ${t.fil}`}>
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-sm text-gray-500">
            <Link href={`/${universe}`} className={`${t.filHover} transition`}>{t.nom}</Link>
            <span aria-hidden="true">/</span>
            <span className={`${t.filActif} font-medium`}>{categoryLabel}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">

          {/* Photo */}
          <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={imageUrl}
              alt={product.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {!enStock && (
              <div className="absolute inset-0 bg-gray-900/60 flex items-center justify-center">
                <span className="bg-white text-gray-900 font-bold px-6 py-3 rounded-xl text-lg">Rupture de stock</span>
              </div>
            )}
          </div>

          {/* Infos */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${t.tag}`}>{categoryLabel}</span>
              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${enStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {enStock ? `En stock (${product.stock})` : 'Rupture de stock'}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 leading-tight">{product.title}</h1>

            <div className="mb-6 pb-6 border-b border-gray-100">
              <p className="text-4xl font-black text-gray-900">{formatPrice(product.price)}</p>
            </div>

            {colors.length > 0 && <ProductColors colors={colors} />}

            {product.short_description && (
              <TexteRiche texte={product.short_description} className="mb-8 text-gray-600 text-lg" />
            )}

            <div className="space-y-3 mt-auto">
              {enStock && product.vinted_url ? (
                <VintedButton href={product.vinted_url} productId={id} universe={universe} title={product.title} />
              ) : (
                <button disabled className="w-full py-4 rounded-xl font-bold text-lg bg-gray-200 text-gray-500 cursor-not-allowed">
                  Indisponible
                </button>
              )}

              <ServiceLink
                href={`/${universe}/services/repair`}
                universe={universe}
                serviceType="repair"
                productId={id}
                className={`w-full py-3 px-6 rounded-xl font-semibold text-base transition text-center flex items-center justify-center gap-2 border ${t.reparation}`}
              >
                <Icon name="wrench" /> Besoin d&apos;une réparation ?
              </ServiceLink>
            </div>

            <p className="text-center text-gray-500 text-sm mt-6">
              Des questions ? <Link href="/contact" className={`${t.lien} hover:underline font-medium`}>Contactez-nous</Link>
            </p>
          </div>
        </div>

        {product.long_description?.trim() && (
          <div className="mt-16 pt-12 border-t border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Description détaillée</h2>
            <TexteRiche texte={product.long_description} className="max-w-3xl text-lg text-gray-700" />
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-gray-100">
          <Link href={`/${universe}`} className={`inline-flex items-center gap-2 text-gray-500 ${t.filHover} transition font-medium`}>
            <span aria-hidden="true">←</span> Retour à la collection
          </Link>
        </div>
      </div>
    </main>
  )
}
