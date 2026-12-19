import { revalidatePath } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { requireAdmin } from '@/lib/supabase-auth'

/**
 * POST /api/admin/orders/valider {id} : une demande réglée hors du site (virement, espèces…)
 * passe en « payée » et le stock est décompté, comme après un paiement Stripe.
 */
export async function POST(request: NextRequest) {
  const denied = await requireAdmin()
  if (denied) return denied
  const { id } = await request.json().catch(() => ({ id: null }))
  if (typeof id !== 'string' || !id) return NextResponse.json({ error: 'id requis' }, { status: 400 })

  const { data, error } = await getSupabaseAdmin().rpc('valider_paiement_commande', {
    p_commande: id,
    p_session: null,
    p_adresse: null,
    p_nom: null,
    p_telephone: null,
  })
  if (error) {
    console.error('[admin/orders/valider]', error.message)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  if (data === 'introuvable') return NextResponse.json({ error: 'Commande introuvable' }, { status: 404 })
  revalidatePath('/', 'layout')
  return NextResponse.json({ resultat: data })
}
