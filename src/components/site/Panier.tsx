'use client'

import { useEffect, useState, useSyncExternalStore, type FormEvent, type InputHTMLAttributes } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Icon } from '@/components/common/Icon'
import type { ProduitCarte } from '@/lib/catalogue'
import { categorieDuProduit, lienProduit, MODES_LIVRAISON, type ModeLivraison } from '@/lib/boutique'
import { changerQuantite, retirerDuPanier, usePanier } from '@/lib/panier'
import { formatPrixCourt, PLACEHOLDER_IMAGE } from '@/utils/constants'

const QUANTITE_MAX = 20

// Vrai seulement côté navigateur, après l'hydratation (évite d'afficher « panier vide » avant lecture du stockage)
const useSurNavigateur = () => useSyncExternalStore(() => () => {}, () => true, () => false)

interface Donnees {
  cle: string
  produits: Record<string, ProduitCarte>
}

interface Props {
  /** Clés Stripe configurées : paiement par carte ; sinon la commande part en demande */
  paiementEnLigne: boolean
  comptesActifs: boolean
}

/** Page panier : lignes relues en base (prix et stock à jour), livraison, coordonnées, paiement ou demande. */
export function Panier({ paiementEnLigne, comptesActifs }: Props) {
  const router = useRouter()
  const lignes = usePanier()
  const pret = useSurNavigateur()
  const cle = lignes.map(l => l.id).sort().join(',')
  const [donnees, setDonnees] = useState<Donnees | null>(null)
  const [erreur, setErreur] = useState(false)
  const [essai, setEssai] = useState(0)
  const [mode, setMode] = useState<ModeLivraison>('colissimo')
  const [envoi, setEnvoi] = useState(false)
  const [erreurCommande, setErreurCommande] = useState('')

  useEffect(() => {
    if (!cle) return
    const ctrl = new AbortController()
    fetch(`/api/panier?ids=${cle}`, { signal: ctrl.signal })
      .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { produits: ProduitCarte[] }) => {
        setDonnees({ cle, produits: Object.fromEntries(d.produits.map(p => [String(p.id), p])) })
        setErreur(false)
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setErreur(true)
      })
    return () => ctrl.abort()
  }, [cle, essai])

  if (!pret) return <p className="py-16 text-pierre">Chargement du panier…</p>

  if (!lignes.length) {
    return (
      <div className="rounded-[20px] bg-white px-6 py-16 text-center">
        <p className="mb-2 font-display text-[28px]">Votre panier est vide</p>
        <p className="mb-7 text-pierre">Nos montres et nos pièces vous attendent dans la collection.</p>
        <Link href="/collection" className="inline-flex min-h-12 items-center rounded-full bg-encre px-7 text-[15px] font-medium text-ivoire">
          Découvrir la collection
        </Link>
      </div>
    )
  }

  const aJour = donnees?.cle === cle
  const produits = donnees?.produits ?? {}

  if (!donnees && erreur) {
    return (
      <div className="rounded-[20px] bg-white px-6 py-12 text-center">
        <p className="mb-5">Le panier n’a pas pu être chargé. Vérifiez votre connexion.</p>
        <button type="button" onClick={() => setEssai(e => e + 1)} className="min-h-11 rounded-full border border-encre px-6 font-medium">
          Réessayer
        </button>
      </div>
    )
  }

  // Quantité réellement commandable : bornée par le stock actuel
  const articles = lignes.map(l => {
    const p = produits[l.id]
    const max = p ? Math.min(p.stock, QUANTITE_MAX) : 0
    return { ligne: l, produit: p, max, quantite: Math.min(l.quantite, max) }
  })
  const disponibles = articles.filter(a => a.produit && a.quantite > 0)
  const sousTotal = disponibles.reduce((t, a) => t + Number(a.produit!.price) * a.quantite, 0)
  const livraison = MODES_LIVRAISON.find(m => m.id === mode) ?? MODES_LIVRAISON[0]
  const prixLivraison = livraison.prix
  const libelleLivraison = (prix: number | null) => (prix === null ? 'À confirmer' : prix === 0 ? 'Gratuit' : formatPrixCourt(prix))

  // Raison d'empêcher l'envoi, affichée au-dessus du bouton
  const blocage = !aJour
    ? 'Vérification du panier…'
    : articles.some(a => !a.produit || a.max === 0)
      ? 'Retirez les articles qui ne sont plus disponibles.'
      : paiementEnLigne && prixLivraison === null
        ? 'Le tarif Colissimo n’est pas encore fixé : choisissez la remise en main propre ou écrivez-nous.'
        : ''

  const commander = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (blocage || envoi) return
    const champs = new FormData(e.currentTarget)
    setEnvoi(true)
    setErreurCommande('')
    try {
      const reponse = await fetch('/api/commandes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lignes: disponibles.map(a => ({ id: a.ligne.id, quantite: a.quantite })),
          livraison: mode,
          email: champs.get('email'),
          nom: champs.get('nom'),
          telephone: champs.get('telephone'),
          cgv: champs.get('cgv') === 'on',
        }),
      })
      const d: { url?: string; numero?: string; erreur?: string } = await reponse.json().catch(() => ({}))
      if (!reponse.ok) throw new Error(d.erreur || 'La commande n’a pas pu être envoyée.')
      if (d.url) {
        window.location.assign(d.url) // page de paiement Stripe
        return
      }
      router.push(`/commande/merci?n=${encodeURIComponent(d.numero ?? '')}`)
    } catch (err) {
      setErreurCommande(err instanceof Error ? err.message : 'La commande n’a pas pu être envoyée.')
      setEnvoi(false)
    }
  }

  return (
    <form onSubmit={commander} className="flex flex-wrap items-start gap-x-14 gap-y-10">
      <div className="grid min-w-0 flex-[999_1_560px] grid-cols-1 gap-10">
        <ul className="grid grid-cols-1 gap-4" aria-busy={!aJour}>
          {articles.map(({ ligne, produit, max, quantite }) => {
            if (!produit) {
              return (
                <li key={ligne.id} className="flex items-center justify-between gap-4 rounded-[20px] bg-white p-4">
                  <span className="text-pierre">{aJour ? 'Cet article n’est plus disponible.' : 'Chargement…'}</span>
                  {aJour && <BoutonRetirer id={ligne.id} />}
                </li>
              )
            }
            const categorie = categorieDuProduit(produit.category)
            const detail = [categorie?.titre, produit.short_description?.replace(/\s+/g, ' ').trim()].filter(Boolean).join(' · ')
            return (
              <li key={ligne.id} className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[20px] bg-white p-4">
                <Link href={lienProduit(produit.id)} className="relative h-24 w-24 flex-none overflow-hidden rounded-[14px] bg-[#E9E3D8]">
                  <Image src={produit.image_url?.trim() || PLACEHOLDER_IMAGE} alt={produit.title} fill sizes="96px" className="object-cover" />
                </Link>
                <div className="min-w-0 flex-[1_1_200px]">
                  <Link href={lienProduit(produit.id)} className="mb-1 block font-display text-xl leading-snug">{produit.title}</Link>
                  <p className="truncate text-sm text-pierre">{detail}</p>
                  {max === 0 && <p className="mt-1 text-sm font-medium text-[#8A2E1F]">Vendu entre-temps</p>}
                  {max > 0 && ligne.quantite > max && <p className="mt-1 text-sm text-laiton-fonce">Plus que {max} en stock</p>}
                </div>
                <div className="ml-auto flex items-center gap-4">
                  {max > 1 && (
                    <div className="inline-flex items-center rounded-full border border-encre/20">
                      <button
                        type="button"
                        aria-label={`Un exemplaire de moins : ${produit.title}`}
                        disabled={quantite <= 1}
                        onClick={() => changerQuantite(ligne.id, quantite - 1)}
                        className="flex h-11 w-11 items-center justify-center disabled:opacity-30"
                      >
                        <Icon name="moins" className="h-4 w-4" />
                      </button>
                      <span className="w-6 text-center text-[15px] font-medium" aria-label={`Quantité : ${quantite}`}>{quantite}</span>
                      <button
                        type="button"
                        aria-label={`Un exemplaire de plus : ${produit.title}`}
                        disabled={quantite >= max}
                        onClick={() => changerQuantite(ligne.id, quantite + 1)}
                        className="flex h-11 w-11 items-center justify-center disabled:opacity-30"
                      >
                        <Icon name="plus" className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                  <div className="text-right">
                    <p className="text-[17px] font-semibold">{max > 0 ? formatPrixCourt(Number(produit.price) * quantite) : '—'}</p>
                    <BoutonRetirer id={ligne.id} />
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <fieldset>
          <legend className="mb-4 text-[13px] font-semibold uppercase tracking-[0.16em]">Livraison</legend>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3.5">
            {MODES_LIVRAISON.map(m => (
              <label
                key={m.id}
                className={`flex cursor-pointer items-start gap-3.5 rounded-[18px] border-[1.5px] bg-white p-5 transition-colors ${
                  mode === m.id ? 'border-encre' : 'border-transparent hover:border-encre/20'
                }`}
              >
                <input
                  type="radio"
                  name="livraison"
                  value={m.id}
                  checked={mode === m.id}
                  onChange={() => setMode(m.id)}
                  className="mt-0.5 h-5 w-5 flex-none accent-encre"
                />
                <span>
                  <span className="mb-1 block font-semibold">{m.titre}</span>
                  <span className="block text-sm leading-normal text-pierre">{m.texte}</span>
                  <span className="mt-2.5 block text-[15px] font-semibold">{libelleLivraison(m.prix)}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.16em]">Vos coordonnées</p>
          <div className="grid gap-4 rounded-[20px] bg-white p-6">
            <Champ label="Adresse email" name="email" type="email" autoComplete="email" required placeholder="vous@exemple.fr" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Champ label={paiementEnLigne ? 'Nom (facultatif)' : 'Nom'} name="nom" autoComplete="name" required={!paiementEnLigne} maxLength={120} />
              <Champ label="Téléphone (facultatif)" name="telephone" type="tel" autoComplete="tel" maxLength={40} />
            </div>
            <p className="text-[13px] leading-normal text-pierre">
              {paiementEnLigne
                ? 'Adresse de livraison et carte : saisies à l’étape suivante, sur la page de paiement sécurisée.'
                : 'Nous vous écrivons à cette adresse pour confirmer la commande.'}
              {comptesActifs && ' Vous pourrez la suivre dans votre espace client, avec un lien reçu par email.'}
            </p>
          </div>
        </div>
      </div>

      <aside aria-label="Récapitulatif" className="min-w-0 flex-[1_1_320px] rounded-3xl bg-noir p-8 text-ivoire-clair lg:sticky lg:top-24">
        <p className="mb-6 font-display text-[26px]">Récapitulatif</p>
        <dl className="grid gap-3 border-b border-ivoire-clair/15 pb-5 text-[15px]">
          <div className="flex justify-between gap-4">
            <dt className="text-pierre-claire">Sous-total</dt>
            <dd>{formatPrixCourt(sousTotal)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-pierre-claire">{livraison.recap}</dt>
            <dd>{libelleLivraison(prixLivraison)}</dd>
          </div>
        </dl>
        <p className="flex items-baseline justify-between pb-2 pt-5 text-lg font-semibold">
          <span>Total</span>
          <span>{prixLivraison === null ? `${formatPrixCourt(sousTotal)} + livraison` : formatPrixCourt(sousTotal + prixLivraison)}</span>
        </p>

        <label className="mb-5 mt-5 flex cursor-pointer items-start gap-3 text-[13px] leading-normal">
          <input type="checkbox" name="cgv" required className="mt-0.5 h-[18px] w-[18px] flex-none accent-laiton" />
          <span className="text-[#D6D0C5]">
            J’accepte les <Link href="/conditions-de-vente" className="text-ivoire-clair underline underline-offset-2">conditions générales de vente</Link>,
            dont le droit de rétractation de 14 jours.
          </span>
        </label>
        {erreurCommande && (
          <p role="alert" className="mb-4 rounded-xl bg-[#3A1E18] px-4 py-3 text-sm leading-normal text-[#F3D9D2]">{erreurCommande}</p>
        )}
        {blocage && <p className="mb-4 text-sm leading-normal text-pierre-claire">{blocage}</p>}
        <button
          type="submit"
          disabled={!!blocage || envoi}
          className="flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-ivoire-clair px-5 font-medium text-noir transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Icon name={paiementEnLigne ? 'cadenas' : 'envoi'} className="h-[18px] w-[18px] shrink-0" epaisseur={1.7} />
          {envoi ? 'Envoi…' : paiementEnLigne ? 'Payer par carte' : 'Envoyer ma demande'}
        </button>
        <p className="mt-4 text-center text-[13px] leading-normal text-[#B9B2A6]">
          {paiementEnLigne
            ? 'Paiement sécurisé par Stripe. Vous êtes redirigé vers sa page de paiement.'
            : 'Aucun paiement maintenant : nous vous recontactons par email pour confirmer la disponibilité et le règlement.'}
        </p>
        <Link href="/collection" className="mt-5 inline-block border-b border-laiton text-sm">Continuer mes achats</Link>
      </aside>
    </form>
  )
}

function Champ({ label, ...props }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-2 text-sm font-medium">
      {label}
      <input {...props} className="min-h-12 rounded-xl border border-encre/25 bg-white px-4 text-[15px] font-normal placeholder:text-pierre/70" />
    </label>
  )
}

function BoutonRetirer({ id }: { id: string }) {
  return (
    <button type="button" onClick={() => retirerDuPanier(id)} className="min-h-11 px-1 text-[13px] text-pierre underline underline-offset-2 hover:text-encre">
      Retirer
    </button>
  )
}
