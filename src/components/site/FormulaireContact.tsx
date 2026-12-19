'use client'

import { useState } from 'react'
import { Icon } from '@/components/common/Icon'

/** Formulaire de la page Contact : le message arrive dans l'admin (Messages). */
export function FormulaireContact() {
  const [envoi, setEnvoi] = useState(false)
  const [envoye, setEnvoye] = useState(false)
  const [erreur, setErreur] = useState('')

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formulaire = e.currentTarget
    const f = new FormData(formulaire)
    setEnvoi(true)
    setErreur('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.get('nom'),
          email: f.get('email'),
          subject: f.get('sujet'),
          message: f.get('message'),
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'L’envoi a échoué, réessayez dans un instant.')
      formulaire.reset()
      setEnvoye(true)
    } catch (err) {
      setErreur(err instanceof Error ? err.message : 'L’envoi a échoué, réessayez dans un instant.')
    } finally {
      setEnvoi(false)
    }
  }

  if (envoye) {
    return (
      <div role="status" className="flex flex-col items-start gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-encre text-ivoire-clair">
          <Icon name="envoi" className="h-6 w-6" epaisseur={1.6} />
        </span>
        <p className="font-display text-[26px] leading-tight">Message envoyé</p>
        <p className="text-[15px] leading-relaxed text-pierre">Merci, nous vous répondons par email, en général sous 24 h.</p>
        <button type="button" onClick={() => setEnvoye(false)} className="border-b border-encre py-1 text-[15px]">
          Écrire un autre message
        </button>
      </div>
    )
  }

  const champ =
    'min-h-12 w-full rounded-xl border border-encre/20 bg-white px-3.5 text-[15px] font-normal text-encre focus:border-encre focus:outline-none focus:ring-2 focus:ring-laiton/40'

  return (
    <form onSubmit={envoyer} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-medium">
        Nom
        <input name="nom" type="text" required maxLength={200} autoComplete="name" className={champ} />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="vous@exemple.fr" className={champ} />
      </label>
      <label className="grid gap-2 text-sm font-medium sm:col-span-2">
        Sujet (facultatif)
        <input name="sujet" type="text" maxLength={200} placeholder="Une montre de la collection, une commande…" className={champ} />
      </label>
      <label className="grid gap-2 text-sm font-medium sm:col-span-2">
        Message
        <textarea name="message" required rows={6} maxLength={5000} className={`${champ} resize-y py-3`} />
      </label>
      {erreur && <p role="alert" className="text-sm text-[#9B1C1C] sm:col-span-2">{erreur}</p>}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button
          type="submit"
          disabled={envoi}
          className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-encre px-7 text-[15px] font-medium text-ivoire-clair transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          <Icon name="envoi" className="h-[18px] w-[18px]" epaisseur={1.7} />
          {envoi ? 'Envoi…' : 'Envoyer le message'}
        </button>
        <p className="text-[13px] text-pierre">Vos coordonnées servent uniquement à vous répondre.</p>
      </div>
    </form>
  )
}
