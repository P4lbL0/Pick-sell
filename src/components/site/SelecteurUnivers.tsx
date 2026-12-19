'use client'

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

const UNIVERS = [
  { id: 'creation', label: 'Création', fond: '#E6DCC8' },
  { id: 'collection', label: 'Collection', fond: '#F5F1EA' },
  { id: 'services', label: 'Services', fond: '#DCE3EA' },
] as const

type IdUnivers = (typeof UNIVERS)[number]['id']

/**
 * Pilule à 3 choix posée à cheval entre la bannière et le contenu (comme Mercedes) :
 * chaque univers a son fond. Les panneaux sont rendus côté serveur et seulement affichés ici.
 */
export function SelecteurUnivers({ panneaux }: { panneaux: Record<IdUnivers, ReactNode> }) {
  const [actif, setActif] = useState<IdUnivers>('collection')
  const boutons = useRef<(HTMLButtonElement | null)[]>([])
  const fond = UNIVERS.find(u => u.id === actif)?.fond

  // Flèches gauche/droite entre les onglets (motif d'onglets accessible)
  const clavier = (e: KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const suivant = (i + (e.key === 'ArrowRight' ? 1 : UNIVERS.length - 1)) % UNIVERS.length
    setActif(UNIVERS[suivant].id)
    boutons.current[suivant]?.focus()
  }

  return (
    <div className="relative text-encre transition-colors duration-500" style={{ backgroundColor: fond }}>
      <div className="relative z-10 flex -translate-y-1/2 justify-center px-4">
        <div role="tablist" aria-label="Univers" className="inline-flex gap-1 rounded-full bg-ivoire-clair p-1.5 shadow-[0_12px_32px_rgba(0,0,0,.28)]">
          {UNIVERS.map((u, i) => (
            <button
              key={u.id}
              ref={el => { boutons.current[i] = el }}
              role="tab"
              id={`onglet-${u.id}`}
              aria-selected={actif === u.id}
              aria-controls={`univers-${u.id}`}
              tabIndex={actif === u.id ? 0 : -1}
              onClick={() => setActif(u.id)}
              onKeyDown={e => clavier(e, i)}
              className={`min-h-[46px] rounded-full px-4 text-[15px] font-medium tracking-wide transition-colors duration-300 sm:px-7 ${
                actif === u.id ? 'bg-noir text-ivoire-clair' : 'text-encre hover:bg-black/5'
              }`}
            >
              {u.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pb-24 pt-4 sm:px-8 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          {UNIVERS.map(u => (
            <div key={u.id} role="tabpanel" id={`univers-${u.id}`} aria-labelledby={`onglet-${u.id}`} hidden={actif !== u.id}>
              {panneaux[u.id]}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
