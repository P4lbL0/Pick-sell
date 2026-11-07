'use client'

import { useEffect, useRef } from 'react'

const SOURCES = {
  // Pub de la montre phare (rendu Blender, dossier Desktop/Projet/render), recadrée et compressée
  paysage: '/videos/montre-phare-paysage.mp4', // 1080×810, cadrée sur le cadran
  portrait: '/videos/montre-phare-portrait.mp4', // 720×1280, montre entière
}

/**
 * Vidéo de fond de la bannière Horlogerie, en boucle et sans son.
 * - choisit la version horizontale ou verticale selon la forme de la bannière (un seul fichier téléchargé) ;
 * - ne tourne que si la bannière est visible et l'onglet ouvert ;
 * - remplacée par une image fixe si le visiteur a demandé à réduire les animations (voir .hero-video dans globals.css).
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    const cadre = video?.parentElement
    if (!video || !cadre) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const { width, height } = cadre.getBoundingClientRect()
    video.src = width / Math.max(height, 1) < 0.9 ? SOURCES.portrait : SOURCES.paysage

    let visible = false
    const synchroniser = () => {
      if (visible && !document.hidden) video.play().catch(() => {})
      else video.pause()
    }
    const observer = new IntersectionObserver(([entree]) => {
      visible = entree.isIntersecting
      synchroniser()
    }, { threshold: 0.1 })
    observer.observe(cadre)
    document.addEventListener('visibilitychange', synchroniser)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', synchroniser)
      video.pause()
    }
  }, [])

  return (
    <div className="hero-video absolute inset-0" aria-hidden="true">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  )
}
