import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TrackPageView } from '@/components/common/TrackPageView'
import { CarteProduit } from '@/components/site/CarteProduit'
import { CATEGORIES_BOUTIQUE, categorieParSlug } from '@/lib/boutique'
import { getNombresParCategorie, getProduitsCategorie } from '@/lib/catalogue'

// Stock et prix relus toutes les minutes
export const revalidate = 60
export const dynamicParams = false

type Props = { params: Promise<{ categorie: string }> }

export function generateStaticParams() {
  return CATEGORIES_BOUTIQUE.map(c => ({ categorie: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const categorie = categorieParSlug((await params).categorie)
  if (!categorie) return {}
  return {
    title: `${categorie.titre} — Ssæa Paris`,
    description: categorie.intro,
    alternates: { canonical: `/collection/${categorie.slug}` },
  }
}

export default async function PageCategorie({ params }: Props) {
  const categorie = categorieParSlug((await params).categorie)
  if (!categorie) notFound()

  const [produits, nombres] = await Promise.all([getProduitsCategorie(categorie.categorie), getNombresParCategorie()])

  return (
    <main className="bg-ivoire text-encre">
      <TrackPageView universe="horlogerie" />

      <div className="px-5 pt-12 sm:px-8 sm:pt-14">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Fil d'Ariane" className="mb-5 text-[13px] text-pierre">
            <Link href="/" className="hover:text-encre">Accueil</Link> <span aria-hidden="true">/</span> Collection
          </nav>
          <h1 className="mb-3 font-display text-[clamp(44px,5vw,68px)] font-normal leading-[1.04]">Collection</h1>
          <p className="mb-9 max-w-[560px] text-[17px] leading-relaxed text-[#4F4A42]">{categorie.intro}</p>

          <nav aria-label="Catégories" className="flex flex-wrap gap-2 border-b border-encre/10 pb-7">
            {CATEGORIES_BOUTIQUE.map(c => {
              const actif = c.slug === categorie.slug
              return (
                <Link
                  key={c.slug}
                  href={`/collection/${c.slug}`}
                  aria-current={actif ? 'page' : undefined}
                  className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border px-5 text-[15px] font-medium transition-colors ${
                    actif ? 'border-encre bg-encre text-ivoire' : 'border-encre/20 hover:border-encre/50'
                  }`}
                >
                  {c.titre}
                  <span className="text-[13px] opacity-70">{nombres[c.categorie] ?? 0}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      <div className="px-5 pb-24 pt-8 sm:px-8">
        <div className="mx-auto max-w-7xl">
          {produits.length > 0 ? (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-x-6 gap-y-8">
              {produits.map((p, i) => (
                <li key={p.id}>
                  <CarteProduit produit={p} prioritaire={i < 4} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-[20px] bg-white px-6 py-14 text-center">
              <p className="mb-2 font-display text-2xl">Rien en stock pour le moment</p>
              <p className="mb-6 text-pierre">De nouvelles pièces arrivent régulièrement.</p>
              <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full bg-encre px-6 text-[15px] font-medium text-ivoire">
                Nous écrire
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
