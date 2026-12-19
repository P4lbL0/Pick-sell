import { NextResponse, type NextRequest } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { MODES_LIVRAISON } from '@/lib/boutique'
import { emailValide, lireLignes, preparerCommande, texteCourt } from '@/lib/commandes'
import { getStripe, paiementEnLigneActif } from '@/lib/stripe'

function refus(message: string, status = 400) {
  return NextResponse.json({ erreur: message }, { status })
}

/**
 * POST /api/commandes : enregistre la commande avec les prix relus en base.
 * - Stripe configuré : commande « attente_paiement » + session de paiement, renvoie { url }.
 * - Sinon : commande « demande », la boutique recontacte le client ; renvoie { numero }.
 */
export async function POST(request: NextRequest) {
  let corps: Record<string, unknown>
  try {
    corps = await request.json()
  } catch {
    return refus('Requête illisible.')
  }

  if (corps.cgv !== true) return refus('Merci d’accepter les conditions générales de vente.')
  const email = typeof corps.email === 'string' ? corps.email.trim().toLowerCase() : ''
  if (!emailValide(email)) return refus('Adresse email invalide.')
  const lignes = lireLignes(corps.lignes)
  if (!lignes) return refus('Votre panier est vide ou invalide.')
  const mode = MODES_LIVRAISON.find(m => m.id === corps.livraison)
  if (!mode) return refus('Mode de livraison inconnu.')
  const nom = texteCourt(corps.nom, 120)
  const telephone = texteCourt(corps.telephone, 40)

  const enLigne = paiementEnLigneActif()
  if (enLigne && mode.prix === null) {
    return refus('Le tarif Colissimo n’est pas encore fixé : choisissez la remise en main propre ou écrivez-nous.', 409)
  }
  if (!enLigne && !nom) return refus('Indiquez votre nom pour que nous puissions vous recontacter.')

  const preparation = await preparerCommande(lignes)
  if (!preparation.ok) return refus(preparation.erreur, 409)
  const { articles, sousTotalCentimes } = preparation
  const fraisCentimes = Math.round((mode.prix ?? 0) * 100)

  const admin = getSupabaseAdmin()
  const { data: commande, error } = await admin
    .from('orders')
    .insert({
      statut: enLigne ? 'attente_paiement' : 'demande',
      email,
      nom,
      telephone,
      livraison: mode.id,
      frais_livraison: fraisCentimes / 100,
      sous_total: sousTotalCentimes / 100,
      total: (sousTotalCentimes + fraisCentimes) / 100,
    })
    .select('id, numero')
    .single()
  if (error || !commande) {
    console.error('[commandes] création', error?.message)
    return refus('La commande n’a pas pu être enregistrée. Réessayez dans un instant.', 500)
  }

  const { error: erreurArticles } = await admin.from('order_items').insert(
    articles.map(a => ({
      order_id: commande.id,
      product_id: a.product_id,
      titre: a.titre,
      prix_unitaire: a.centimes / 100,
      quantite: a.quantite,
    })),
  )
  if (erreurArticles) {
    console.error('[commandes] articles', erreurArticles.message)
    await admin.from('orders').delete().eq('id', commande.id)
    return refus('La commande n’a pas pu être enregistrée. Réessayez dans un instant.', 500)
  }

  if (!enLigne) return NextResponse.json({ numero: commande.numero })

  try {
    const origine = request.nextUrl.origin
    const colissimo = mode.id === 'colissimo'
    const session = await getStripe().checkout.sessions.create({
      mode: 'payment',
      locale: 'fr',
      customer_email: email,
      client_reference_id: commande.id,
      metadata: { commande: commande.id, numero: commande.numero },
      line_items: articles.map(a => ({
        quantity: a.quantite,
        price_data: {
          currency: 'eur',
          unit_amount: a.centimes,
          product_data: { name: a.titre, ...(a.image ? { images: [a.image] } : {}) },
        },
      })),
      ...(colissimo
        ? {
            shipping_address_collection: { allowed_countries: ['FR'] },
            shipping_options: [
              {
                shipping_rate_data: {
                  type: 'fixed_amount',
                  display_name: 'Colissimo suivi',
                  fixed_amount: { amount: fraisCentimes, currency: 'eur' },
                },
              },
            ],
          }
        : {}),
      phone_number_collection: { enabled: true },
      // Une session non payée expire au bout de 30 min (minimum Stripe) : la commande passe alors en « annulée »
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
      success_url: `${origine}/commande/merci?session={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origine}/panier`,
    })
    await admin.from('orders').update({ stripe_session_id: session.id }).eq('id', commande.id)
    return NextResponse.json({ url: session.url })
  } catch (e) {
    console.error('[commandes] session Stripe', e instanceof Error ? e.message : e)
    await admin.from('orders').update({ statut: 'annulee' }).eq('id', commande.id)
    return refus('Le paiement n’a pas pu être ouvert. Réessayez dans un instant.', 502)
  }
}
