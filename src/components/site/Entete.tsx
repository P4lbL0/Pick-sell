'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Icon } from '@/components/common/Icon'
import { nombreArticles, usePanier } from '@/lib/panier'

const LIENS = [
  { href: '/collection', label: 'Collection' },
  { href: '/creation', label: 'Création' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
]

export function Entete() {
  const chemin = usePathname()
  const nb = nombreArticles(usePanier())
  const actif = (href: string) => chemin === href || chemin.startsWith(href + '/') || (href === '/collection' && chemin.startsWith('/produit/'))

  return (
    <header className="sticky top-0 z-40 border-b border-ivoire-clair/10 bg-noir/90 px-5 text-ivoire-clair backdrop-blur-md sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 py-2">
        <Link href="/" aria-label="Ssæa Paris, accueil" className="flex min-h-11 items-center">
          <Image src="/brand/ssaea-mot-ivoire.svg" alt="Ssæa" width={78} height={34} unoptimized priority className="h-[30px] w-auto sm:h-[34px]" />
        </Link>

        <nav aria-label="Navigation principale" className="order-3 flex w-full justify-between gap-x-6 text-sm tracking-wide sm:order-none sm:w-auto sm:justify-start sm:gap-x-8">
          {LIENS.map(l => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={actif(l.href) ? 'page' : undefined}
              className={`border-b py-3 transition-colors hover:text-white ${actif(l.href) ? 'border-laiton' : 'border-transparent'}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex gap-1">
          <Link href="/compte" aria-label="Mon compte" className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10">
            <Icon name="compte" epaisseur={1.6} />
          </Link>
          <Link
            href="/panier"
            aria-label={nb > 0 ? `Panier, ${nb} article${nb > 1 ? 's' : ''}` : 'Panier, vide'}
            className="relative flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
          >
            <Icon name="sac" epaisseur={1.6} />
            {nb > 0 && (
              <span className="absolute right-0.5 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-laiton px-1 text-[11px] font-semibold text-noir">
                {nb}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
