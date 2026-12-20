import Link from 'next/link'
import type { Metadata } from 'next'
import { ACompleter, EmailBoutique, Info, PageLegale, Section } from '@/components/site/Legal'
import { Icon } from '@/components/common/Icon'
import { TARIF_COLISSIMO } from '@/lib/boutique'
import { INFOS_LEGALES as I } from '@/lib/infos-legales'
import { formatPrixCourt } from '@/utils/constants'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Livraison et retours — Ssæa Paris',
  description: 'Colissimo suivi ou remise en main propre en Île-de-France, 14 jours pour changer d’avis, garanties légales.',
  alternates: { canonical: '/livraison-et-retours' },
}

const lien = 'text-encre underline underline-offset-2'

export default function LivraisonEtRetours() {
  return (
    <PageLegale
      titre="Livraison et retours"
      intro={<p>L’essentiel en une page. Le détail juridique figure dans les <Link href="/conditions-de-vente" className={lien}>conditions générales de vente</Link>.</p>}
    >
      <Section titre="Deux façons de recevoir votre montre">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[20px] bg-white p-6">
            <Icon name="camion" className="mb-4 h-6 w-6 text-laiton-fonce" />
            <h3 className="mb-1 font-medium text-encre">Colissimo suivi</h3>
            <p className="mb-3 text-[15px]">
              {TARIF_COLISSIMO === null ? <ACompleter quoi="tarif" /> : formatPrixCourt(TARIF_COLISSIMO)}, prix fixe
            </p>
            <p className="text-[15px]">
              Livraison à domicile (<Info valeur={I.zonesLivraison} quoi="zones desservies" />). Expédié sous{' '}
              <Info valeur={I.delaiExpedition} quoi="délai" /> après le paiement, avec un numéro de suivi envoyé par email.
            </p>
          </div>
          <div className="rounded-[20px] bg-white p-6">
            <Icon name="repere" className="mb-4 h-6 w-6 text-laiton-fonce" />
            <h3 className="mb-1 font-medium text-encre">Remise en main propre</h3>
            <p className="mb-3 text-[15px]">Gratuite</p>
            <p className="text-[15px]">En Île-de-France, sur rendez-vous : nous vous écrivons après la commande pour fixer le lieu et l’heure.</p>
          </div>
        </div>
        <p className="pt-2">
          Colis abîmé ou ouvert ? Signalez-le au transporteur à la livraison et écrivez-nous à <EmailBoutique />, photos
          à l’appui.
        </p>
      </Section>

      <Section titre="14 jours pour changer d’avis">
        <ol className="space-y-3">
          {[
            <>Prévenez-nous dans les 14 jours qui suivent la réception, à <EmailBoutique /> (ou avec le <Link href="/conditions-de-vente#formulaire" className={lien}>formulaire de rétractation</Link>).</>,
            <>Renvoyez l’article dans les 14 jours suivants, complet, à : <Info valeur={I.adresseRetour} quoi="adresse de retour" />. Les frais de retour sont à votre charge ; préférez un envoi suivi et assuré. En Île-de-France, le retour peut se faire en main propre.</>,
            <>Nous vous remboursons, frais de livraison initiaux compris, au plus tard 14 jours après votre demande, dès réception de l’article ou de la preuve de son envoi.</>,
          ].map((etape, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-encre text-sm font-medium text-ivoire">{i + 1}</span>
              <p className="pt-1">{etape}</p>
            </li>
          ))}
        </ol>
        <p>
          Essayez la montre comme en boutique : sans retirer les films de protection ni raccourcir le bracelet. Les
          créations faites selon vos choix ne peuvent pas être retournées pour un changement d’avis.
        </p>
      </Section>

      <Section titre="Un souci avec votre article ?">
        <p>
          Chaque article, neuf ou d’occasion, est couvert par la garantie légale de conformité (2 ans) et la garantie
          des vices cachés. Écrivez-nous avec le numéro de commande et quelques photos : réparation, remplacement ou
          remboursement selon le cas. Le détail est dans les{' '}
          <Link href="/conditions-de-vente#garanties" className={lien}>conditions de vente</Link>.
        </p>
      </Section>
    </PageLegale>
  )
}
