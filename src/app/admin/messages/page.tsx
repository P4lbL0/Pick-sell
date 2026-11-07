'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { adminApi } from '@/lib/admin-api'
import { rafraichirPastilles } from '@/lib/admin-notifications'
import { AdminIcon } from '@/components/admin/AdminIcon'

interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string | null
  message: string
  status: string
  created_at: string
}

type Filtre = 'all' | 'new' | 'read'

const FILTRES: { value: Filtre; label: string }[] = [
  { value: 'new', label: 'Non lus' },
  { value: 'read', label: 'Lus' },
  { value: 'all', label: 'Tous' },
]

// Date fixe en français, sans dépendre de la langue du navigateur
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
function formaterDate(iso: string) {
  const d = new Date(iso)
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()} à ${hh}h${mm}`
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [filtre, setFiltre] = useState<Filtre>('new')
  const [loading, setLoading] = useState(true)
  const [erreur, setErreur] = useState('')
  // Incrémenté pour recharger la liste après une action
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let actif = true
    adminApi<ContactMessage[]>(`contact-messages?status=${filtre}`)
      .then(data => { if (actif) { setMessages(data); setErreur('') } })
      .catch(e => { if (actif) setErreur(e instanceof Error ? e.message : 'Erreur de chargement') })
      .finally(() => { if (actif) setLoading(false) })
    return () => { actif = false }
  }, [filtre, version])

  const recharger = useCallback(() => {
    rafraichirPastilles()
    setVersion(v => v + 1)
  }, [])

  const changerStatut = async (m: ContactMessage, status: 'new' | 'read') => {
    try {
      await adminApi('contact-messages', { method: 'PUT', body: { id: m.id, status } })
      recharger()
    } catch (e) {
      setErreur(e instanceof Error ? e.message : 'Erreur')
    }
  }

  const supprimer = async (m: ContactMessage) => {
    if (!confirm(`Supprimer le message de ${m.name} ?`)) return
    try {
      await adminApi(`contact-messages?id=${encodeURIComponent(m.id)}`, { method: 'DELETE' })
      recharger()
    } catch (e) {
      setErreur(e instanceof Error ? e.message : 'Erreur')
    }
  }

  const repondre = (m: ContactMessage) => {
    const sujet = encodeURIComponent(`Re: ${m.subject || 'Votre message à Pick Sell'}`)
    return `mailto:${m.email}?subject=${sujet}`
  }

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Messages</h1>
        <p>Messages envoyés depuis le formulaire de la page Contact</p>
      </div>

      <div className="filter-pills" role="group" aria-label="Filtrer les messages">
        {FILTRES.map(f => (
          <button
            key={f.value}
            type="button"
            className={`btn-range${filtre === f.value ? ' btn-range-active' : ''}`}
            onClick={() => { setLoading(true); setFiltre(f.value) }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {erreur && <div className="form-message form-message-error">{erreur}</div>}

      {loading ? (
        <div className="loading">Chargement des messages...</div>
      ) : messages.length === 0 ? (
        <div className="empty-state">
          {filtre === 'new' ? 'Aucun message non lu.' : 'Aucun message.'}
        </div>
      ) : (
        <div className="message-list">
          {messages.map(m => (
            <article key={m.id} className={`message-card${m.status === 'new' ? ' message-card-new' : ''}`}>
              <div className="message-head">
                <div>
                  <div className="message-from">{m.name}</div>
                  <a className="message-email" href={`mailto:${m.email}`}>{m.email}</a>
                </div>
                <div className="message-date">{formaterDate(m.created_at)}</div>
              </div>
              {m.subject && <p className="message-subject">{m.subject}</p>}
              <p className="message-body">{m.message}</p>
              <div className="message-actions">
                <a className="btn btn-primary btn-sm" href={repondre(m)}>
                  <AdminIcon name="reply" /> Répondre par email
                </a>
                {m.status === 'new' ? (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => changerStatut(m, 'read')}>
                    <AdminIcon name="check" /> Marquer comme lu
                  </button>
                ) : (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => changerStatut(m, 'new')}>
                    <AdminIcon name="mail" /> Marquer non lu
                  </button>
                )}
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => supprimer(m)}>
                  <AdminIcon name="trash" /> Supprimer
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
