'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { getSupabaseBrowser } from '@/lib/supabase-browser'

/** Connexion sans mot de passe : un lien valable 1 heure est envoyé par email. */
export function ConnexionClient() {
  const [etat, setEtat] = useState<'saisie' | 'envoi' | 'envoye'>('saisie')
  const [erreur, setErreur] = useState('')

  const envoyer = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const email = String(new FormData(e.currentTarget).get('email') ?? '').trim()
    setEtat('envoi')
    setErreur('')
    const { error } = await getSupabaseBrowser().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/confirm?next=/compte` },
    })
    if (error) {
      setErreur(error.status === 429 ? 'Trop de demandes : réessayez dans quelques minutes.' : 'Le lien n’a pas pu être envoyé. Vérifiez l’adresse.')
      setEtat('saisie')
      return
    }
    setEtat('envoye')
  }

  if (etat === 'envoye') {
    return (
      <p role="status" className="rounded-[20px] bg-white p-6 leading-relaxed">
        <strong className="font-semibold">Lien envoyé.</strong> Ouvrez l’email reçu sur cet appareil et cliquez sur le lien pour
        accéder à vos commandes. Pensez à regarder dans les indésirables.
      </p>
    )
  }

  return (
    <form onSubmit={envoyer} className="grid gap-4 rounded-[20px] bg-white p-6">
      <label className="grid gap-2 text-sm font-medium">
        Adresse email utilisée pour vos commandes
        <input name="email" type="email" required autoComplete="email" placeholder="vous@exemple.fr" className="min-h-12 rounded-xl border border-encre/25 px-4 text-[15px] font-normal" />
      </label>
      {erreur && <p role="alert" className="text-sm text-[#8A2E1F]">{erreur}</p>}
      <button type="submit" disabled={etat === 'envoi'} className="min-h-12 rounded-full bg-encre px-7 font-medium text-ivoire disabled:opacity-50">
        {etat === 'envoi' ? 'Envoi…' : 'Recevoir le lien de connexion'}
      </button>
    </form>
  )
}

export function Deconnexion() {
  const router = useRouter()
  return (
    <button
      type="button"
      onClick={async () => {
        await getSupabaseBrowser().auth.signOut()
        router.refresh()
      }}
      className="min-h-11 border-b border-encre text-sm font-medium"
    >
      Se déconnecter
    </button>
  )
}
