import { revalidatePath } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'
import type Stripe from 'stripe'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { getStripe } from '@/lib/stripe'

/**
 * POST /api/stripe/webhook : événements Stripe signés.
 * - paiement réussi : stock décompté et commande « payée » (fonction valider_paiement_commande, rejouable)
 * - session expirée sans paiement : commande « annulée »
 * Une erreur renvoie 500 pour que Stripe réessaie plus tard.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  const signature = request.headers.get('stripe-signature')
  if (!secret || !process.env.STRIPE_SECRET_KEY) return NextResponse.json({ erreur: 'Paiement non configuré' }, { status: 503 })
  if (!signature) return NextResponse.json({ erreur: 'Signature manquante' }, { status: 400 })

  let evenement: Stripe.Event
  try {
    evenement = getStripe().webhooks.constructEvent(await request.text(), signature, secret)
  } catch {
    return NextResponse.json({ erreur: 'Signature invalide' }, { status: 400 })
  }

  const admin = getSupabaseAdmin()

  switch (evenement.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded': {
      const session = evenement.data.object
      const commande = session.metadata?.commande
      // Moyen de paiement différé (virement…) : on attend l'événement async_payment_succeeded
      if (!commande || session.payment_status !== 'paid') break

      const livraison = session.collected_information?.shipping_details
      const adresse = livraison
        ? {
            nom: livraison.name,
            ligne1: livraison.address.line1,
            ligne2: livraison.address.line2,
            code_postal: livraison.address.postal_code,
            ville: livraison.address.city,
            pays: livraison.address.country,
          }
        : null

      const { error } = await admin.rpc('valider_paiement_commande', {
        p_commande: commande,
        p_session: session.id,
        p_adresse: adresse,
        p_nom: session.customer_details?.name ?? null,
        p_telephone: session.customer_details?.phone ?? null,
      })
      if (error) {
        console.error('[stripe/webhook] validation', error.message)
        return NextResponse.json({ erreur: 'Validation impossible' }, { status: 500 })
      }
      // Le stock a changé : pages de la boutique à régénérer
      revalidatePath('/', 'layout')
      break
    }

    case 'checkout.session.expired': {
      const commande = evenement.data.object.metadata?.commande
      if (!commande) break
      const { error } = await admin.from('orders').update({ statut: 'annulee' }).eq('id', commande).eq('statut', 'attente_paiement')
      if (error) {
        console.error('[stripe/webhook] expiration', error.message)
        return NextResponse.json({ erreur: 'Mise à jour impossible' }, { status: 500 })
      }
      break
    }
  }

  return NextResponse.json({ recu: true })
}
