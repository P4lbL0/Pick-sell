/**
 * Informations légales de la boutique, reprises par les pages Mentions légales,
 * Conditions de vente, Confidentialité et Livraison et retours.
 *
 * Une valeur à null s'affiche « à compléter » (surlignée) sur le site : tout remplir
 * avant la mise en ligne, avec ce que donne la boutique. Le dépôt est public :
 * rien n'est recopié du Kbis ici sans son accord.
 */
export interface InfosLegales {
  /** Nom et prénom de l'entrepreneur individuel (obligatoire sur le site pour une EI) */
  exploitant: string | null
  /** Adresse du siège ou de la domiciliation */
  adresse: string | null
  telephone: string | null
  siret: string | null
  /** Immatriculation, ex. « RCS Paris 123 456 789 » */
  immatriculation: string | null
  /** « TVA non applicable, art. 293 B du CGI » (franchise en base) ou le numéro de TVA intracommunautaire */
  tva: string | null
  /** En général l'exploitant lui-même */
  directeurPublication: string | null
  /** Médiateur de la consommation (adhésion obligatoire pour vendre aux particuliers) */
  mediateur: string | null
  mediateurSite: string | null
  /** Délai de préparation avant remise du colis à Colissimo, ex. « 2 jours ouvrés » */
  delaiExpedition: string | null
  /** Zones desservies en Colissimo, ex. « France métropolitaine et Monaco » */
  zonesLivraison: string | null
  /** Adresse où renvoyer un article (rétractation, garantie) */
  adresseRetour: string | null
}

export const INFOS_LEGALES: InfosLegales = {
  exploitant: null,
  adresse: null,
  telephone: null,
  siret: null,
  immatriculation: null,
  tva: null,
  directeurPublication: null,
  mediateur: null,
  mediateurSite: null,
  delaiExpedition: null,
  zonesLivraison: null,
  adresseRetour: null,
}

/** Date affichée en tête des pages légales : à changer à chaque modification des textes. */
export const MISE_A_JOUR_LEGALE = '20 décembre 2026'
