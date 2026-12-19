import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { Icon } from '@/components/common/Icon'
import { TrackPageView } from '@/components/common/TrackPageView'
import { SelecteurUnivers } from '@/components/site/SelecteurUnivers'
import { getVignettesAccueil, type VignettesAccueil } from '@/lib/catalogue'
import { SERVICES_ATELIER } from '@/lib/boutique'

// Photos tirées des produits en stock : relues toutes les 10 minutes
export const revalidate = 600

export const metadata: Metadata = {
  title: 'Ssæa Paris — Horlogerie, créations et atelier',
  description: 'Nos propres créations, des montres choisies une à une, des pièces détachées, et un atelier pour réparer et entretenir la vôtre.',
  alternates: { canonical: '/' },
}

const surtitre = 'mb-4 text-xs font-semibold uppercase tracking-[0.24em]'
const titreUnivers = 'font-display text-[clamp(36px,4vw,52px)] font-normal leading-[1.08]'

function PanneauCreation({ v }: { v: VignettesAccueil }) {
  const etapes = ['Boîtier et lunette', 'Cadran', 'Aiguilles', 'Bracelet']
  return (
    <div className="flex flex-wrap items-center gap-12">
      <div className="min-w-0 flex-[1_1_380px]">
        <p className={`${surtitre} text-laiton-fonce`}>Univers Création</p>
        <h2 className={`${titreUnivers} mb-5`}>Composez votre montre</h2>
        <p className="mb-7 text-[17px] leading-relaxed text-[#4A4236]">
          Choisissez le boîtier, le cadran, les aiguilles, la lunette et le bracelet. Vous voyez la montre en 3D
          et le prix se met à jour à chaque pièce. Nous l’assemblons ensuite à l’atelier.
        </p>
        <ol className="mb-9 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
          {etapes.map((e, i) => (
            <li key={e} className="flex items-baseline gap-2.5">
              <span className="font-display text-laiton-fonce">0{i + 1}</span>{e}
            </li>
          ))}
        </ol>
        <Link href="/creation" className="inline-flex min-h-12 items-center rounded-full bg-encre px-7 text-[15px] font-medium text-ivoire-clair transition-opacity hover:opacity-85">
          Créer ma montre
        </Link>
      </div>
      <div className="grid min-w-0 flex-[1_1_420px] grid-cols-3 items-center gap-3.5 rounded-3xl bg-[#141210] p-6 sm:p-8">
        {v.pieces.slice(0, 2).map(p => (
          <div key={p.id} className="relative aspect-square overflow-hidden rounded-[14px] opacity-75">
            <Image src={p.image_url} alt={p.title} fill sizes="160px" className="object-cover" />
          </div>
        ))}
        {v.montre && (
          <div className="relative col-start-2 row-span-2 row-start-1 aspect-[3/4] overflow-hidden rounded-2xl">
            <Image src={v.montre.image_url} alt={v.montre.title} fill sizes="200px" className="object-cover" />
          </div>
        )}
        {v.pieces.slice(2, 4).map(p => (
          <div key={p.id} className="relative aspect-square overflow-hidden rounded-[14px] opacity-75">
            <Image src={p.image_url} alt={p.title} fill sizes="160px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  )
}

function PanneauCollection({ v }: { v: VignettesAccueil }) {
  return (
    <>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={`${surtitre} text-pierre`}>Univers Collection</p>
          <h2 className={titreUnivers}>Trois collections</h2>
        </div>
        <Link href="/collection" className="border-b border-encre py-3 text-[15px] font-medium">Tout voir</Link>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
        {v.categories.map(({ categorie, image }) => (
          <Link key={categorie.slug} href={`/collection/${categorie.slug}`} className="group block overflow-hidden rounded-[20px] bg-white">
            <div className="relative aspect-[4/4.4] bg-[#E9E3D8]">
              {image && <Image src={image} alt="" fill sizes="(max-width: 640px) 100vw, 380px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
            </div>
            <div className="px-6 pb-6 pt-5">
              <h3 className="mb-1.5 font-display text-2xl font-medium">{categorie.titre}</h3>
              <p className="text-[15px] leading-normal text-pierre">{categorie.accroche}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}

function PanneauServices() {
  return (
    <>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={`${surtitre} text-acier`}>Univers Services</p>
          <h2 className={titreUnivers}>L’atelier</h2>
        </div>
        <Link href="/services" className="border-b border-encre py-3 text-[15px] font-medium">Tous les services</Link>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
        {SERVICES_ATELIER.slice(0, 4).map(s => (
          <Link key={s.cle} href={`/services?besoin=${s.cle}#devis`} className="flex flex-col gap-4 rounded-[20px] bg-[#F7F9FB] p-7">
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-acier text-ivoire-clair">
              <Icon name={s.icone} className="h-6 w-6" epaisseur={1.6} />
            </span>
            <span>
              <span className="mb-1.5 block font-display text-[22px] font-medium">{s.titre}</span>
              <span className="block text-[15px] leading-normal text-[#4B5563]">{s.texte}</span>
            </span>
            <span className="mt-auto text-sm font-medium text-acier">Sur devis</span>
          </Link>
        ))}
      </div>
    </>
  )
}

const REASSURANCE = [
  { titre: 'Colissimo suivi', texte: 'Prix fixe, partout en France' },
  { titre: 'Remise en main propre', texte: 'En Île-de-France, sur rendez-vous' },
  { titre: 'Paiement par carte', texte: 'Sécurisé, avec Stripe' },
  { titre: '14 jours pour changer d’avis', texte: 'Retour simple' },
]

export default async function Accueil() {
  const vignettes = await getVignettesAccueil()

  return (
    <main>
      <TrackPageView universe="global" />

      <section className="relative overflow-hidden bg-noir px-5 pb-36 pt-24 text-ivoire-clair sm:px-8 sm:pb-40 sm:pt-28">
        <div aria-hidden="true" className="ss-grille absolute inset-0 opacity-[0.05]" />
        <div aria-hidden="true" className="pointer-events-none absolute right-[-25%] top-1/2 aspect-[437/381] w-[95vw] -translate-y-1/2 opacity-60 sm:right-[3%] sm:w-[min(30vw,440px)] sm:opacity-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/s-ivoire.svg" alt="" className="absolute inset-0 h-full w-full opacity-[0.08]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/s-aiguille-laiton.svg" alt="" className="ss-trotteuse absolute inset-0 h-full w-full opacity-30" />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-7 text-xs font-medium uppercase tracking-[0.28em] text-laiton">Ssæa Paris · Horlogerie</p>
          <h1 className="font-display text-[clamp(52px,7.4vw,108px)] font-normal leading-[1.04] tracking-[-0.01em]">
            <span className="block overflow-hidden pb-[0.06em]"><span className="ss-revele">L’Art de</span></span>
            <span className="block overflow-hidden pb-[0.1em]"><span className="ss-revele ss-revele-2 italic text-laiton">l’Horlogerie</span></span>
          </h1>
          <p className="mb-11 mt-8 max-w-[520px] text-lg leading-relaxed text-pierre-claire">
            Nos propres créations, des montres choisies une à une, des pièces détachées, et un atelier pour réparer et
            entretenir la vôtre.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/collection" className="inline-flex min-h-12 items-center rounded-full bg-ivoire-clair px-7 text-[15px] font-medium text-noir transition-opacity hover:opacity-90">
              Découvrir la collection
            </Link>
            <Link href="/services" className="inline-flex min-h-12 items-center rounded-full border border-ivoire-clair/30 px-7 text-[15px] font-medium tracking-[0.08em] transition-colors hover:border-ivoire-clair/60">
              SERVICES
            </Link>
          </div>
        </div>
      </section>

      <SelecteurUnivers
        panneaux={{
          creation: <PanneauCreation v={vignettes} />,
          collection: <PanneauCollection v={vignettes} />,
          services: <PanneauServices />,
        }}
      />

      <div className="border-t border-encre/10 bg-ivoire-clair px-5 text-encre sm:px-8">
        <ul className="mx-auto grid max-w-7xl grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-8 gap-y-4 py-7 text-sm">
          {REASSURANCE.map(r => (
            <li key={r.titre}>
              <strong className="mb-0.5 block font-semibold">{r.titre}</strong>
              <span className="text-pierre">{r.texte}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
