import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { requireAdmin } from '@/lib/supabase-auth'

/** Compteurs des pastilles de l'admin : devis et messages pas encore traités. */
export async function GET() {
  const denied = await requireAdmin()
  if (denied) return denied
  try {
    const admin = getSupabaseAdmin()
    const [devis, messages] = await Promise.all([
      admin.from('quote_requests').select('id', { count: 'exact', head: true }).eq('status', 'new'),
      admin.from('contact_messages').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    ])
    if (devis.error) throw devis.error
    if (messages.error) throw messages.error
    return NextResponse.json({ devis: devis.count ?? 0, messages: messages.count ?? 0 })
  } catch (error) {
    console.error('[admin/notifications] GET error:', error instanceof Error ? error.message : error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
