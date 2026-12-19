import Link from 'next/link'
import type { Metadata } from 'next'
import { Icon } from '@/components/common/Icon'
import { PlatformIcon, PLATFORM_LABELS, contactDisplay } from '@/components/common/PlatformIcon'
import { TrackPageView } from '@/components/common/TrackPageView'
import { FormulaireContact } from '@/components/site/FormulaireContact'
import { getContactsBoutique } from '@/lib/contacts'

// Contacts modifiables dans l'admin : relus toutes les 5 minutes
export const revalidate = 300

export const metadata: Metadata = {
  title: 'Contact — Ssæa Paris',
  description: 'Une question sur une montre, une commande ou une réparation ? Écrivez-nous, nous répondons par email.',
  alternates: { canonical: '/contact' },
}

const RACCOURCIS = [
  { href: '/services#devis', titre: 'Faire réparer une montre', texte: 'Devis gratuit avant toute intervention.' },
  { href: '/creation', titre: 'Créer votre montre', texte: 'Composez-la en 3D, nous l’assemblons.' },
  { href: '/collection', titre: 'Voir la collection', texte: 'Créations, montres choisies et pièces.' },
]

export default async function PageContact() {
  const contacts = await getContactsBoutique()

  return (
    <main className="bg-ivoire px-5 pb-24 pt-12 text-encre sm:px-8 sm:pt-14">
      <TrackPageView universe="global" />
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-4 font-display text-[clamp(44px,5vw,68px)] font-normal leading-[1.04]">Contact</h1>
        <p className="mb-12 max-w-[620px] text-[17px] leading-relaxed text-pierre">
          Une question sur une montre, une commande ou une réparation ? Écrivez-nous : nous répondons par email, en
          général sous 24 h.
        </p>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-14">
          <div className="flex flex-col gap-10">
            {contacts.length > 0 && (
              <section aria-labelledby="joindre">
                <h2 id="joindre" className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-laiton-fonce">
                  Nous joindre
                </h2>
                <ul className="grid gap-3">
                  {contacts.map(c => (
                    <li key={c.platform}>
                      <a
                        href={c.url}
                        target={c.platform === 'email' ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 rounded-2xl bg-white p-4 transition-shadow hover:shadow-[0_10px_28px_rgba(20,20,20,.08)]"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ivoire text-encre">
                          <PlatformIcon platform={c.platform} className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[15px] font-semibold">{PLATFORM_LABELS[c.platform]}</span>
                          <span className="block truncate text-sm text-pierre">{contactDisplay(c.platform, c.url)}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="atelier" className="rounded-2xl bg-sable/60 p-6">
              <h2 id="atelier" className="mb-2 flex items-center gap-2.5 text-[15px] font-semibold">
                <Icon name="repere" className="h-5 w-5 text-laiton-fonce" epaisseur={1.6} />
                Atelier en Île-de-France
              </h2>
              <p className="text-[15px] leading-relaxed text-[#4A4236]">
                Remise en main propre et dépôt de montres sur rendez-vous, fixé avec vous par email.
              </p>
            </section>

            <section aria-labelledby="raccourcis">
              <h2 id="raccourcis" className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-laiton-fonce">
                Vous cherchez plutôt
              </h2>
              <ul className="grid gap-1">
                {RACCOURCIS.map(r => (
                  <li key={r.href}>
                    <Link href={r.href} className="group flex items-center justify-between gap-4 border-b border-encre/10 py-3.5">
                      <span>
                        <span className="block text-[15px] font-medium">{r.titre}</span>
                        <span className="block text-sm text-pierre">{r.texte}</span>
                      </span>
                      <Icon name="fleche" className="h-[18px] w-[18px] shrink-0 transition-transform group-hover:translate-x-1" epaisseur={1.6} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section aria-labelledby="ecrire" className="self-start rounded-[28px] bg-white p-7 sm:p-10">
            <h2 id="ecrire" className="mb-6 font-display text-[clamp(28px,3vw,38px)] font-normal leading-tight">
              Écrivez-nous
            </h2>
            <FormulaireContact />
          </section>
        </div>
      </div>
    </main>
  )
}
