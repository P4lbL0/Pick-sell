import { Suspense } from 'react'
import Image from 'next/image'
import type { Metadata } from 'next'
import { TrackPageView } from '@/components/common/TrackPageView'
import { DevisAtelier, DevisAtelierAvecBesoin } from '@/components/site/DevisAtelier'
import { getVisuelsAtelier } from '@/lib/catalogue'

// Photo de la bannière tirée des pièces en stock : relue toutes les 10 minutes
export const revalidate = 600

export const metadata: Metadata = {
  title: 'Services — Réparation et entretien de montres — Ssæa Paris',
  description:
    'Révision, changement de pile, verre, polissage, étanchéité, bracelet : décrivez-nous votre montre, nous vous répondons avec un devis avant toute intervention.',
  alternates: { canonical: '/services' },
}

export default async function PageServices() {
  const { atelier } = await getVisuelsAtelier()

  return (
    <main className="bg-brume-claire text-encre">
      <TrackPageView universe="horlogerie" />

      <div className="px-5 pt-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap overflow-hidden rounded-[28px] bg-brume">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col justify-center p-8 sm:p-[clamp(32px,5vw,64px)]">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-acier">Univers Services</p>
            <h1 className="mb-5 font-display text-[clamp(38px,4.2vw,58px)] font-normal leading-[1.06]">
              Réparation et entretien de votre montre
            </h1>
            <p className="mb-8 max-w-[480px] text-[17px] leading-[1.65] text-[#34404D]">
              Mécanique ou quartz, ancienne ou récente : décrivez-nous votre montre, nous vous répondons avec un devis
              avant toute intervention.
            </p>
            <a
              href="#devis"
              className="inline-flex min-h-13 items-center self-start rounded-full bg-acier px-7 text-sm font-semibold tracking-[0.12em] text-white transition-opacity hover:opacity-90"
            >
              DEMANDER UN DEVIS
            </a>
          </div>
          {atelier && (
            <div className="relative min-h-[300px] min-w-0 flex-[1_1_420px] sm:min-h-[380px]">
              <Image
                src={atelier.image_url}
                alt="Mouvement de montre posé à l’atelier"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </div>

      <Suspense fallback={<DevisAtelier besoinInitial={null} />}>
        <DevisAtelierAvecBesoin />
      </Suspense>
    </main>
  )
}
