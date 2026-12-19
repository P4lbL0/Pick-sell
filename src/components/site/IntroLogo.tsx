'use client'

import { useEffect } from 'react'
import { CLE_INTRO } from '@/lib/site'

/**
 * Animation d'arrivée sur le site : l'aiguille du logo fait un tour et se pose,
 * puis le voile s'efface (tout en CSS, voir .ss-intro dans globals.css).
 * Une seule fois par session : le script de app/(site)/layout.tsx la masque ensuite
 * avant le premier affichage. Le layout ne se recharge pas entre deux pages,
 * donc la navigation interne ne la rejoue jamais.
 */
export function IntroLogo() {
  useEffect(() => {
    try {
      sessionStorage.setItem(CLE_INTRO, '1')
    } catch {
      /* stockage indisponible : l'animation rejouera au prochain chargement complet */
    }
  }, [])

  return (
    <div className="ss-intro" aria-hidden="true">
      <div className="ss-intro-logo relative aspect-[882/549] w-[min(56vw,400px)]">
        {/* Images décoratives : <img> simples, SVG hors de l'optimiseur d'images */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/ssaea-logo-sans-aiguille-ivoire.svg" alt="" className="absolute inset-0 h-full w-full" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/aiguille-laiton.svg" alt="" className="ss-intro-aiguille absolute inset-0 h-full w-full" />
      </div>
    </div>
  )
}
