import type { ReactNode } from 'react'
import { contactDisplay } from '@/components/common/PlatformIcon'
import { getContactsBoutique } from '@/lib/contacts'
import { MISE_A_JOUR_LEGALE } from '@/lib/infos-legales'

/** Email de la boutique tel que saisi dans l'admin (Contacts). */
export async function EmailBoutique() {
  const email = (await getContactsBoutique()).find(c => c.platform === 'email')
  if (!email) return <ACompleter quoi="email de contact" />
  const adresse = contactDisplay('email', email.url)
  return <a href={`mailto:${adresse}`} className="text-encre underline underline-offset-2">{adresse}</a>
}

/** Trou signalé : information que la boutique doit fournir avant la mise en ligne. */
export function ACompleter({ quoi }: { quoi: string }) {
  return (
    <mark data-a-completer className="rounded bg-laiton/30 px-1.5 py-0.5 text-encre [box-decoration-break:clone]">
      à compléter : {quoi}
    </mark>
  )
}

/** Valeur de `INFOS_LEGALES`, ou le trou signalé tant qu'elle manque. */
export function Info({ valeur, quoi }: { valeur: string | null | undefined; quoi: string }) {
  return valeur ? <>{valeur}</> : <ACompleter quoi={quoi} />
}

export function PageLegale({ titre, intro, children }: { titre: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <main className="bg-ivoire px-5 pb-24 pt-12 text-encre sm:px-8">
      <article className="mx-auto max-w-3xl">
        <h1 className="mb-3 text-balance font-display text-[clamp(40px,4.4vw,58px)] font-normal leading-[1.05]">{titre}</h1>
        <p className="mb-10 text-sm text-pierre">Dernière mise à jour : {MISE_A_JOUR_LEGALE}</p>
        {intro && <div className="mb-10 text-[17px] leading-relaxed text-[#3F3A33]">{intro}</div>}
        <div className="space-y-12 text-base leading-relaxed text-[#3F3A33]">{children}</div>
      </article>
    </main>
  )
}

export function Section({ titre, id, children }: { titre: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="mb-4 font-display text-[26px] font-normal leading-tight text-encre">{titre}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

export function Liste({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-1.5 pl-5 marker:text-laiton-fonce">{children}</ul>
}

/** Bloc encadré (texte imposé par la loi, formulaire type). */
export function Encadre({ children }: { children: ReactNode }) {
  return <div className="space-y-3 rounded-[20px] bg-white p-6 text-[15px] sm:p-8">{children}</div>
}

/** Sommaire en tête des pages longues. */
export function Sommaire({ sections }: { sections: { id: string; titre: string }[] }) {
  return (
    <nav aria-label="Sommaire" className="rounded-[20px] border border-encre/10 p-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-pierre">Sommaire</p>
      <ol className="grid gap-x-8 gap-y-1.5 text-[15px] sm:grid-cols-2">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="underline-offset-2 hover:underline">
              <span className="tabular-nums text-pierre">{i + 1}.</span> {s.titre}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
