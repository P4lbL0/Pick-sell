import Link from 'next/link'
import Image from 'next/image'
import { CATEGORIES_BOUTIQUE } from '@/lib/boutique'

const COLONNES = [
  {
    titre: 'Boutique',
    liens: CATEGORIES_BOUTIQUE.map(c => ({ href: `/collection/${c.slug}`, label: c.titre })),
  },
  {
    titre: 'Atelier',
    liens: [
      { href: '/services', label: 'Services' },
      { href: '/creation', label: 'Création' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    titre: 'Infos',
    liens: [
      { href: '/livraison-et-retours', label: 'Livraison et retours' },
      { href: '/conditions-de-vente', label: 'Conditions de vente' },
      { href: '/mentions-legales', label: 'Mentions légales' },
      { href: '/confidentialite', label: 'Confidentialité' },
    ],
  },
]

export function Pied() {
  return (
    <footer className="border-t border-ivoire-clair/10 bg-noir px-5 pb-10 pt-16 text-ivoire-clair sm:px-8 sm:pt-20 [body:has([data-barre-achat])_&]:pb-28">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-x-16 gap-y-10">
        <div className="max-w-xs">
          <Image src="/brand/ssaea-logo-ivoire.svg" alt="Ssæa Paris" width={150} height={93} unoptimized className="mb-5 h-auto w-[150px]" />
          <p className="text-sm leading-relaxed text-[#B9B2A6]">
            Horlogerie indépendante. Créations, montres choisies et atelier de réparation.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-16 gap-y-8 text-sm">
          {COLONNES.map(col => (
            <div key={col.titre}>
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-laiton">{col.titre}</p>
              <ul>
                {col.liens.map(l => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-14 max-w-7xl text-[13px] text-[#9C968B]">© 2026 Ssæa Paris</p>
    </footer>
  )
}
