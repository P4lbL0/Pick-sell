'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { getSupabaseBrowser } from '@/lib/supabase-browser'
import { AdminIcon, type AdminIconName } from '@/components/admin/AdminIcon'
import { EVENEMENT_PASTILLES } from '@/lib/admin-notifications'
import '../../styles/admin.css'

type Pastilles = { devis: number; messages: number; commandes: number }

const navItems: { section: string; links: { href: string; label: string; icon: AdminIconName; external?: boolean; pastille?: keyof Pastilles }[] }[] = [
  {
    section: 'Gestion',
    links: [
      { href: '/admin', label: 'Tableau de bord', icon: 'dashboard' },
      { href: '/admin/stats', label: 'Statistiques & ventes', icon: 'chart' },
      { href: '/admin/commandes', label: 'Commandes', icon: 'euro', pastille: 'commandes' },
      { href: '/admin/products', label: 'Produits', icon: 'box' },
      { href: '/admin/colors', label: 'Coloris', icon: 'palette' },
      { href: '/admin/services', label: 'Services', icon: 'wrench' },
      { href: '/admin/quotes', label: 'Devis', icon: 'receipt', pastille: 'devis' },
      { href: '/admin/messages', label: 'Messages', icon: 'mail', pastille: 'messages' },
    ],
  },
  {
    section: 'Contenu',
    links: [
      { href: '/admin/content', label: 'Blocs de contenu', icon: 'text' },
      { href: '/admin/hero-slides', label: 'Bannières accueil', icon: 'image' },
      { href: '/admin/contacts', label: 'Contacts', icon: 'phone' },
    ],
  },
  {
    section: 'Utilitaires',
    links: [
      { href: '/admin/compte', label: 'Mon compte', icon: 'key' },
      { href: '/', label: 'Voir le site', icon: 'eye', external: true },
    ],
  },
]

function SidebarContent({ pathname, pastilles, onClose }: { pathname: string; pastilles: Pastilles; onClose?: () => void }) {
  return (
    <>
      <div className="admin-logo">
        <h1>SSÆA PARIS</h1>
        <p className="admin-subtitle">Administration</p>
      </div>

      <nav className="admin-nav">
        {navItems.map((section) => (
          <div key={section.section} className="nav-section">
            <h3>{section.section}</h3>
            <ul>
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    className={`nav-link nav-link-row${pathname === link.href ? ' nav-link-active' : ''}`}
                    onClick={onClose}
                  >
                    <AdminIcon name={link.icon} />{link.label}
                    {link.pastille && pastilles[link.pastille] > 0 && (
                      <span className="nav-badge" aria-label={`${pastilles[link.pastille]} nouveau(x)`}>{pastilles[link.pastille]}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="admin-footer">
        <p>v1.1.0</p>
      </div>
    </>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const [pastilles, setPastilles] = useState<Pastilles>({ devis: 0, messages: 0, commandes: 0 })

  // Compteurs des devis et messages non traités : au chargement, à chaque page, et quand une page en change un
  useEffect(() => {
    if (pathname === '/admin/login') return
    let actif = true
    const charger = () => {
      fetch('/api/admin/notifications', { cache: 'no-store' })
        .then(r => (r.ok ? r.json() : null))
        .then(d => { if (actif && d && typeof d.devis === 'number') setPastilles({ commandes: 0, ...d }) })
        .catch(() => {})
    }
    charger()
    window.addEventListener(EVENEMENT_PASTILLES, charger)
    return () => { actif = false; window.removeEventListener(EVENEMENT_PASTILLES, charger) }
  }, [pathname])

  // La page de connexion s'affiche sans la barre latérale
  if (pathname === '/admin/login') return <>{children}</>

  const handleLogout = async () => {
    await getSupabaseBrowser().auth.signOut()
    router.replace('/admin/login')
    router.refresh()
  }

  return (
    <div className="admin-container">
      {/* Sidebar desktop */}
      <aside className="admin-sidebar">
        <SidebarContent pathname={pathname} pastilles={pastilles} />
      </aside>

      {/* Overlay mobile */}
      {menuOpen && (
        <div className="admin-overlay" onClick={() => setMenuOpen(false)} />
      )}

      {/* Drawer mobile */}
      <aside className={`admin-drawer${menuOpen ? ' admin-drawer-open' : ''}`}>
        <button className="drawer-close" onClick={() => setMenuOpen(false)} aria-label="Fermer le menu">
          <AdminIcon name="close" className="nav-icon" />
        </button>
        <SidebarContent pathname={pathname} pastilles={pastilles} onClose={() => setMenuOpen(false)} />
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div className="header-left">
            <button
              className="hamburger-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <span /><span /><span />
            </button>
            <h2>Ssæa Paris, admin</h2>
          </div>
          <div className="header-actions">
            <span className="user-badge">Admin</span>
            <button className="btn-logout" onClick={handleLogout}>Déconnexion</button>
          </div>
        </header>

        <div className="admin-content">
          {children}
        </div>
      </main>
    </div>
  )
}
