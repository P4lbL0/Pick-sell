import type { Metadata } from 'next'
import { ACompleter, EmailBoutique, Info, Liste, PageLegale, Section } from '@/components/site/Legal'
import { INFOS_LEGALES as I } from '@/lib/infos-legales'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Confidentialité — Ssæa Paris',
  description: 'Les données que Ssæa Paris collecte, pourquoi, combien de temps, qui y a accès et comment exercer vos droits.',
  alternates: { canonical: '/confidentialite' },
}

const lien = 'text-encre underline underline-offset-2'
const titreUsage = 'font-medium text-encre'

const USAGES = [
  {
    titre: 'Commandes',
    donnees: 'nom, email, téléphone (facultatif), adresse de livraison, articles commandés et montant.',
    but: 'traiter la commande, la livrer, répondre à vos questions et tenir la comptabilité (exécution du contrat et obligation légale).',
    duree: '10 ans pour les pièces comptables (commande, facture) ; les coordonnées servant au suivi sont effacées 3 ans après la dernière commande.',
  },
  {
    titre: 'Espace client',
    donnees: 'email du compte, date des connexions.',
    but: 'vous permettre de retrouver vos commandes avec un lien de connexion envoyé par email (exécution du contrat).',
    duree: 'jusqu’à la suppression du compte, que vous pouvez demander à tout moment, ou 3 ans sans connexion.',
  },
  {
    titre: 'Demandes de devis et messages',
    donnees: 'nom, email, téléphone, service demandé, montre concernée et votre message.',
    but: 'vous répondre et établir un devis (mesures précontractuelles prises à votre demande).',
    duree: '3 ans après le dernier échange.',
  },
  {
    titre: 'Statistiques de visite',
    donnees:
      'pages et fiches consultées, clics sur les boutons, page de provenance, type de navigateur et d’appareil, et un identifiant de visite tiré au hasard, effacé à la fermeture de l’onglet. Ni nom, ni adresse IP, ni suivi d’un site à l’autre. Les robots sont ignorés.',
    but: 'savoir quels articles et quelles pages intéressent, pour améliorer le site (intérêt légitime de la boutique).',
    duree: '25 mois.',
  },
  {
    titre: 'Mesure d’audience de l’hébergeur',
    donnees: 'pages vues, provenance, pays, type d’appareil, sans cookie ni identifiant conservé d’un jour à l’autre (Vercel Web Analytics).',
    but: 'compter les visites (intérêt légitime de la boutique).',
    duree: 'selon la politique de Vercel, sous forme de chiffres agrégés.',
  },
]

const NAVIGATEUR = [
  { nom: 'ssaea-panier', ou: 'stockage local', role: 'contenu de votre panier ; il reste jusqu’à ce que vous le vidiez ou passiez commande.' },
  { nom: 'ssaea-intro', ou: 'stockage de session', role: 'retient que l’animation d’arrivée a été vue ; effacé à la fermeture de l’onglet.' },
  { nom: 'ps_session_id', ou: 'stockage de session', role: 'identifiant de visite tiré au hasard pour les statistiques ; effacé à la fermeture de l’onglet.' },
  { nom: 'sb-…-auth-token', ou: 'cookie', role: 'garde votre connexion, uniquement si vous vous connectez à votre espace client ; effacé à la déconnexion.' },
]

export default function Confidentialite() {
  return (
    <PageLegale
      titre="Confidentialité"
      intro={<p>Nous collectons le moins de données possible, seulement pour vendre, livrer et répondre à vos demandes. Elles ne sont jamais vendues ni utilisées pour de la publicité.</p>}
    >
      <Section titre="Responsable du traitement">
        <p>
          Ssæa Paris, entreprise individuelle de <Info valeur={I.exploitant} quoi="nom et prénom de l’exploitant" />,{' '}
          <Info valeur={I.adresse} quoi="adresse postale" />. Contact : <EmailBoutique />.
        </p>
      </Section>

      <Section titre="Ce que nous collectons et pourquoi">
        <div className="space-y-5">
          {USAGES.map(u => (
            <div key={u.titre} className="rounded-[20px] bg-white p-6">
              <h3 className="mb-2 font-medium text-encre">{u.titre}</h3>
              <dl className="space-y-1.5 text-[15px]">
                <div><dt className={`inline ${titreUsage}`}>Données : </dt><dd className="inline">{u.donnees}</dd></div>
                <div><dt className={`inline ${titreUsage}`}>Pourquoi : </dt><dd className="inline">{u.but}</dd></div>
                <div><dt className={`inline ${titreUsage}`}>Durée : </dt><dd className="inline">{u.duree}</dd></div>
              </dl>
            </div>
          ))}
        </div>
        <p>
          Le paiement par carte est géré par Stripe : la boutique ne voit jamais les données de votre carte, seulement
          le résultat du paiement. Stripe les traite selon sa propre{' '}
          <a href="https://stripe.com/fr/privacy" className={lien} target="_blank" rel="noopener noreferrer">politique de confidentialité</a>.
        </p>
      </Section>

      <Section titre="Qui y a accès">
        <p>La boutique, et les prestataires techniques qui en ont besoin pour faire fonctionner le site :</p>
        <Liste>
          <li>Vercel (hébergement du site, États-Unis) ;</li>
          <li>Supabase (base de données, centre de données en Irlande) ;</li>
          <li>Stripe (paiement) ;</li>
          <li>La Poste – Colissimo (nom et adresse, pour livrer) ;</li>
          <li>service d’envoi des emails du site : <ACompleter quoi="nom du service une fois choisi" />.</li>
        </Liste>
        <p>
          Vercel et Stripe sont des sociétés américaines : les éventuels transferts de données hors de l’Union
          européenne sont encadrés par le cadre de protection des données UE–États-Unis (Data Privacy Framework) ou
          par les clauses contractuelles types de la Commission européenne.
        </p>
      </Section>

      <Section titre="Ce que le site enregistre dans votre navigateur">
        <p>
          Aucun cookie publicitaire ni de suivi d’un site à l’autre. Le site n’utilise que ce qui est nécessaire à son
          fonctionnement ou à ses statistiques internes, ce qui ne demande pas de consentement :
        </p>
        <div className="space-y-2 text-[15px]">
          {NAVIGATEUR.map(n => (
            <p key={n.nom}>
              <code className="rounded bg-white px-1.5 py-0.5 text-[13px] text-encre">{n.nom}</code>{' '}
              <span className="text-pierre">({n.ou})</span> : {n.role}
            </p>
          ))}
        </div>
        <p>La page de paiement de Stripe dépose ses propres cookies, nécessaires à la sécurité du paiement.</p>
      </Section>

      <Section titre="Vos droits">
        <p>
          Vous pouvez demander à accéder à vos données, les corriger, les effacer, en limiter l’usage, vous opposer à
          leur traitement ou les récupérer dans un format lisible. Vous pouvez aussi donner des directives sur leur sort
          après votre décès.
        </p>
        <p>
          Écrivez à <EmailBoutique /> : nous répondons sous un mois. Si vous estimez que vos droits ne sont pas
          respectés, vous pouvez saisir la CNIL (
          <a href="https://www.cnil.fr/fr/plaintes" className={lien} target="_blank" rel="noopener noreferrer">cnil.fr</a>).
        </p>
      </Section>

      <Section titre="Sécurité">
        <p>
          Le site est servi en HTTPS, l’administration est réservée à la boutique et protégée par un compte, et aucune
          donnée de carte bancaire n’est stockée par Ssæa Paris.
        </p>
      </Section>
    </PageLegale>
  )
}
