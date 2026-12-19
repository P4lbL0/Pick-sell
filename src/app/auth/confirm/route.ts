import { NextResponse, type NextRequest } from 'next/server'
import type { EmailOtpType } from '@supabase/supabase-js'
import { createSupabaseServerClient } from '@/lib/supabase-auth'

/** Retour du lien de connexion envoyé par email (espace client) : ouvre la session puis redirige. */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const demande = searchParams.get('next') ?? ''
  // Redirection interne uniquement
  const suite = demande.startsWith('/') && !demande.startsWith('//') ? demande : '/compte'

  const supabase = await createSupabaseServerClient()
  const code = searchParams.get('code')
  const jeton = searchParams.get('token_hash')
  const type = searchParams.get('type') as EmailOtpType | null

  let ok = false
  if (code) ok = !(await supabase.auth.exchangeCodeForSession(code)).error
  else if (jeton && type) ok = !(await supabase.auth.verifyOtp({ token_hash: jeton, type })).error

  return NextResponse.redirect(new URL(ok ? suite : '/compte?lien=invalide', origin))
}
