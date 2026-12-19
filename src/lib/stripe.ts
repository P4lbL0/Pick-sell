import Stripe from 'stripe'

let client: Stripe | null = null

/** Paiement par carte actif dès que la clé secrète Stripe est configurée (sinon : demande de commande). */
export function paiementEnLigneActif(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY)
}

export function getStripe(): Stripe {
  if (!client) {
    const cle = process.env.STRIPE_SECRET_KEY
    if (!cle) throw new Error('STRIPE_SECRET_KEY manquante')
    client = new Stripe(cle)
  }
  return client
}
