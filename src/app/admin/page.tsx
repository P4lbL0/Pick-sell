'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { AdminIcon, type AdminIconName } from '@/components/admin/AdminIcon'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    commandes: 0,
    quoteRequests: 0,
    messages: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Articles en vente sur le site, et en parallèle devis, messages et commandes non traités (route admin, clé service)
        const [products, notifRes] = await Promise.all([
          supabase.from('products').select('count', { count: 'exact', head: true }).eq('universe', 'horlogerie').gt('stock', 0),
          fetch('/api/admin/notifications', { cache: 'no-store' }),
        ])
        const notif = notifRes.ok ? await notifRes.json() : { devis: 0, messages: 0, commandes: 0 }

        setStats({
          products: products.count || 0,
          commandes: notif.commandes || 0,
          quoteRequests: notif.devis || 0,
          messages: notif.messages || 0,
        })
      } catch (error) {
        console.error('Erreur lors du chargement des stats:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const statCards: { icon: AdminIconName; label: string; value: number; sub: string; href: string }[] = [
    { icon: 'euro', label: 'Commandes', value: stats.commandes, sub: 'à traiter', href: '/admin/commandes' },
    { icon: 'receipt', label: 'Nouveaux devis', value: stats.quoteRequests, sub: 'en attente', href: '/admin/quotes' },
    { icon: 'mail', label: 'Nouveaux messages', value: stats.messages, sub: 'non lus', href: '/admin/messages' },
    { icon: 'box', label: 'Produits', value: stats.products, sub: 'en vente sur le site', href: '/admin/products' },
  ]

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Tableau de bord</h1>
        <p>Vue d&apos;ensemble de votre site</p>
      </div>

      {loading ? (
        <div className="loading">Chargement des données...</div>
      ) : (
        <div className="stats-grid">
          {statCards.map(card => (
            <Link key={card.href} href={card.href} style={{ textDecoration: 'none' }}>
              <div className="stat-card" style={{ cursor: 'pointer' }}>
                <div className="stat-icon"><AdminIcon name={card.icon} className="" /></div>
                <div className="stat-content">
                  <h3>{card.label}</h3>
                  <p className="stat-number">{card.value}</p>
                  <p className="stat-label">{card.sub}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="quick-actions">
        <h2>Actions rapides</h2>
        <div className="action-buttons">
          <Link href="/admin/products" className="btn btn-primary">+ Ajouter un produit</Link>
          <Link href="/admin/commandes" className="btn btn-secondary">Voir les commandes</Link>
        </div>
      </div>
    </div>
  )
}
