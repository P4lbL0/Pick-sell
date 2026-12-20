'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { adminApi } from '@/lib/admin-api'
import type { ServiceQuote, QuoteRequest, QuoteFormConfig } from '@/lib/types'
import QuoteForm from '@/components/admin/QuoteForm'
import QuoteTable from '@/components/admin/QuoteTable'
import QuoteRequestTable from '@/components/admin/QuoteRequestTable'
import QuoteFormConfigEditor from '@/components/admin/QuoteFormConfigEditor'
import { rafraichirPastilles } from '@/lib/admin-notifications'

type Tab = 'requests' | 'pricing' | 'config'

export default function QuotesPage() {
  const [activeTab, setActiveTab] = useState<Tab>('requests')

  // ── Tab: Demandes reçues ──────────────────────────────────────────────────
  const [requests, setRequests] = useState<QuoteRequest[]>([])
  const [reqLoading, setReqLoading] = useState(true)
  const [filterReqUniverse, setFilterReqUniverse] = useState<'all' | 'horlogerie' | 'informatique'>('all')
  const [filterReqType, setFilterReqType] = useState<'all' | 'repair' | 'custom' | 'buyback'>('all')
  const [filterReqStatus, setFilterReqStatus] = useState<'all' | QuoteRequest['status']>('all')

  const fetchRequests = async () => {
    setReqLoading(true)
    try {
      const qs = new URLSearchParams()
      if (filterReqUniverse) qs.set('universe', filterReqUniverse)
      if (filterReqType) qs.set('service_type', filterReqType)
      if (filterReqStatus) qs.set('status', filterReqStatus)
      const res = await fetch('/api/admin/quote-requests?' + qs.toString())
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed')
      setRequests((json.data as QuoteRequest[]) || [])
    } catch (err) {
      console.error('Erreur chargement demandes:', err)
    } finally {
      setReqLoading(false)
    }
  }

  useEffect(() => {
    if (activeTab === 'requests') fetchRequests()
  }, [activeTab, filterReqUniverse, filterReqType, filterReqStatus])

  const handleStatusChange = async (id: string, status: QuoteRequest['status']) => {
    try {
      const res = await fetch('/api/admin/quote-requests', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed')
      setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
      rafraichirPastilles()
    } catch (err) {
      console.error('Erreur update statut:', err)
    }
  }

  const handleNotesChange = async (id: string, notes: string) => {
    try {
      const res = await fetch('/api/admin/quote-requests', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, notes }) })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Failed')
      setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, notes } : r)))
    } catch (err) {
      console.error('Erreur update notes:', err)
    }
  }

  // ── Tab: Grilles tarifaires ──────────────────────────────────────────────
  const [quotes, setQuotes] = useState<ServiceQuote[]>([])
  const [pricingLoading, setPricingLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingQuote, setEditingQuote] = useState<ServiceQuote | null>(null)
  const [filterUniverse, setFilterUniverse] = useState<'all' | 'horlogerie' | 'informatique'>('all')
  const [filterType, setFilterType] = useState<'all' | 'repair' | 'custom' | 'buyback'>('all')

  const fetchQuotes = async () => {
    setPricingLoading(true)
    try {
      setQuotes(await adminApi<ServiceQuote[]>(`service-quotes?universe=${filterUniverse}&service_type=${filterType}`))
    } catch (err) {
      console.error('Erreur chargement grilles:', err)
    } finally {
      setPricingLoading(false)
    }
  }

  useEffect(() => {
    if (activeTab === 'pricing') fetchQuotes()
  }, [activeTab, filterUniverse, filterType])

  const handleDeleteQuote = async (id: string) => {
    if (!confirm('Supprimer ce devis ?')) return
    try {
      await adminApi(`service-quotes?id=${id}`, { method: 'DELETE' })
      setQuotes(quotes.filter((q) => q.id !== id))
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Erreur lors de la suppression')
    }
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditingQuote(null)
    fetchQuotes()
  }

  // ── Tab: Configuration formulaires ──────────────────────────────────────
  const [configs, setConfigs] = useState<QuoteFormConfig[]>([])
  const [configLoading, setConfigLoading] = useState(false)

  const fetchConfigs = async () => {
    setConfigLoading(true)
    try {
      const { data, error } = await supabase.from('quote_form_configs').select('*')
      if (error) throw error
      setConfigs((data as unknown as QuoteFormConfig[]) || [])
    } catch (err) {
      console.error('Erreur chargement configs:', err)
    } finally {
      setConfigLoading(false)
    }
  }

  useEffect(() => {
    if (activeTab === 'config') fetchConfigs()
  }, [activeTab])

  // ────────────────────────────────────────────────────────────────────────
  const tabStyle = (tab: Tab) => ({
    padding: '10px 20px',
    border: 'none',
    borderBottom: activeTab === tab ? '3px solid var(--primary-color, #6366f1)' : '3px solid transparent',
    background: 'none',
    cursor: 'pointer',
    fontWeight: activeTab === tab ? 700 : 400,
    fontSize: '0.95rem',
    color: activeTab === tab ? 'var(--primary-color, #6366f1)' : '#555',
    transition: 'all 0.15s',
  })

  return (
    <div className="admin-page">
      <div className="page-header">
        <div>
          <h1>Devis</h1>
          <p>Gérez les demandes clients et les grilles tarifaires</p>
        </div>
        {activeTab === 'pricing' && (
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Fermer' : '+ Nouvelle grille'}
          </button>
        )}
      </div>

      {/* Onglets */}
      <div style={{ display: 'flex', borderBottom: '1px solid #e5e7eb', marginBottom: 24, gap: 4 }}>
        <button style={tabStyle('requests')} onClick={() => setActiveTab('requests')}>
          Demandes reçues
          {requests.length > 0 && activeTab !== 'requests' && (
            <span
              style={{
                marginLeft: 6,
                background: '#ef4444',
                color: '#fff',
                borderRadius: 10,
                padding: '1px 7px',
                fontSize: '0.75rem',
              }}
            >
              {requests.filter((r) => r.status === 'new').length || ''}
            </span>
          )}
        </button>
        <button style={tabStyle('pricing')} onClick={() => setActiveTab('pricing')}>
          Grilles tarifaires
        </button>
        {/* Onglet « Formulaires » retiré le 2026-12-20 : il réglait les formulaires de l'ancien site.
            Le code ci-dessous reste ; remettre un bouton setActiveTab('config') pour le réafficher. */}
      </div>

      {/* ── Demandes reçues ── */}
      {activeTab === 'requests' && (
        <>
          <div className="filters">
            <select
              value={filterReqUniverse}
              onChange={(e) => setFilterReqUniverse(e.target.value as typeof filterReqUniverse)}
              className="filter-select"
            >
              <option value="all">Tous les univers</option>
              <option value="horlogerie">Horlogerie</option>
              <option value="informatique">Informatique</option>
            </select>
            <select
              value={filterReqType}
              onChange={(e) => setFilterReqType(e.target.value as typeof filterReqType)}
              className="filter-select"
            >
              <option value="all">Tous les types</option>
              <option value="repair">Réparation</option>
              <option value="custom">Personnalisation</option>
              <option value="buyback">Reprise</option>
            </select>
            <select
              value={filterReqStatus}
              onChange={(e) => setFilterReqStatus(e.target.value as typeof filterReqStatus)}
              className="filter-select"
            >
              <option value="all">Tous les statuts</option>
              <option value="new">Nouveau</option>
              <option value="read">Lu</option>
              <option value="in_progress">En cours</option>
              <option value="done">Traité</option>
              <option value="rejected">Refusé</option>
            </select>
          </div>
          {reqLoading ? (
            <div className="loading">Chargement des demandes...</div>
          ) : (
            <QuoteRequestTable
              requests={requests}
              onStatusChange={handleStatusChange}
              onNotesChange={handleNotesChange}
            />
          )}
        </>
      )}

      {/* ── Grilles tarifaires ── */}
      {activeTab === 'pricing' && (
        <>
          <div className="filters">
            <select
              value={filterUniverse}
              onChange={(e) => setFilterUniverse(e.target.value as typeof filterUniverse)}
              className="filter-select"
            >
              <option value="all">Tous les univers</option>
              <option value="horlogerie">Horlogerie</option>
              <option value="informatique">Informatique</option>
            </select>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as typeof filterType)}
              className="filter-select"
            >
              <option value="all">Tous les types</option>
              <option value="repair">Réparation</option>
              <option value="custom">Personnalisation</option>
              <option value="buyback">Reprise</option>
            </select>
          </div>
          {showForm && <QuoteForm quote={editingQuote} onClose={handleFormClose} />}
          {pricingLoading ? (
            <div className="loading">Chargement des grilles...</div>
          ) : (
            <QuoteTable
              quotes={quotes}
              onEdit={(q) => { setEditingQuote(q); setShowForm(true) }}
              onDelete={handleDeleteQuote}
            />
          )}
        </>
      )}

      {/* ── Configuration formulaires ── */}
      {activeTab === 'config' && (
        <>
          {configLoading ? (
            <div className="loading">Chargement des configurations...</div>
          ) : (
            <QuoteFormConfigEditor configs={configs} onSaved={fetchConfigs} />
          )}
        </>
      )}
    </div>
  )
}
