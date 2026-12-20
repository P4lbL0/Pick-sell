'use client'

import { useId, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Icon } from '@/components/common/Icon'
import { SERVICES_ATELIER } from '@/lib/boutique'

const AUTRE = 'autre'
const FONDS = ['bg-brume', 'bg-[#E4E9EE]']

/**
 * Cartes des interventions + formulaire de devis de la page Services.
 * Toucher une carte présélectionne le service dans le formulaire (et y descend).
 * La demande part dans la table des devis (admin > Devis), comme les autres formulaires.
 */
export function DevisAtelier({ besoinInitial }: { besoinInitial: string | null }) {
  const valide = SERVICES_ATELIER.some(s => s.cle === besoinInitial)
  const [service, setService] = useState(valide ? besoinInitial! : SERVICES_ATELIER[0].cle)
  const [envoi, setEnvoi] = useState(false)
  const [envoye, setEnvoye] = useState(false)
  const [erreur, setErreur] = useState('')
  const id = useId()

  function choisir(cle: string) {
    setService(cle)
    setEnvoye(false)
    document.getElementById('devis')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formulaire = e.currentTarget
    const f = new FormData(formulaire)
    const libelle = SERVICES_ATELIER.find(s => s.cle === service)?.titre ?? 'Autre besoin'
    setEnvoi(true)
    setErreur('')
    try {
      const res = await fetch('/api/quote-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          universe: 'horlogerie',
          service_type: 'repair',
          name: f.get('nom'),
          email: f.get('email'),
          phone: f.get('telephone'),
          Service: libelle,
          Montre: f.get('montre'),
          'Problème': f.get('probleme'),
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || 'L’envoi a échoué, réessayez dans un instant.')
      formulaire.reset()
      setEnvoye(true)
    } catch (err) {
      setErreur(err instanceof Error ? err.message : 'L’envoi a échoué, réessayez dans un instant.')
    } finally {
      setEnvoi(false)
    }
  }

  const champ =
    'min-h-12 w-full rounded-xl border border-[#B8C2CC] bg-white px-3.5 text-[15px] font-normal text-encre focus:border-acier focus:outline-none focus:ring-2 focus:ring-acier/25'

  return (
    <>
      <section className="px-5 pb-10 pt-20 sm:px-8 sm:pt-[88px]">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-2.5 text-[13px] font-semibold uppercase tracking-[0.22em] text-acier">Choisissez votre besoin</h2>
          <p className="mb-9 font-display text-[clamp(30px,3.2vw,42px)] leading-[1.15]">Huit interventions courantes</p>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
            {SERVICES_ATELIER.map((s, i) => (
              <li key={s.cle}>
                <a
                  href={`?besoin=${s.cle}#devis`}
                  onClick={e => {
                    e.preventDefault()
                    choisir(s.cle)
                  }}
                  className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(44,74,110,.12)]"
                >
                  <span className={`flex h-[150px] items-center justify-center text-acier ${FONDS[i % 2]}`}>
                    <Icon name={s.icone} className="h-12 w-12" epaisseur={1.2} />
                  </span>
                  <span className="flex flex-1 flex-col gap-2 px-[22px] pb-6 pt-[22px]">
                    <span className="font-display text-[21px] font-medium leading-tight">{s.titre}</span>
                    <span className="text-sm leading-normal text-[#4B5563]">{s.texte}</span>
                    <span className="mt-auto flex items-center justify-between pt-2.5 text-sm">
                      <span className="font-semibold">Sur devis</span>
                      <span className="font-medium text-acier group-hover:underline">Demander</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="devis" className="scroll-mt-24 px-5 pb-24 pt-12 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap gap-x-16 gap-y-10 rounded-[28px] bg-white p-7 sm:p-[clamp(28px,4vw,56px)]">
            <div className="min-w-0 flex-[1_1_300px]">
              <h2 className="mb-4 font-display text-[clamp(30px,3.2vw,42px)] font-normal leading-[1.1]">Demander un devis</h2>
              <ol className="grid gap-4 text-[15px] leading-normal text-[#34404D]">
                <li><strong className="text-encre">1.</strong> Vous décrivez la montre et le problème.</li>
                <li><strong className="text-encre">2.</strong> Nous vous envoyons un devis par email.</li>
                <li><strong className="text-encre">3.</strong> Vous déposez ou envoyez la montre, nous la réparons et vous la rendons.</li>
              </ol>
              <p className="mt-6 text-sm leading-normal text-[#4B5563]">
                Des photos nous aident beaucoup : vous pourrez nous les envoyer en réponse à notre email.
              </p>
            </div>

            {envoye ? (
              <div role="status" className="flex min-w-0 flex-[2_1_440px] flex-col items-start justify-center gap-4 rounded-2xl bg-brume-claire p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-acier text-white">
                  <Icon name="envoi" className="h-6 w-6" epaisseur={1.6} />
                </span>
                <p className="font-display text-[26px] leading-tight">Demande envoyée</p>
                <p className="text-[15px] leading-relaxed text-[#34404D]">
                  Nous étudions votre montre et vous répondons par email avec un devis, en général sous 48 h.
                </p>
                <button type="button" onClick={() => setEnvoye(false)} className="border-b border-encre py-1 text-[15px]">
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form onSubmit={envoyer} className="grid min-w-0 flex-[2_1_440px] grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium" htmlFor={`${id}-service`}>
                  Service
                  <select
                    id={`${id}-service`}
                    value={service}
                    onChange={e => setService(e.target.value)}
                    className={champ}
                  >
                    {SERVICES_ATELIER.map(s => (
                      <option key={s.cle} value={s.cle}>{s.titre}</option>
                    ))}
                    <option value={AUTRE}>Autre besoin</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Marque et modèle
                  <input name="montre" type="text" maxLength={200} placeholder="Marque et modèle, si vous les connaissez" className={champ} />
                </label>
                <label className="grid gap-2 text-sm font-medium sm:col-span-2">
                  Le problème
                  <textarea
                    name="probleme"
                    required
                    rows={4}
                    maxLength={3000}
                    placeholder="Elle retarde, le verre est rayé, la couronne ne se visse plus…"
                    className={`${champ} resize-y py-3`}
                  />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Nom
                  <input name="nom" type="text" required maxLength={200} autoComplete="name" className={champ} />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Email
                  <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="vous@exemple.fr" className={champ} />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Téléphone (facultatif)
                  <input name="telephone" type="tel" maxLength={50} autoComplete="tel" className={champ} />
                </label>
                {erreur && (
                  <p role="alert" className="text-sm text-[#9B1C1C] sm:col-span-2">{erreur}</p>
                )}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
                  <button
                    type="submit"
                    disabled={envoi}
                    className="inline-flex min-h-13 items-center rounded-full bg-acier px-7 text-sm font-semibold tracking-[0.12em] text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    {envoi ? 'ENVOI…' : 'ENVOYER MA DEMANDE'}
                  </button>
                  <p className="text-[13px] text-[#4B5563]">Vos coordonnées servent uniquement à vous répondre.</p>
                </div>
              </form>
            )}
          </div>
          <p className="mt-7 text-sm text-[#4B5563]">
            Vous voulez une montre personnalisée ? C’est dans l’univers{' '}
            <Link href="/creation" className="border-b border-encre text-encre">Création</Link>.
          </p>
        </div>
      </section>
    </>
  )
}

/** Variante qui lit ?besoin= dans l'adresse (lien depuis l'accueil) : à placer dans un Suspense. */
export function DevisAtelierAvecBesoin() {
  const besoin = useSearchParams().get('besoin')
  return <DevisAtelier key={besoin ?? ''} besoinInitial={besoin} />
}
