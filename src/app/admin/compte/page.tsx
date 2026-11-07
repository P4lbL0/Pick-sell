'use client'

import React, { useEffect, useState } from 'react'
import { getSupabaseBrowser } from '@/lib/supabase-browser'

const LONGUEUR_MIN = 10

export default function ComptePage() {
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [resultat, setResultat] = useState<{ ok: boolean; texte: string } | null>(null)

  useEffect(() => {
    getSupabaseBrowser().auth.getUser().then(({ data }) => setEmail(data.user?.email ?? ''))
  }, [])

  const enregistrer = async (e: React.FormEvent) => {
    e.preventDefault()
    setResultat(null)
    if (motDePasse.length < LONGUEUR_MIN) {
      setResultat({ ok: false, texte: `Le mot de passe doit faire au moins ${LONGUEUR_MIN} caractères.` })
      return
    }
    if (motDePasse !== confirmation) {
      setResultat({ ok: false, texte: 'Les deux mots de passe ne sont pas identiques.' })
      return
    }
    setEnvoi(true)
    const { error } = await getSupabaseBrowser().auth.updateUser({ password: motDePasse })
    setEnvoi(false)
    if (error) {
      setResultat({
        ok: false,
        texte: error.message.includes('different')
          ? "Choisissez un mot de passe différent de l'actuel."
          : `Le mot de passe n'a pas été changé : ${error.message}`,
      })
      return
    }
    setMotDePasse('')
    setConfirmation('')
    setResultat({ ok: true, texte: 'Mot de passe changé. Il servira dès la prochaine connexion.' })
  }

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Mon compte</h1>
        <p>Changer le mot de passe de connexion à l&apos;admin</p>
      </div>

      <div className="account-card">
        {email && <p className="account-email">Connecté en tant que <strong>{email}</strong></p>}

        {resultat && (
          <div className={`form-message ${resultat.ok ? 'form-message-ok' : 'form-message-error'}`} role="status">
            {resultat.texte}
          </div>
        )}

        <form onSubmit={enregistrer}>
          <div className="form-group">
            <label htmlFor="nouveau-mdp">Nouveau mot de passe</label>
            <input
              id="nouveau-mdp"
              type="password"
              autoComplete="new-password"
              value={motDePasse}
              onChange={e => setMotDePasse(e.target.value)}
              required
            />
            <p className="form-hint">{LONGUEUR_MIN} caractères minimum.</p>
          </div>
          <div className="form-group">
            <label htmlFor="confirmation-mdp">Confirmer le mot de passe</label>
            <input
              id="confirmation-mdp"
              type="password"
              autoComplete="new-password"
              value={confirmation}
              onChange={e => setConfirmation(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={envoi}>
            {envoi ? 'Enregistrement…' : 'Changer le mot de passe'}
          </button>
        </form>
      </div>
    </div>
  )
}
