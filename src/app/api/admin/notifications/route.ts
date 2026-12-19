import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { requireAdmin } from '@/lib/supabase-auth'

/** Compteurs des pastilles de l'admin : devis et messages pas encore traités, commandes pas encore vues. */
export async function GET() {
  const denied = await requireAdmin()
  if (denied) return denied
  try {
    const admin = getSupabaseAdmin()
    const [devis, messages, commandes] = await Promise.all([
      admin.from('quote_requests').select('id', { count: 'exact', head: true }).eq('status', 'new'),
      admin.from('contact_messages').select('id', { count: 'exact', head: true }).eq('status', 'new'),
      admin.from('orders').select('id', { count: 'exact', head: true }).eq('vu_admin', false).in('statut', ['demande', 'payee', 'a_verifier']),
    ])
    if (devis.error) throw devis.error
    if (messages.error) throw messages.error
    if (commandes.error) throw commandes.error
    return NextResponse.json({ devis: devis.count ?? 0, messages: messages.count ?? 0, commandes: commandes.count ?? 0 })
  } catch (error) {
    console.error('[admin/notifications] GET error:', error instanceof Error ? error.message : error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
