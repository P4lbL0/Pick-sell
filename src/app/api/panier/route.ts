import { NextResponse, type NextRequest } from 'next/server'
import { getProduitsParIds } from '@/lib/catalogue'

const MAX_IDS = 50

/** GET /api/panier?ids=12,15 : nom, prix, stock et photo des articles du panier. */
export async function GET(request: NextRequest) {
  const ids = [...new Set((request.nextUrl.searchParams.get('ids') ?? '').split(','))]
    .filter(id => /^\d{1,12}$/.test(id))
    .slice(0, MAX_IDS)

  const produits = await getProduitsParIds(ids)
  return NextResponse.json(
    { produits },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
