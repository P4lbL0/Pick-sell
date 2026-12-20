import Link from 'next/link'
import type { Metadata } from 'next'
import { ACompleter, EmailBoutique, Encadre, Info, Liste, PageLegale, Section, Sommaire } from '@/components/site/Legal'
import { TARIF_COLISSIMO } from '@/lib/boutique'
import { INFOS_LEGALES as I } from '@/lib/infos-legales'
import { formatPrixCourt } from '@/utils/constants'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Conditions générales de vente — Ssæa Paris',
  description: 'Commande, paiement, livraison, droit de rétractation de 14 jours et garanties légales des achats sur Ssæa Paris.',
  alternates: { canonical: '/conditions-de-vente' },
}

const SECTIONS = [
  { id: 'objet', titre: 'Objet' },
  { id: 'vendeur', titre: 'Vendeur' },
  { id: 'articles', titre: 'Les articles' },
  { id: 'prix', titre: 'Prix' },
  { id: 'commande', titre: 'Commande' },
  { id: 'paiement', titre: 'Paiement' },
  { id: 'livraison', titre: 'Livraison' },
  { id: 'retractation', titre: 'Droit de rétractation' },
  { id: 'garanties', titre: 'Garanties légales' },
  { id: 'atelier', titre: 'Prestations de l’atelier' },
  { id: 'reclamations', titre: 'Réclamations et médiation' },
  { id: 'donnees', titre: 'Données personnelles' },
  { id: 'droit', titre: 'Droit applicable' },
  { id: 'formulaire', titre: 'Formulaire de rétractation' },
]

const lien = 'text-encre underline underline-offset-2'

export default function ConditionsDeVente() {
  return (
    <PageLegale
      titre="Conditions générales de vente"
      intro={<p>Ces conditions encadrent vos achats sur le site Ssæa Paris. Elles sont à accepter avant chaque commande.</p>}
    >
      <Sommaire sections={SECTIONS} />

      <Section id="objet" titre="1. Objet">
        <p>
          Les présentes conditions s’appliquent aux ventes conclues à distance sur le site Ssæa Paris entre la boutique
          et un client agissant comme consommateur (particulier). Le client les accepte en cochant la case prévue avant
          de valider sa commande. La version applicable est celle en ligne au jour de la commande.
        </p>
      </Section>

      <Section id="vendeur" titre="2. Vendeur">
        <p>
          Ssæa Paris, entreprise individuelle de <Info valeur={I.exploitant} quoi="nom et prénom de l’exploitant" />.
          Adresse, SIRET et immatriculation : voir les <Link href="/mentions-legales" className={lien}>mentions légales</Link>.
          Contact : <EmailBoutique />.
        </p>
      </Section>

      <Section id="articles" titre="3. Les articles">
        <p>
          Le site propose les montres de la collection Ssæa, assemblées et réglées à l’atelier, des montres diverses,
          neuves ou d’occasion selon la fiche, ainsi que des pièces et accessoires.
        </p>
        <p>
          La plupart des articles sont des pièces uniques. Les photos de la fiche montrent l’article vendu ; ses
          caractéristiques et, pour un article d’occasion, son état sont décrits sur la fiche.
        </p>
        <p>
          Un article n’est réservé qu’une fois le paiement accepté : jusque-là, il peut être vendu à un autre client.
          Si un article payé n’était finalement plus disponible, la boutique prévient le client et le rembourse
          intégralement sous 14 jours.
        </p>
      </Section>

      <Section id="prix" titre="4. Prix">
        <p>
          Les prix sont indiqués en euros. <Info valeur={I.tva} quoi="mention de TVA (ex. « TVA non applicable, art. 293 B du CGI »)" />.
          Le prix facturé est celui affiché au moment de la commande.
        </p>
        <p>Les frais de livraison s’ajoutent au prix et sont affichés avant la validation de la commande :</p>
        <Liste>
          <li>
            Colissimo suivi :{' '}
            {TARIF_COLISSIMO === null ? <ACompleter quoi="tarif Colissimo" /> : formatPrixCourt(TARIF_COLISSIMO)} ;
          </li>
          <li>remise en main propre en Île-de-France : gratuite.</li>
        </Liste>
      </Section>

      <Section id="commande" titre="5. Commande">
        <p>Pour commander, le client :</p>
        <Liste>
          <li>ajoute les articles à son panier ;</li>
          <li>choisit le mode de livraison ;</li>
          <li>indique son nom, son email et, s’il le souhaite, son téléphone, puis accepte les présentes conditions ;</li>
          <li>paie par carte sur la page sécurisée de Stripe, où il saisit aussi son adresse de livraison.</li>
        </Liste>
        <p>
          La commande est confirmée à l’écran avec son numéro (SS-…), puis par email. La vente est conclue à
          l’acceptation du paiement.
        </p>
        <p>
          Tant que le paiement en ligne n’est pas ouvert, le bouton du panier envoie une demande de commande : rien
          n’est débité, la boutique recontacte le client par email pour confirmer la disponibilité et convenir du
          règlement. La vente est alors conclue à la réception du paiement.
        </p>
      </Section>

      <Section id="paiement" titre="6. Paiement">
        <p>
          Le paiement se fait par carte bancaire, par l’intermédiaire de Stripe. Les données de la carte sont saisies
          sur la page de Stripe : la boutique n’y a jamais accès. Le montant est débité à la validation du paiement.
        </p>
      </Section>

      <Section id="livraison" titre="7. Livraison">
        <Liste>
          <li>
            <strong className="font-medium text-encre">Colissimo suivi</strong> : livraison à domicile
            (<Info valeur={I.zonesLivraison} quoi="zones desservies" />), expédition sous{' '}
            <Info valeur={I.delaiExpedition} quoi="délai d’expédition" /> après le paiement. Le numéro de suivi est
            envoyé par email.
          </li>
          <li>
            <strong className="font-medium text-encre">Remise en main propre</strong> : en Île-de-France, sur
            rendez-vous fixé avec le client après la commande.
          </li>
        </Liste>
        <p>
          Faute de délai convenu, l’article est livré au plus tard 30 jours après la commande. Si la livraison n’a pas
          lieu dans le délai prévu, le client peut, après avoir demandé à la boutique de livrer dans un délai
          supplémentaire raisonnable, résoudre la vente et être remboursé (articles L. 216-1 et suivants du code de la
          consommation).
        </p>
        <p>
          Les risques de perte ou de casse passent au client lorsqu’il prend physiquement possession de l’article. En
          cas de colis abîmé ou ouvert, nous vous conseillons de le signaler au transporteur à la livraison et de nous
          écrire rapidement, photos à l’appui.
        </p>
      </Section>

      <Section id="retractation" titre="8. Droit de rétractation">
        <p>
          Le client dispose de 14 jours à compter de la réception de l’article pour changer d’avis, sans avoir à se
          justifier (article L. 221-18 du code de la consommation). Si une commande est livrée en plusieurs fois, le
          délai court à partir de la réception du dernier article.
        </p>
        <p>
          Pour se rétracter, le client informe la boutique avant la fin du délai, par une déclaration claire envoyée à{' '}
          <EmailBoutique />, ou avec le <a href="#formulaire" className={lien}>formulaire ci-dessous</a>.
        </p>
        <p>
          Il renvoie ensuite l’article au plus tard 14 jours après avoir communiqué sa décision, complet et si possible
          dans son emballage, à l’adresse : <Info valeur={I.adresseRetour} quoi="adresse de retour" />. Les frais de
          retour sont à sa charge ; un envoi suivi et assuré à la valeur de l’article est conseillé. Un article remis
          en main propre peut aussi être rendu en main propre, sur rendez-vous.
        </p>
        <p>
          La boutique rembourse toutes les sommes versées, frais de livraison initiaux compris, au plus tard 14 jours
          après avoir été informée de la décision, avec le même moyen de paiement. Elle peut attendre d’avoir récupéré
          l’article, ou la preuve de son expédition, pour rembourser (article L. 221-24).
        </p>
        <p>
          La responsabilité du client peut être engagée si l’article a perdu de sa valeur à cause de manipulations
          allant au-delà de ce qui est nécessaire pour l’examiner (article L. 221-23) : une montre s’essaie comme en
          boutique, sans retirer les films de protection ni raccourcir le bracelet.
        </p>
        <p>
          Le droit de rétractation ne s’applique pas aux montres et pièces confectionnées selon les choix du client ou
          nettement personnalisées, comme une création composée sur demande (article L. 221-28, 3°). Le client en est
          informé avant de valider une telle commande.
        </p>
      </Section>

      <Section id="garanties" titre="9. Garanties légales">
        <p>
          Tous les articles bénéficient des garanties légales, quel que soit leur prix, y compris les articles
          d’occasion. Pour faire jouer une garantie, écrivez à <EmailBoutique /> avec le numéro de commande, une
          description du problème et des photos.
        </p>
        <Encadre>
          <p>Le consommateur dispose d’un délai de deux ans à compter de la délivrance du bien pour obtenir la mise en œuvre de la garantie légale de conformité en cas d’apparition d’un défaut de conformité. Durant ce délai, le consommateur n’est tenu d’établir que l’existence du défaut de conformité et non la date d’apparition de celui-ci.</p>
          <p>Lorsque le contrat de vente du bien prévoit la fourniture d’un contenu numérique ou d’un service numérique de manière continue pendant une durée supérieure à deux ans, la garantie légale est applicable à ce contenu numérique ou ce service numérique tout au long de la période de fourniture prévue. Durant ce délai, le consommateur n’est tenu d’établir que l’existence du défaut de conformité affectant le contenu numérique ou le service numérique et non la date d’apparition de celui-ci.</p>
          <p>La garantie légale de conformité emporte obligation pour le professionnel, le cas échéant, de fournir toutes les mises à jour nécessaires au maintien de la conformité du bien.</p>
          <p>La garantie légale de conformité donne au consommateur droit à la réparation ou au remplacement du bien dans un délai de trente jours suivant sa demande, sans frais et sans inconvénient majeur pour lui.</p>
          <p>Si le bien est réparé dans le cadre de la garantie légale de conformité, le consommateur bénéficie d’une extension de six mois de la garantie initiale.</p>
          <p>Si le consommateur demande la réparation du bien, mais que le vendeur impose le remplacement, la garantie légale de conformité est renouvelée pour une période de deux ans à compter de la date de remplacement du bien.</p>
          <p>Le consommateur peut obtenir une réduction du prix d’achat en conservant le bien ou mettre fin au contrat en se faisant rembourser intégralement contre restitution du bien, si :</p>
          <p>1° Le professionnel refuse de réparer ou de remplacer le bien ;<br />2° La réparation ou le remplacement du bien intervient après un délai de trente jours ;<br />3° La réparation ou le remplacement du bien occasionne un inconvénient majeur pour le consommateur, notamment lorsque le consommateur supporte définitivement les frais de reprise ou d’enlèvement du bien non conforme, ou s’il supporte les frais d’installation du bien réparé ou de remplacement ;<br />4° La non-conformité du bien persiste en dépit de la tentative de mise en conformité du vendeur restée infructueuse.</p>
          <p>Le consommateur a également droit à une réduction du prix du bien ou à la résolution du contrat lorsque le défaut de conformité est si grave qu’il justifie que la réduction du prix ou la résolution du contrat soit immédiate. Le consommateur n’est alors pas tenu de demander la réparation ou le remplacement du bien au préalable.</p>
          <p>Le consommateur n’a pas droit à la résolution de la vente si le défaut de conformité est mineur.</p>
          <p>Toute période d’immobilisation du bien en vue de sa réparation ou de son remplacement suspend la garantie qui restait à courir jusqu’à la délivrance du bien remis en état.</p>
          <p>Les droits mentionnés ci-dessus résultent de l’application des articles L. 217-1 à L. 217-32 du code de la consommation.</p>
          <p>Le vendeur qui fait obstacle de mauvaise foi à la mise en œuvre de la garantie légale de conformité encourt une amende civile d’un montant maximal de 300 000 euros, qui peut être porté jusqu’à 10 % du chiffre d’affaires moyen annuel (article L. 241-5 du code de la consommation).</p>
          <p>Le consommateur bénéficie également de la garantie légale des vices cachés en application des articles 1641 à 1649 du code civil, pendant une durée de deux ans à compter de la découverte du défaut. Cette garantie donne droit à une réduction de prix si le bien est conservé ou à un remboursement intégral contre restitution du bien.</p>
        </Encadre>
        <p>
          Pour un article d’occasion, un défaut qui apparaît dans les douze mois suivant la délivrance est présumé
          exister au moment de celle-ci (article L. 217-7 du code de la consommation).
        </p>
      </Section>

      <Section id="atelier" titre="10. Prestations de l’atelier">
        <p>
          Les réparations, l’entretien et les créations sur mesure font l’objet d’un devis gratuit, envoyé après la
          demande faite sur la page <Link href="/services" className={lien}>Services</Link>. Le devis précise le travail,
          le prix et le délai ; l’intervention commence une fois le devis accepté.
        </p>
        <p>
          Si le devis est accepté à distance, le client dispose de 14 jours pour se rétracter. S’il demande que
          l’intervention commence avant la fin de ce délai puis se rétracte, il paie le travail déjà réalisé
          (article L. 221-25 du code de la consommation).
        </p>
      </Section>

      <Section id="reclamations" titre="11. Réclamations et médiation">
        <p>Pour toute réclamation, écrivez d’abord à <EmailBoutique /> : nous cherchons une solution avec vous.</p>
        <p>
          Si le désaccord persiste, le client peut recourir gratuitement au médiateur de la consommation :{' '}
          <Info valeur={I.mediateur} quoi="nom et adresse du médiateur" />
          {I.mediateurSite && <>, <a href={I.mediateurSite} className={lien} target="_blank" rel="noopener noreferrer">{I.mediateurSite.replace(/^https?:\/\//, '')}</a></>}.
          Le médiateur peut être saisi après une réclamation écrite auprès de la boutique restée sans solution, et au
          plus tard un an après celle-ci.
        </p>
      </Section>

      <Section id="donnees" titre="12. Données personnelles">
        <p>
          Les données transmises lors d’une commande servent à la traiter et à la livrer. Le détail et vos droits
          figurent dans la page <Link href="/confidentialite" className={lien}>Confidentialité</Link>.
        </p>
      </Section>

      <Section id="droit" titre="13. Droit applicable">
        <p>
          Les présentes conditions sont soumises au droit français. En cas de litige, le client peut saisir, à son
          choix, l’une des juridictions territorialement compétentes en vertu du code de procédure civile ou la
          juridiction du lieu où il demeurait au moment de la conclusion du contrat ou de la survenance du fait
          dommageable (article R. 631-3 du code de la consommation).
        </p>
      </Section>

      <Section id="formulaire" titre="14. Formulaire de rétractation">
        <p>À compléter et renvoyer uniquement si vous souhaitez vous rétracter du contrat (un email clair suffit aussi).</p>
        <Encadre>
          <p>
            À l’attention de Ssæa Paris, <Info valeur={I.adresse} quoi="adresse postale" />, <EmailBoutique /> :
          </p>
          <p>
            Je/nous (*) vous notifie/notifions (*) par la présente ma/notre (*) rétractation du contrat portant sur la
            vente du bien (*)/pour la prestation de services (*) ci-dessous :
          </p>
          <p>
            Commandé le (*)/reçu le (*) :<br />
            Nom du (des) consommateur(s) :<br />
            Adresse du (des) consommateur(s) :<br />
            Signature du (des) consommateur(s) (uniquement en cas de notification du présent formulaire sur papier) :<br />
            Date :
          </p>
          <p className="text-sm text-pierre">(*) Rayez la mention inutile.</p>
        </Encadre>
      </Section>
    </PageLegale>
  )
}
