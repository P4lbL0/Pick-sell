import Link from 'next/link'
import type { Metadata } from 'next'
import { Icon } from '@/components/common/Icon'
import { ViderPanier } from '@/components/site/ViderPanier'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { COMPTES_CLIENTS_ACTIFS } from '@/lib/boutique'
import type { Commande } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Commande enregistrée — Ssæa Paris',
  robots: { index: false },
}

type Props = { searchParams: Promise<{ session?: string; n?: string }> }

type Resume = Pick<Commande, 'numero' | 'statut' | 'livraison'>

/** Retrouve la commande par sa session Stripe (paiement) ou son numéro (demande sans paiement en ligne). */
async function trouverCommande(session?: string, numero?: string): Promise<Resume | null> {
  const admin = getSupabaseAdmin()
  if (session && /^cs_[A-Za-z0-9_]{10,200}$/.test(session)) {
    const { data } = await admin.from('orders').select('numero, statut, livraison').eq('stripe_session_id', session).maybeSingle()
    return data
  }
  if (numero && /^SS-\d{1,9}$/.test(numero)) {
    const { data } = await admin.from('orders').select('numero, statut, livraison').eq('numero', numero).eq('statut', 'demande').maybeSingle()
    return data
  }
  return null
}

export default async function Merci({ searchParams }: Props) {
  const { session, n } = await searchParams
  const commande = await trouverCommande(session, n)

  if (!commande) {
    return (
      <main className="bg-ivoire px-5 py-24 text-encre sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mb-4 font-display text-[clamp(36px,4vw,52px)] font-normal">Commande introuvable</h1>
          <p className="mb-8 text-pierre">Ce lien ne correspond à aucune commande. Si vous venez de payer, écrivez-nous : nous vérifions tout de suite.</p>
          <Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-encre px-7 font-medium text-ivoire">Nous écrire</Link>
        </div>
      </main>
    )
  }

  const demande = commande.statut === 'demande'
  const mainPropre = commande.livraison === 'main-propre'

  return (
    <main className="bg-ivoire px-5 py-20 text-encre sm:px-8 sm:py-24">
      <ViderPanier />
      <div className="mx-auto max-w-2xl">
        <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-encre text-ivoire">
          <Icon name={demande ? 'envoi' : 'cadenas'} className="h-6 w-6" epaisseur={1.6} />
        </span>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-laiton-fonce">Commande {commande.numero}</p>
        <h1 className="mb-5 font-display text-[clamp(38px,4.4vw,56px)] font-normal leading-[1.06]">
          {demande ? 'Demande bien reçue' : 'Merci pour votre commande'}
        </h1>
        <p className="mb-10 text-[17px] leading-relaxed text-[#3F3A33]">
          {demande
            ? 'Nous vérifions la disponibilité et revenons vers vous par email pour le paiement et la livraison. Gardez ce numéro, il vous sera demandé.'
            : commande.statut === 'attente_paiement'
              ? 'Le paiement est en cours de confirmation par Stripe. Vous recevrez un reçu par email dans quelques minutes.'
              : 'Le paiement est confirmé. Vous recevez un reçu par email.'}
        </p>

        <ol className="mb-12 grid gap-5 border-t border-encre/15 pt-8 text-[15px] leading-relaxed">
          <li className="flex gap-4">
            <span className="font-display text-xl text-laiton-fonce">01</span>
            <span>{demande ? 'Nous confirmons la disponibilité et le montant par email.' : 'Nous préparons votre commande à l’atelier.'}</span>
          </li>
          <li className="flex gap-4">
            <span className="font-display text-xl text-laiton-fonce">02</span>
            <span>
              {mainPropre
                ? 'Nous vous contactons pour fixer un rendez-vous de remise en main propre en Île-de-France.'
                : 'Le colis part en Colissimo suivi ; le numéro de suivi vous est envoyé par email.'}
            </span>
          </li>
        </ol>

        <div className="flex flex-wrap gap-3">
          <Link href="/collection" className="inline-flex min-h-12 items-center rounded-full bg-encre px-7 text-[15px] font-medium text-ivoire">
            Continuer la visite
          </Link>
          {COMPTES_CLIENTS_ACTIFS && (
            <Link href="/compte" className="inline-flex min-h-12 items-center rounded-full border border-encre/30 px-7 text-[15px] font-medium">
              Suivre mes commandes
            </Link>
          )}
        </div>
      </div>
    </main>
  )
}
