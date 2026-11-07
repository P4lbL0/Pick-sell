'use client'

import React, { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { AdminIcon, type AdminIconName } from '@/components/admin/AdminIcon'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    services: 0,
    contentBlocks: 0,
    heroSlides: 0,
    quoteRequests: 0,
    messages: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [products, services, content, slides] = await Promise.all([
          supabase.from('products').select('count', { count: 'exact', head: true }),
          supabase.from('services').select('count', { count: 'exact', head: true }),
          supabase.from('content_blocks').select('count', { count: 'exact', head: true }),
          supabase.from('hero_slides').select('count', { count: 'exact', head: true }),
        ])

        // Devis et messages non traités (route admin, clé service)
        const notifRes = await fetch('/api/admin/notifications', { cache: 'no-store' })
        const notif = notifRes.ok ? await notifRes.json() : { devis: 0, messages: 0 }

        setStats({
          products: products.count || 0,
          services: services.count || 0,
          contentBlocks: content.count || 0,
          heroSlides: slides.count || 0,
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
    { icon: 'receipt', label: 'Nouveaux devis', value: stats.quoteRequests, sub: 'en attente', href: '/admin/quotes' },
    { icon: 'mail', label: 'Nouveaux messages', value: stats.messages, sub: 'non lus', href: '/admin/messages' },
    { icon: 'box', label: 'Produits', value: stats.products, sub: 'articles en ligne', href: '/admin/products' },
    { icon: 'wrench', label: 'Services', value: stats.services, sub: 'services disponibles', href: '/admin/services' },
    { icon: 'text', label: 'Contenus', value: stats.contentBlocks, sub: 'blocs texte', href: '/admin/content' },
    { icon: 'image', label: 'Bannières', value: stats.heroSlides, sub: "slides d'accueil", href: '/admin/hero-slides' },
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
          <Link href="/admin/services" className="btn btn-secondary">+ Ajouter un service</Link>
          <Link href="/admin/content" className="btn btn-secondary">+ Ajouter du contenu</Link>
          <Link href="/admin/hero-slides" className="btn btn-secondary">+ Ajouter une bannière</Link>
        </div>
      </div>
    </div>
  )
}
