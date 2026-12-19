'use client'

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { adminApi } from '@/lib/admin-api'
import { rafraichirPastilles } from '@/lib/admin-notifications'
import { AdminIcon } from '@/components/admin/AdminIcon'
import { STATUTS_COMMANDE } from '@/lib/boutique'
import type { Commande, StatutCommande } from '@/lib/types'
import { formatPrice } from '@/utils/constants'

type Filtre = 'a-traiter' | 'attente' | 'terminees' | 'annulees' | 'toutes'

const FILTRES: { value: Filtre; label: string; statuts: StatutCommande[] | null }[] = [
  { value: 'a-traiter', label: 'À traiter', statuts: ['demande', 'payee', 'a_verifier'] },
  { value: 'attente', label: 'Paiement en cours', statuts: ['attente_paiement'] },
  { value: 'terminees', label: 'Terminées', statuts: ['expediee', 'remise'] },
  { value: 'annulees', label: 'Annulées', statuts: ['annulee'] },
  { value: 'toutes', label: 'Toutes', statuts: null },
]

// Date fixe en français, sans dépendre de la langue du navigateur
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
function formaterDate(iso: string) {
  const d = new Date(iso)
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()} à ${hh}h${mm}`
}

function NoteAdmin({ commande, onEnregistree }: { commande: Commande; onEnregistree: (note: string) => Promise<void> }) {
  const [note, setNote] = useState(commande.note_admin ?? '')
  const modifiee = note !== (commande.note_admin ?? '')
  return (
    <div className="order-note">
      <label htmlFor={`note-${commande.id}`}>Note interne (numéro de suivi, échange avec le client…)</label>
      <textarea id={`note-${commande.id}`} rows={2} value={note} onChange={e => setNote(e.target.value)} maxLength={2000} />
      {modifiee && (
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => onEnregistree(note)}>
          <AdminIcon name="check" /> Enregistrer la note
        </button>
      )}
    </div>
  )
}

export default function CommandesPage() {
  const [commandes, setCommandes] = useState<Commande[]>([])
  const [filtre, setFiltre] = useState<Filtre>('a-traiter')
  const [loading, setLoading] = useState(true)
  const [erreur, setErreur] = useState('')
  const [enCours, setEnCours] = useState<string | null>(null)
  // Incrémenté pour recharger la liste après une action
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let actif = true
    adminApi<Commande[]>('orders')
      .then(async data => {
        if (!actif) return
        setCommandes(data)
        setErreur('')
        // Les nouvelles commandes restent surlignées à l'écran mais ne comptent plus dans la pastille
        const nonVues = data.filter(c => !c.vu_admin)
        if (nonVues.length > 0) {
          await Promise.all(nonVues.map(c => adminApi('orders', { method: 'PUT', body: { id: c.id, vu_admin: true } })))
          rafraichirPastilles()
        }
      })
      .catch(e => { if (actif) setErreur(e instanceof Error ? e.message : 'Erreur de chargement') })
      .finally(() => { if (actif) setLoading(false) })
    return () => { actif = false }
  }, [version])

  const visibles = useMemo(() => {
    const statuts = FILTRES.find(f => f.value === filtre)?.statuts
    return statuts ? commandes.filter(c => statuts.includes(c.statut)) : commandes
  }, [commandes, filtre])

  const compte = (f: (typeof FILTRES)[number]) =>
    f.statuts ? commandes.filter(c => f.statuts!.includes(c.statut)).length : commandes.length

  const agir = useCallback(async (c: Commande, action: () => Promise<unknown>) => {
    setEnCours(c.id)
    try {
      await action()
      setErreur('')
      rafraichirPastilles()
      setVersion(v => v + 1)
    } catch (e) {
      setErreur(e instanceof Error ? e.message : 'Erreur')
    } finally {
      setEnCours(null)
    }
  }, [])

  const changerStatut = (c: Commande, statut: StatutCommande) =>
    agir(c, () => adminApi('orders', { method: 'PUT', body: { id: c.id, statut } }))

  const marquerPayee = (c: Commande) => {
    if (!confirm(`Marquer la commande ${c.numero} comme payée ? Le stock des pièces sera décompté.`)) return
    agir(c, () => adminApi('orders/valider', { method: 'POST', body: { id: c.id } }))
  }

  const annuler = (c: Commande) => {
    const deja = c.statut === 'payee' || c.statut === 'a_verifier'
    const texte = deja
      ? `Annuler la commande ${c.numero} ? Le remboursement se fait depuis Stripe et le stock n'est pas remis automatiquement.`
      : `Annuler la commande ${c.numero} ?`
    if (!confirm(texte)) return
    changerStatut(c, 'annulee')
  }

  const enregistrerNote = (c: Commande) => (note: string) =>
    agir(c, () => adminApi('orders', { method: 'PUT', body: { id: c.id, note_admin: note.trim() || null } }))

  const ecrire = (c: Commande) =>
    `mailto:${c.email}?subject=${encodeURIComponent(`Votre commande ${c.numero}`)}`

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Commandes</h1>
        <p>Paiements par carte et demandes de commande envoyées depuis le panier</p>
      </div>

      <div className="filter-pills" role="group" aria-label="Filtrer les commandes">
        {FILTRES.map(f => (
          <button
            key={f.value}
            type="button"
            className={`btn-range${filtre === f.value ? ' btn-range-active' : ''}`}
            onClick={() => setFiltre(f.value)}
          >
            {f.label}{!loading && ` (${compte(f)})`}
          </button>
        ))}
      </div>

      {erreur && <div className="form-message form-message-error">{erreur}</div>}

      {loading ? (
        <div className="loading">Chargement des commandes...</div>
      ) : visibles.length === 0 ? (
        <div className="empty-state">
          {filtre === 'a-traiter' ? 'Aucune commande à traiter.' : 'Aucune commande.'}
        </div>
      ) : (
        <div className="message-list">
          {visibles.map(c => {
            const occupe = enCours === c.id
            const a = c.adresse
            return (
              <article key={c.id} className={`message-card${c.vu_admin ? '' : ' message-card-new'}`}>
                <div className="message-head">
                  <div>
                    <div className="message-from">
                      {c.numero} · {formatPrice(Number(c.total))}
                    </div>
                    <div className="message-date">{formaterDate(c.created_at)}</div>
                  </div>
                  <span className={`order-status order-status-${c.statut}`}>{STATUTS_COMMANDE[c.statut]}</span>
                </div>

                <div className="order-grid">
                  <div>
                    <p className="order-label">Client</p>
                    {c.nom && <p className="order-value">{c.nom}</p>}
                    <a className="message-email" href={`mailto:${c.email}`}>{c.email}</a>
                    {c.telephone && <p className="order-value"><a href={`tel:${c.telephone}`}>{c.telephone}</a></p>}
                  </div>
                  <div>
                    <p className="order-label">Livraison</p>
                    <p className="order-value">
                      {c.livraison === 'colissimo' ? 'Colissimo suivi' : 'Remise en main propre'}
                      {Number(c.frais_livraison) > 0 && ` · ${formatPrice(Number(c.frais_livraison))}`}
                    </p>
                    {a && (
                      <p className="order-value order-address">
                        {[a.nom, a.ligne1, a.ligne2, [a.code_postal, a.ville].filter(Boolean).join(' '), a.pays]
                          .filter(Boolean)
                          .join('\n')}
                      </p>
                    )}
                  </div>
                </div>

                <ul className="order-items">
                  {(c.order_items ?? []).map(i => (
                    <li key={i.id}>
                      <span>{i.quantite} × {i.titre}</span>
                      <span>{formatPrice(Number(i.prix_unitaire) * i.quantite)}</span>
                    </li>
                  ))}
                </ul>

                {c.statut === 'a_verifier' && (
                  <p className="order-alert">
                    Paiement reçu alors qu&apos;une pièce n&apos;était plus en stock : vérifiez le stock, puis expédiez ou remboursez depuis Stripe.
                  </p>
                )}

                <NoteAdmin key={c.note_admin ?? ''} commande={c} onEnregistree={enregistrerNote(c)} />

                <div className="message-actions">
                  <a className="btn btn-primary btn-sm" href={ecrire(c)}>
                    <AdminIcon name="reply" /> Écrire au client
                  </a>
                  {c.statut === 'demande' && (
                    <button type="button" className="btn btn-secondary btn-sm" disabled={occupe} onClick={() => marquerPayee(c)}>
                      <AdminIcon name="euro" /> Marquer payée
                    </button>
                  )}
                  {(c.statut === 'payee' || c.statut === 'a_verifier') && (
                    c.livraison === 'colissimo' ? (
                      <button type="button" className="btn btn-secondary btn-sm" disabled={occupe} onClick={() => changerStatut(c, 'expediee')}>
                        <AdminIcon name="box" /> Marquer expédiée
                      </button>
                    ) : (
                      <button type="button" className="btn btn-secondary btn-sm" disabled={occupe} onClick={() => changerStatut(c, 'remise')}>
                        <AdminIcon name="check" /> Marquer remise
                      </button>
                    )
                  )}
                  {c.statut !== 'annulee' && c.statut !== 'expediee' && c.statut !== 'remise' && (
                    <button type="button" className="btn btn-secondary btn-sm" disabled={occupe} onClick={() => annuler(c)}>
                      <AdminIcon name="close" /> Annuler
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
