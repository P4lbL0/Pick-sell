import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { Icon } from '@/components/common/Icon'
import { TrackPageView } from '@/components/common/TrackPageView'
import { getVisuelsAtelier } from '@/lib/catalogue'

// Photos tirées des pièces en stock : relues toutes les 10 minutes
export const revalidate = 600

export const metadata: Metadata = {
  title: 'Création — Composez votre montre — Ssæa Paris',
  description:
    'Choisissez chaque pièce de votre montre dans notre catalogue : elle se construit en 3D sous vos yeux, le prix suit chaque choix, puis nous l’assemblons à l’atelier.',
  alternates: { canonical: '/creation' },
}

const ETAPES = [
  { titre: 'Composez', texte: 'Boîtier, lunette, cadran, aiguilles, bracelet : chaque pièce affiche son prix.' },
  { titre: 'Envoyez', texte: 'Votre composition nous parvient avec le prix total. Aucun paiement à cette étape.' },
  { titre: 'Validez', texte: 'Nous confirmons la compatibilité des pièces, le prix et le délai. Vous réglez une fois le devis accepté.' },
  { titre: 'Recevez', texte: 'Montre assemblée et réglée à l’atelier, livrée en Colissimo suivi ou remise en main propre.' },
]

// Décalage de la flottaison, pour que les pièces ne bougent pas toutes ensemble
const DECALAGES = ['0s', '-2s', '-4s', '-1s', '-3s', '-5s']

export default async function PageCreation() {
  const { montre, pieces } = await getVisuelsAtelier()
  const haut = pieces.slice(0, 3)
  const bas = pieces.slice(3, 6)

  const vignette = ({ nom, produit }: (typeof pieces)[number], i: number) => (
    <figure key={produit.id} className="ss-flotte m-0 text-center" style={{ animationDelay: DECALAGES[i] }}>
      <span className="relative block aspect-square overflow-hidden rounded-2xl opacity-60 saturate-[.8]">
        <Image src={produit.image_url} alt={nom} fill sizes="(min-width: 1024px) 170px, 30vw" className="object-cover" />
      </span>
      <figcaption className="mt-2 text-xs uppercase tracking-[0.14em] text-[#B9B2A6]">{nom}</figcaption>
    </figure>
  )

  return (
    <main className="bg-sable text-encre">
      <TrackPageView universe="horlogerie" />

      <section className="flex flex-wrap lg:min-h-[720px]">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col justify-center px-5 py-16 sm:px-[clamp(24px,5vw,80px)] sm:py-[72px]">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-laiton-fonce">Univers Création</p>
          <h1 className="mb-6 font-display text-[clamp(44px,5vw,72px)] font-normal leading-[1.02]">
            Votre montre,
            <br />
            <em className="text-laiton-fonce">pièce par pièce.</em>
          </h1>
          <p className="mb-4 max-w-[520px] text-[17px] leading-[1.7] text-[#3F3A33]">
            Choisissez chaque élément dans notre catalogue de pièces. La montre se construit en 3D sous vos yeux et le
            prix se met à jour à chaque choix.
          </p>
          <p className="mb-9 max-w-[520px] text-[17px] leading-[1.7] text-[#3F3A33]">
            Quand elle vous plaît, envoyez-nous votre composition : nous vérifions que les pièces vont ensemble, nous
            vous confirmons le délai, puis nous l’assemblons à l’atelier.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/creation/configurateur"
              className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-encre px-7 text-[15px] font-medium text-ivoire-clair transition-opacity hover:opacity-85"
            >
              Ouvrir le configurateur 3D
              <Icon name="fleche" className="h-[18px] w-[18px]" epaisseur={1.7} />
            </Link>
            <Link href="/contact" className="border-b border-encre py-3 text-[15px]">
              Une idée précise ? Parlons-en
            </Link>
          </div>
        </div>

        <div className="relative flex min-w-0 flex-[1_1_520px] items-center justify-center overflow-hidden bg-noir px-6 py-16 text-ivoire-clair">
          <div aria-hidden="true" className="ss-grille absolute inset-0 opacity-5" />
          <div className="relative grid w-full max-w-[560px] grid-cols-3 items-center gap-[18px]">
            {haut.map((p, i) => vignette(p, i))}
            {montre && (
              <div className="col-span-3 flex justify-center py-2">
                <span className="relative block aspect-[3/4] w-[min(62%,300px)] overflow-hidden rounded-[22px] shadow-[0_30px_60px_rgba(0,0,0,.5)]">
                  <Image
                    src={montre.image_url}
                    alt="Exemple de montre composée et montée à l’atelier"
                    fill
                    priority
                    sizes="300px"
                    className="object-cover"
                  />
                </span>
              </div>
            )}
            {bas.map((p, i) => vignette(p, i + 3))}
            <div className="col-span-3 mt-4 flex justify-center">
              <Link
                href="/creation/configurateur"
                className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-ivoire-clair px-8 text-sm font-semibold tracking-[0.12em] text-noir transition-opacity hover:opacity-90"
              >
                CRÉER MA MONTRE
                <Icon name="fleche" className="h-[18px] w-[18px]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivoire px-5 py-20 sm:px-8 sm:py-[88px]">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 font-display text-[clamp(32px,3.4vw,46px)] font-normal">Comment ça se passe</h2>
          <ol className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
            {ETAPES.map((e, i) => (
              <li key={e.titre} className="rounded-[20px] bg-white p-7">
                <span className="mb-4 block font-display text-[40px] leading-none text-laiton-fonce">0{i + 1}</span>
                <span className="mb-2 block text-[17px] font-semibold">{e.titre}</span>
                <span className="block text-[15px] leading-relaxed text-[#4F4A42]">{e.texte}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  )
}
