'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ajouterAuPanier, usePanier } from '@/lib/panier'

interface Props {
  id: string
  titre: string
  prix: string
  image: string
  stock: number
}

const bouton = 'inline-flex items-center justify-center rounded-full bg-encre font-medium text-ivoire transition-opacity hover:opacity-90'

/**
 * Bouton « Ajouter au panier » de la fiche, et sa barre fixe en bas d'écran (comme Omega) :
 * la barre reste cachée tant que le vrai bouton est visible ou plus bas dans la page.
 */
export function AchatProduit({ id, titre, prix, image, stock }: Props) {
  const dansPanier = usePanier().find(l => l.id === id)?.quantite ?? 0
  const complet = dansPanier >= Math.min(stock, 20)
  const zone = useRef<HTMLDivElement>(null)
  const [barreVisible, setBarreVisible] = useState(false)

  useEffect(() => {
    const el = zone.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    // Marge du haut = en-tête collant : un bouton passé dessous n'est plus visible.
    // Moins de la moitié du bouton à l'écran, par le haut : la barre prend le relais.
    const entete = document.querySelector('header')?.offsetHeight ?? 0
    const obs = new IntersectionObserver(
      ([e]) => setBarreVisible(e.intersectionRatio < 0.5 && e.boundingClientRect.top < entete),
      { rootMargin: `-${entete}px 0px 0px 0px`, threshold: [0, 0.5, 1] },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const action = (taille: string) =>
    complet ? (
      <Link href="/panier" className={`${bouton} ${taille}`}>Voir le panier</Link>
    ) : (
      <button type="button" onClick={() => ajouterAuPanier(id, stock)} className={`${bouton} ${taille}`}>
        Ajouter au panier
      </button>
    )

  return (
    <>
      <div ref={zone}>{action('min-h-14 w-full text-base tracking-[0.02em]')}</div>

      <div role="status">
        {dansPanier > 0 && (
          <p className="ss-apparition mt-3.5 flex flex-wrap justify-between gap-3 rounded-[14px] bg-white px-[18px] py-3.5 text-sm">
            <span>{complet && stock === 1 ? 'Cette pièce est dans votre panier' : `Dans votre panier : ${dansPanier}`}</span>
            {!complet && <Link href="/panier" className="border-b border-encre font-semibold">Voir le panier</Link>}
          </p>
        )}
      </div>

      <div
        data-barre-achat
        aria-hidden={!barreVisible}
        inert={!barreVisible}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-encre/10 bg-white px-5 shadow-[0_-8px_24px_rgba(0,0,0,.08)] transition-transform duration-[400ms] ease-out motion-reduce:transition-none sm:px-8 ${
          barreVisible ? 'translate-y-0' : 'translate-y-[110%]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-4 py-3">
          <Image src={image} alt="" width={52} height={52} sizes="52px" className="h-[52px] w-[52px] flex-none rounded-[10px] object-cover" />
          <span className="min-w-0 flex-auto">
            <span className="block truncate font-display text-lg">{titre}</span>
            <span className="block text-sm text-pierre">{prix}</span>
          </span>
          {action('min-h-12 flex-none px-5 text-[15px] sm:px-7')}
        </div>
      </div>
    </>
  )
}
