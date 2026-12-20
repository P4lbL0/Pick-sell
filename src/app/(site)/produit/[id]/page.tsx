import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { Icon, type IconName } from '@/components/common/Icon'
import { TexteRiche } from '@/components/common/TexteRiche'
import { TrackPageView } from '@/components/common/TrackPageView'
import { AchatProduit } from '@/components/site/AchatProduit'
import { getProduitBoutique } from '@/lib/catalogue'
import { etatStock, lienProduit, TARIF_COLISSIMO } from '@/lib/boutique'
import { productMetadata } from '@/lib/product-metadata'
import { SITE_URL } from '@/lib/site'
import { resume } from '@/lib/texte'
import { formatPrixCourt, PLACEHOLDER_IMAGE } from '@/utils/constants'

export const revalidate = 60

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const trouve = await getProduitBoutique(id)
  return productMetadata(trouve?.produit ?? null, 'Ssæa Paris', lienProduit(id))
}

const colissimo = TARIF_COLISSIMO === null ? 'prix fixe' : `prix fixe : ${formatPrixCourt(TARIF_COLISSIMO)}`

const GARANTIES: { icone: IconName; contenu: ReactNode }[] = [
  { icone: 'camion', contenu: <><strong className="font-semibold">Colissimo suivi</strong>, {colissimo}</> },
  { icone: 'repere', contenu: <><strong className="font-semibold">Remise en main propre</strong> en Île-de-France, sur rendez-vous</> },
  { icone: 'carte', contenu: <><strong className="font-semibold">Paiement par carte</strong>, sécurisé avec Stripe</> },
  { icone: 'retour', contenu: <><strong className="font-semibold">14 jours</strong> pour changer d’avis</> },
]

function Volet({ titre, ouvert = false, children }: { titre: string; ouvert?: boolean; children: ReactNode }) {
  return (
    <details name="fiche" open={ouvert} className="group border-b border-encre/15">
      <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between px-1 [&::-webkit-details-marker]:hidden">
        <h2 className="text-[13px] font-semibold uppercase tracking-[0.16em]">{titre}</h2>
        <Icon name="chevron" className="h-[18px] w-[18px] transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <div className="px-1 pb-6 text-[15px] leading-relaxed text-[#3F3A33]">{children}</div>
    </details>
  )
}

export default async function FicheProduit({ params }: Props) {
  const { id } = await params
  const trouve = await getProduitBoutique(id)
  if (!trouve) notFound()
  const { produit, categorie } = trouve

  const image = produit.image_url?.trim() || PLACEHOLDER_IMAGE
  const prix = formatPrixCourt(produit.price)
  const enStock = produit.stock > 0
  const description = produit.long_description?.trim() || produit.short_description?.trim()
  // Lignes saisies dans l'admin ; le volet n'apparaît que s'il y en a
  const caracteristiques = (Array.isArray(produit.caracteristiques) ? produit.caracteristiques : []).filter(
    c => c?.libelle?.trim() && c?.valeur?.trim(),
  )

  // Données structurées pour Google (prix, disponibilité, photo)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: produit.title,
    description: resume(description, 500),
    image: produit.image_url?.trim() ? [produit.image_url.trim()] : undefined,
    category: categorie.titre,
    brand: categorie.slug === 'ssaea' ? { '@type': 'Brand', name: 'Ssæa Paris' } : undefined,
    offers: {
      '@type': 'Offer',
      price: Number(produit.price).toFixed(2),
      priceCurrency: 'EUR',
      availability: enStock ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
      url: `${SITE_URL}${lienProduit(produit.id)}`,
    },
  }

  return (
    <main className="bg-ivoire px-5 pb-24 pt-10 text-encre sm:px-8">
      <TrackPageView universe="horlogerie" productId={String(produit.id)} event="view_product" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <div className="mx-auto max-w-7xl">
        <nav aria-label="Fil d'Ariane" className="mb-7 text-[13px] text-pierre">
          <Link href={`/collection/${categorie.slug}`} className="hover:text-encre">Collection</Link>{' '}
          <span aria-hidden="true">/</span>{' '}
          <Link href={`/collection/${categorie.slug}`} className="hover:text-encre">{categorie.titre}</Link>{' '}
          <span aria-hidden="true">/</span> {produit.title}
        </nav>

        {/* Ordinateur : photo et volets à gauche, achat collant à droite. Mobile : photo, achat, puis volets. */}
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
          <div className="relative aspect-[1/1.05] overflow-hidden rounded-3xl bg-[#E9E3D8] lg:col-start-1 lg:row-start-1">
            <Image src={image} alt={produit.title} fill priority sizes="(max-width: 1024px) 100vw, 620px" className="object-cover" />
          </div>

          <div className="lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <div className="mb-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-encre px-3 py-1.5 text-xs font-medium text-ivoire">{categorie.titre}</span>
              <span className="rounded-full border border-encre/20 px-3 py-1.5 text-xs font-medium">{etatStock(produit.stock)}</span>
            </div>
            <h1 className="mb-3.5 font-display text-[clamp(36px,3.6vw,50px)] font-normal leading-[1.08]">{produit.title}</h1>
            <p className="mb-6 text-[26px] font-medium">{prix}</p>
            {produit.short_description?.trim() && (
              <p className="mb-8 leading-relaxed text-[#3F3A33]">{produit.short_description.trim()}</p>
            )}

            {enStock ? (
              <AchatProduit id={String(produit.id)} titre={produit.title} prix={prix} image={image} stock={produit.stock} />
            ) : (
              <div className="rounded-[14px] bg-white px-5 py-4 text-[15px]">
                <p className="mb-1 font-semibold">Cette pièce a trouvé preneur.</p>
                <Link href={`/collection/${categorie.slug}`} className="border-b border-encre font-medium">
                  Voir les pièces disponibles
                </Link>
              </div>
            )}

            <ul className="mt-8 grid gap-4 border-t border-encre/15 pt-6 text-sm leading-normal">
              {GARANTIES.map(g => (
                <li key={g.icone} className="flex gap-3.5">
                  <Icon name={g.icone} className="mt-px h-5 w-5 flex-none" epaisseur={1.5} />
                  <span>{g.contenu}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm text-pierre">
              Une question sur cette pièce ?{' '}
              <Link href="/contact" className="border-b border-encre text-encre">Écrivez-nous</Link>
            </p>
          </div>

          <div className="lg:col-start-1 lg:row-start-2">
            <div className="border-t border-encre/15">
              {description && (
                <Volet titre="Description" ouvert>
                  <TexteRiche texte={description} />
                </Volet>
              )}
              {caracteristiques.length > 0 && (
                <Volet titre="Caractéristiques">
                  <dl className="divide-y divide-encre/10">
                    {caracteristiques.map((c, i) => (
                      <div key={i} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-2.5">
                        <dt className="text-pierre">{c.libelle}</dt>
                        <dd className="text-encre">{c.valeur}</dd>
                      </div>
                    ))}
                  </dl>
                </Volet>
              )}
              <Volet titre="Livraison et retours">
                <p>Colissimo suivi à prix fixe, ou remise en main propre en Île-de-France sur rendez-vous.</p>
                <p className="mt-2">Vous avez 14 jours après réception pour nous retourner l’article.</p>
                <Link href="/livraison-et-retours" className="mt-3 inline-block text-encre underline underline-offset-2">
                  Tout savoir sur la livraison et les retours
                </Link>
              </Volet>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
