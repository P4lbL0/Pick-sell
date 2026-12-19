import Link from 'next/link'
import type { Metadata } from 'next'
import { ConnexionClient, Deconnexion } from '@/components/site/ConnexionClient'
import { COMPTES_CLIENTS_ACTIFS, STATUTS_COMMANDE } from '@/lib/boutique'
import { createSupabaseServerClient } from '@/lib/supabase-auth'
import type { Commande } from '@/lib/types'
import { formatPrixCourt } from '@/utils/constants'

export const metadata: Metadata = {
  title: 'Mon compte — Ssæa Paris',
  robots: { index: false },
}

type Props = { searchParams: Promise<{ lien?: string }> }

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
// Date fixe en français (rendu serveur, fuseau de Paris)
function dateCommande(iso: string) {
  const [a, m, j] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date(iso)).split('-')
  return `${Number(j)} ${MOIS[Number(m) - 1]} ${a}`
}

type LigneCompte = Pick<Commande, 'numero' | 'created_at' | 'statut' | 'total' | 'livraison' | 'order_items'>

export default async function Compte({ searchParams }: Props) {
  const { lien } = await searchParams

  if (!COMPTES_CLIENTS_ACTIFS) {
    return (
      <Cadre titre="Mon compte">
        <p className="mb-6 max-w-xl text-[17px] leading-relaxed text-[#3F3A33]">
          L’espace client ouvre bientôt. Pour suivre une commande, écrivez-nous en indiquant son numéro (SS-…).
        </p>
        <Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-encre px-7 font-medium text-ivoire">Nous écrire</Link>
      </Cadre>
    )
  }

  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return (
      <Cadre titre="Mon compte">
        <p className="mb-6 max-w-xl text-[17px] leading-relaxed text-[#3F3A33]">
          Pas de mot de passe : entrez l’email de vos commandes, vous recevez un lien de connexion valable 1 heure.
        </p>
        {lien === 'invalide' && (
          <p role="alert" className="mb-4 max-w-xl rounded-xl bg-white px-4 py-3 text-sm text-[#8A2E1F]">Ce lien a expiré ou a déjà servi. Demandez-en un nouveau.</p>
        )}
        <div className="max-w-xl"><ConnexionClient /></div>
      </Cadre>
    )
  }

  // RLS : seules les commandes passées avec l'email du compte sont lisibles
  const { data } = await supabase
    .from('orders')
    .select('numero, created_at, statut, total, livraison, order_items(titre, quantite)')
    .order('created_at', { ascending: false })
  const commandes = (data ?? []) as LigneCompte[]

  return (
    <Cadre titre="Mes commandes">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-pierre">Connecté avec {user.email}</p>
        <Deconnexion />
      </div>
      {commandes.length === 0 ? (
        <p className="rounded-[20px] bg-white p-6">Aucune commande avec cette adresse pour le moment.</p>
      ) : (
        <ul className="grid gap-4">
          {commandes.map(c => (
            <li key={c.numero} className="rounded-[20px] bg-white p-6">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-display text-xl">{c.numero}</p>
                <span className="rounded-full border border-encre/20 px-3 py-1 text-xs font-medium">{STATUTS_COMMANDE[c.statut]}</span>
              </div>
              <p className="mb-3 text-sm text-pierre">
                {dateCommande(c.created_at)} · {c.livraison === 'colissimo' ? 'Colissimo suivi' : 'Remise en main propre'} · {formatPrixCourt(c.total)}
              </p>
              <ul className="text-[15px]">
                {(c.order_items ?? []).map((a, i) => (
                  <li key={i}>{a.quantite > 1 ? `${a.quantite} × ` : ''}{a.titre}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </Cadre>
  )
}

function Cadre({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <main className="bg-ivoire px-5 pb-24 pt-12 text-encre sm:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 font-display text-[clamp(40px,4.4vw,58px)] font-normal leading-[1.05]">{titre}</h1>
        {children}
      </div>
    </main>
  )
}
