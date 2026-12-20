import Link from 'next/link'
import type { Metadata } from 'next'
import { EmailBoutique, Info, Liste, PageLegale, Section } from '@/components/site/Legal'
import { INFOS_LEGALES as I } from '@/lib/infos-legales'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Mentions légales — Ssæa Paris',
  description: 'Éditeur du site Ssæa Paris, hébergement, propriété intellectuelle et crédits.',
  alternates: { canonical: '/mentions-legales' },
}

export default function MentionsLegales() {
  return (
    <PageLegale titre="Mentions légales">
      <Section titre="Éditeur du site">
        <p>
          Le site Ssæa Paris est édité par <Info valeur={I.exploitant} quoi="nom et prénom de l’exploitant" />,
          entrepreneur individuel, sous le nom commercial Ssæa Paris.
        </p>
        <Liste>
          <li>Adresse : <Info valeur={I.adresse} quoi="adresse du siège ou de la domiciliation" /></li>
          <li>Téléphone : <Info valeur={I.telephone} quoi="numéro de téléphone" /></li>
          <li>Email : <EmailBoutique /></li>
          <li>SIRET : <Info valeur={I.siret} quoi="numéro SIRET" /></li>
          <li>Immatriculation : <Info valeur={I.immatriculation} quoi="RCS (ville du greffe) et numéro" /></li>
          <li>TVA : <Info valeur={I.tva} quoi="« TVA non applicable, art. 293 B du CGI » ou numéro de TVA" /></li>
        </Liste>
        <p>Directeur de la publication : <Info valeur={I.directeurPublication} quoi="nom du directeur de la publication" />.</p>
      </Section>

      <Section titre="Hébergement">
        <p>
          Le site est hébergé par Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis
          (<a href="https://vercel.com" className="text-encre underline underline-offset-2" target="_blank" rel="noopener noreferrer">vercel.com</a>).
        </p>
        <p>
          Les données du site (catalogue, commandes, demandes) sont stockées chez Supabase, dans un centre de données
          situé en Irlande (Union européenne).
        </p>
      </Section>

      <Section titre="Propriété intellectuelle">
        <p>
          Les textes, photographies, logos et éléments graphiques du site sont la propriété de Ssæa Paris, sauf mention
          contraire. Toute reproduction, même partielle, sans autorisation écrite est interdite.
        </p>
        <p>
          Les noms de marques horlogères qui peuvent apparaître sur le site servent uniquement à décrire l’origine ou la
          compatibilité d’une pièce. Ssæa Paris n’est ni affilié ni partenaire de ces marques, qui restent la propriété
          de leurs titulaires.
        </p>
      </Section>

      <Section titre="Crédits">
        <p>
          Le configurateur 3D utilise un modèle modifié d’après un modèle de{' '}
          <a href="https://sketchfab.com/YevhenArtamonov" className="text-encre underline underline-offset-2" target="_blank" rel="noopener noreferrer">Yevhen Artamonov</a>,
          publié sous licence{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" className="text-encre underline underline-offset-2" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.
        </p>
      </Section>

      <Section titre="Données personnelles">
        <p>
          La façon dont vos données sont utilisées et vos droits sont décrits dans la page{' '}
          <Link href="/confidentialite" className="text-encre underline underline-offset-2">Confidentialité</Link>.
        </p>
      </Section>

      <Section titre="Nous contacter">
        <p>
          Pour toute question sur le site ou pour signaler un contenu, écrivez-nous à <EmailBoutique /> ou passez par
          la page <Link href="/contact" className="text-encre underline underline-offset-2">Contact</Link>.
        </p>
      </Section>
    </PageLegale>
  )
}
