import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { NextRequest, NextResponse } from 'next/server'
import { estUnRobot } from '@/lib/robots-ua'

type EventType = 'view_page' | 'view_product' | 'click_vinted' | 'click_service' | 'click_cta'
const ALLOWED: EventType[] = ['view_page', 'view_product', 'click_vinted', 'click_service', 'click_cta']
const ALLOWED_UNIVERSE = new Set(['horlogerie', 'informatique', 'global'])

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const {
      event_type,
      product_id,
      universe,
      path,
      session_id,
      metadata,
    } = body as {
      event_type?: string
      product_id?: string | null
      universe?: string
      path?: string
      session_id?: string
      metadata?: Record<string, unknown>
    }

    if (!event_type || !ALLOWED.includes(event_type as EventType)) {
      return NextResponse.json({ error: 'event_type invalide' }, { status: 400 })
    }

    // Les robots (Google, aperçus WhatsApp, audits…) ne sont pas des visites : rien n'est enregistré
    const userAgent = request.headers.get('user-agent')
    if (estUnRobot(userAgent)) return NextResponse.json({ ok: true, ignored: true })

    // Métadonnées bornées (2 Ko) pour qu'un appel ne puisse pas remplir la table
    const meta = metadata && typeof metadata === 'object' && JSON.stringify(metadata).length <= 2000 ? metadata : null

    const row = {
      event_type,
      product_id: product_id || null,
      universe: universe && ALLOWED_UNIVERSE.has(universe) ? universe : null,
      path: typeof path === 'string' ? path.slice(0, 500) : null,
      referrer: request.headers.get('referer')?.slice(0, 500) || null,
      session_id: typeof session_id === 'string' ? session_id.slice(0, 64) : null,
      user_agent: userAgent?.slice(0, 500) || null,
      metadata: meta,
    }

    const { error } = await getSupabaseAdmin().from('product_events').insert([row])
    if (error) throw error

    return NextResponse.json({ ok: true })
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Erreur serveur'
    console.error('[track] POST error:', msg)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
