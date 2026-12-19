import type { Metadata } from 'next'
import { Panier } from '@/components/site/Panier'
import { COMPTES_CLIENTS_ACTIFS } from '@/lib/boutique'
import { paiementEnLigneActif } from '@/lib/stripe'

export const metadata: Metadata = {
  title: 'Votre panier — Ssæa Paris',
  robots: { index: false },
}

export default function PagePanier() {
  return (
    <main className="bg-ivoire px-5 pb-24 pt-12 text-encre sm:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-9 font-display text-[clamp(40px,4.4vw,58px)] font-normal leading-[1.05]">Votre panier</h1>
        <Panier paiementEnLigne={paiementEnLigneActif()} comptesActifs={COMPTES_CLIENTS_ACTIFS} />
      </div>
    </main>
  )
}
