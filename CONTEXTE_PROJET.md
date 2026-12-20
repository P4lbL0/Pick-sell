# CONTEXTE PROJET — Pick Sell
> Fichier mis à jour à chaque modification. Dernière MAJ : 2026-12-19

---

## RETOURS DE LA BOUTIQUE DU 2026-12-19 — refonte en Ssaea Paris (maquette validée, code en cours sur la branche `refonte-ssaea`)

La boutique a envoyé un PDF de 12 pages (« modif site ssaea »). Consigne d'Angelos : **repartir de zéro**, ne pas s'attacher au design actuel. Questionnaire « Arbitrages refonte Ssaea » répondu le 2026-12-19 ; **maquette validée le 2026-12-19** : canevas claude.ai « Maquette Ssaea Paris » (https://claude.ai/artifact/P8FxoGfwZuDVCd18XLfm1H, privé).

### Décisions du questionnaire (2026-12-19)
| Sujet | Décision |
|-------|----------|
| Périmètre | Nouveau design et nouvelles pages ; **on garde la base Supabase et l'admin** |
| Informatique | Sort du site ; ira sur un **petit site à part sous le nom Pick Sell** (à faire plus tard) |
| Livraison du chantier | **Tout d'un coup** (le site actuel reste en ligne tel quel jusqu'à la bascule) |
| Adresse | Acheter un nom de domaine (ex. ssaea-paris.fr, selon disponibilité) |
| Logo | Redessiné en SVG d'après `public/logo.jpg` → `public/brand/ssaea-logo.svg` (aiguille séparée, `id="aiguille"`, pivot au point 259.6 518.7 du viewBox) |
| Animation | Logo à l'arrivée sur le site (l'aiguille fait un tour et se pose, ~2 s), puis fondu léger entre les pages |
| Statut légal | Kbis reçu (gardé hors dépôt) : **entrepreneur individuel immatriculé au RCS** en novembre 2026, nom commercial « Ssæa Paris ». Le régime micro n'apparaît pas sur un Kbis : à confirmer par la boutique. Activité artisanale (réparation) en attente de validation par la Chambre des métiers |
| Panier validé | Paiement par carte **Stripe** (l'entreprise est immatriculée : plus besoin de l'étape « demande de commande ») ; compte Stripe à ouvrir par la boutique |
| Compte client | Facultatif, connexion par **lien reçu par email**, sans mot de passe |
| Livraison | **Colissimo suivi à prix fixe** + remise en main propre (Île-de-France, sur rendez-vous) |
| 9 Seiko MOD | Vont dans « Notre collection Ssaea » (renommer les modèles sans « Seiko » ni noms Rolex/Tissot) |
| Présentation interactive | Récit au défilement avec photos détourées, façon Audi (pas de 3D) |
| Univers Création | On garde le **configurateur 3D**, avec le vrai catalogue de pièces et de prix (toujours pas reçu) |
| Services | Liste type de 8 interventions « sur devis », la boutique corrige |

À fournir par la boutique : prix fixe Colissimo, caractéristiques de chaque montre (diamètre, verre, étanchéité), noms des modèles Ssaea, liste des services corrigée, photos d'atelier, catalogue réel du configurateur, 4 à 6 photos détourées par modèle Ssaea, confirmation du régime (micro ou non, pour la mention TVA), SIRET complet, choix d'afficher ou non l'adresse personnelle dans les mentions légales (sinon domiciliation). Le Kbis indique encore `pick-sell.vercel.app` comme site : à mettre à jour après le changement de domaine.

Demandes (page du PDF → demande → site de référence) :
| p. | Demande | Référence |
|----|---------|-----------|
| 2 | Nom **Ssaea Paris** partout (plus de Pick Sell), « Seiko MOD » retiré ; garder le fond à motif de montre + y ajouter le S à aiguille du logo | — |
| 3 | En-tête : « Ssæa » seul, lien **Collection**, icônes **compte** et **panier**, bouton « Services » ; autres animations/couleurs pour le titre | — |
| 4 | Animation du logo à l'entrée du site et aux changements de page | duxotwatches.com |
| 5 | Accueil en **3 univers** : Création / Collection / Services, chacun son fond et sa couleur | mercedes-benz.fr |
| 6 | Univers Création : texte à gauche, montre entourée de pièces à droite, « Créer ma montre » | yansmode.com/password |
| 7 | Collection en 3 catégories : Notre collection Ssaea / Montres diverses / Pièces et accessoires | — |
| 8 | Fiche produit : « Ajouter au panier », Description et Caractéristiques en accordéons, tout modifiable | — |
| 9 | Barre panier fixe en bas de la fiche | omegawatches.com (Planet Ocean) |
| 10 | Présentation interactive pour la collection Ssaea (plus tard) et quelques montres neuves | audi.fr (A3 Sportback) |
| 11 | Services : « Montre personnalisée » retirée ; cartes à choisir avec photo en fond | horlogeriedupassage.fr, montreservice.fr |

Ce que font vraiment les sites de référence (vus le 2026-12-19, captures locales non versionnées dans `docs/screens/references/`) :
- **Duxot** : écran plein couleur de fond avec le logo au centre, s'efface en 0,2 s quand la page est chargée, revient à chaque changement de page. Le fond rouge de la capture du PDF était un visuel Black Friday (remplacé depuis).
- **Mercedes** : pilule à 3 choix (Mercedes-Benz / AMG / Maybach) posée à cheval entre la bannière sombre et le contenu ; chaque choix ouvre la gamme filtrée.
- **Yan's Mode** : page coupée en deux, gauche claire (titre, texte, email, contacts), droite sombre (montre entourée de vignettes de pièces, bouton blanc « Créer ma montre »). Le personnalisateur derrière est en 2D (photos superposées), choix à gauche, montre à droite, bouton « Surprends-moi ».
- **Omega** : barre fixe en bas (vignette, nom, prix, bouton « Ajouter au panier »), cachée tant que le vrai bouton est visible, glisse en 0,4 s quand on le dépasse. Accordéons Description / Caractéristiques / Données techniques / Bracelet.
- **Audi** : pas de 3D. Voiture détourée sur fond sombre, épinglée pendant le défilement, zoom à travers les lettres « A3 » qui laissent voir la voiture, puis chiffres clés.
- **Horlogerie du Passage** : 8 cartes blanches arrondies sur fond crème, titre + ligne + prix « dès », « Voir la page → ».
- **Montre Service** : bloc gris arrondi, titre + « Nous contacter » à gauche, grande photo d'atelier à droite.

Maquette (8 écrans) : accueil (animation du logo, grille + S à aiguille en fond, titre avec 3 animations et 3 coloris en réglages, pilule Création / Collection / Services avec 3 fonds : sable, ivoire, bleu-gris), collection en 3 onglets avec les vrais produits, fiche produit (accordéons, barre panier façon Omega), panier (livraison, compte facultatif, paiement Stripe, CGV), Création (façon Yan's Mode), Services (8 cartes + formulaire de devis), planche du logo, storyboard de la présentation façon Audi. Typo : Bodoni Moda (titres) + Inter (texte) ; noir #0E0E0F, ivoire #F5F1EA, laiton #C2A56E.

Repéré en préparant la maquette : plusieurs fiches « Montres diverses » ont une description qui commence par « -60% nouveaux utilisateurs shein » (texte copié, visible sur le site actuel).

### Avancement du code (branche `refonte-ssaea`)
Tout se code sur la branche `refonte-ssaea` : `main` (le site en ligne) ne bouge pas jusqu'à la bascule. Chaque push de la branche donne un aperçu Vercel.

| Étape | Contenu | État |
|-------|---------|------|
| 1 | Fondations + accueil : polices Bodoni Moda / Inter (layout racine), couleurs en jetons Tailwind (`noir`, `ivoire`, `laiton`, `sable`, `brume`, `acier`…), favicon S + aiguille, groupe de routes `src/app/(site)/` (intro du logo une fois par session, en-tête, pied, fondu entre pages), accueil (bannière + pilule Création / Collection / Services avec les vraies photos), panier local (`src/lib/panier.ts`), catalogue (`src/lib/catalogue.ts`), catégories et services (`src/lib/boutique.ts`) | Fait le 2026-12-19 |
| 2 | Collection `/collection/[categorie]` (`/collection` → `/collection/ssaea`), fiche `/produit/[id]` (volets Description / Livraison, barre panier fixe façon Omega), page `/panier` (prix et stock relus via `GET /api/panier?ids=`, quantités bornées au stock, articles vendus signalés, choix de la livraison, récapitulatif) | Fait le 2026-12-19 |
| 3 | Commandes : tables `orders` / `order_items` (migration `20261219120000_commandes.sql`), `POST /api/commandes` (prix relus en base), Stripe Checkout + webhook `/api/stripe/webhook` (sans clé Stripe : la commande est enregistrée comme « demande » et la boutique recontacte le client), page `/commande/merci` (vide le panier), espace client `/compte` par lien email (codé, fermé jusqu'au lancement), page **Commandes** de l'admin avec pastille | Fait le 2026-12-19 |
| 4 | `/creation` (texte à gauche, montre entourée des vraies pièces en stock à droite, 4 étapes), configurateur 3D déplacé sur `/creation/configurateur` et restylé (couleurs de la marque, « Seiko » retiré, hors moteurs de recherche tant que le catalogue est une démo), `/services` (bannière + 8 cartes qui présélectionnent le formulaire de devis, `?besoin=` lu depuis l'accueil), `/contact` refait (contacts de la table `contacts`, formulaire vers Messages) | Fait le 2026-12-19 |
| 5 | Pages légales, SEO (sitemap, redirections 301 depuis `/horlogerie/**` et `/informatique/**`), suppression des anciennes pages, admin (libellés, caractéristiques), présentation façon Audi | Fait le 2026-12-20 (caractéristiques, admin, pages légales, redirections, sitemap, nettoyage), **sauf la présentation façon Audi : en attente des photos détourées, des noms de modèles et des chiffres du mouvement** (décision d'Angelos du 2026-12-20) |

Reporté volontairement :
- encart « Présentation » de la collection Ssæa et pages de modèles façon Audi (maquette) : à coder quand la boutique fournira 4 à 6 photos détourées par modèle, les noms de modèles et les chiffres du mouvement (stocker plusieurs photos par montre demandera une évolution de la base) ;
- tarif Colissimo : `TARIF_COLISSIMO = null` dans `src/lib/boutique.ts`, affiché « à confirmer » tant que la boutique ne l'a pas donné ;
- page Commandes de l'admin : compilée et protégée (redirection vers la connexion vérifiée), mais pas vue à l'écran en local faute de session admin sur la machine de test ;
- parcours complet avec une vraie commande en base : le 2026-12-20, avec accord, une demande de test a été créée en production (`SS-1001`, statut `demande`, stock inchangé, page merci OK, lecture anonyme refusée) puis supprimée, compteur remis à 1001. « Marquer payée » (décompte du stock) n'a pas été joué. Testé aussi sans écriture : refus serveur (CGV, email, panier vide, nom manquant, article indisponible), webhook fermé sans clés (503), `/auth/confirm` sans jeton → `/compte?lien=invalide`, message d'erreur et redirection du panier (réponse simulée dans le navigateur).

Étape 4, à savoir :
- le formulaire de devis de `/services` a des champs fixes (service, marque et modèle, problème, nom, email, téléphone), comme sur la maquette : il n'utilise plus la configuration modifiable de l'admin (Devis > formulaires), qui ne sert plus à rien côté site depuis la suppression des anciennes pages. Les demandes arrivent toujours dans l'admin > Devis (type « Réparation », champs Service / Montre / Problème) ;
- pas d'envoi de photos dans ce formulaire (il faudrait ouvrir un envoi de fichiers public, avec protection contre les abus) : le texte invite à les envoyer en réponse à l'email de la boutique ;
- l'ancienne page `/contact` (`src/app/contact/`) est remplacée par celle du nouveau site (même adresse) ; l'ancien configurateur `/horlogerie/configurateur` redirige vers `/creation/configurateur` (avec le paramètre `?c=`) depuis l'étape 5 ; le lien « Voir la montre en 3D » de l'admin Devis pointe déjà vers `/creation/configurateur`.

Étape 5, à savoir :
- **Caractéristiques** : colonne `products.caracteristiques` (liste JSON de `{ libelle, valeur }`, migration `20261220120000_caracteristiques.sql`). Saisie dans l'admin > Produits (bloc « Caractéristiques » : ajouter, monter, descendre, retirer une ligne ; « Proposer les lignes habituelles » pré-remplit Diamètre, Épaisseur, Verre, Étanchéité, Mouvement, Bracelet). Une ligne sans libellé ou sans valeur n'est pas enregistrée. Le volet n'apparaît sur la fiche que s'il y a au moins une ligne : aujourd'hui toutes les fiches sont vides, c'est à la boutique de les remplir ;
- **Admin** : catégories affichées sous leur nom de boutique (`LIBELLES_CATEGORIE` dans `src/lib/boutique.ts` : « Notre collection Ssæa », « Montres diverses », « Pièces et accessoires », les catégories informatique marquées « ancien site ») ; en-tête et page de connexion au nom de Ssæa Paris.

Étape 5, redirections et nettoyage :
- **Redirections** (`next.config.ts`, permanentes 308) : `/horlogerie` → `/collection/ssaea`, `/horlogerie/products/:id` → `/produit/:id`, `/horlogerie/configurateur` → `/creation/configurateur`, `/horlogerie/services/custom` → `/creation`, `/horlogerie/services/**` → `/services`, autre `/horlogerie/**` → `/collection/ssaea`. **`/informatique/**` → `/` en temporaire (307)** : à faire pointer vers le futur petit site Pick Sell quand il existera (décision du 2026-12-20). Les paramètres d'adresse suivent.
- **Sitemap** : les 11 pages du nouveau site + les fiches des trois catégories (53 au 2026-12-20) ; le configurateur n'y est pas tant que son catalogue est une démo.
- **Supprimé** (l'historique Git le garde) : pages `src/app/horlogerie/**` et `src/app/informatique/**`, 15 composants qui ne servaient qu'à elles (`Header`, `Footer`, `Navigation`, `ProductCard`, `ProductDetail`, `HeroSlider`, `HeroVideo`, `QuoteRequestForm`…), `product-helpers.ts`, exports morts (`INFORMATIQUE_VISIBLE`, `CATEGORIES`, `EXTERNAL_LINKS`…), styles d'animation de l'ancien site dans `globals.css` (348 → 128 lignes), fichiers par défaut de `public/`. Gardés : `public/logo.jpg` (logo d'origine, source du SVG) et la vidéo de la montre phare (`public/videos/`), qui pourra resservir.
- **Admin** (choix d'Angelos du 2026-12-20 : « retirer du menu, garder les données ») : Coloris, Services, Blocs de contenu et Bannières ne sont plus dans le menu, l'onglet Devis > Formulaires est retiré ; les pages restent à leur adresse et les tables en base (pour les réafficher : la ligne commentée en tête de `src/app/admin/layout.tsx`, et le commentaire dans `src/app/admin/quotes/page.tsx`). Tableau de bord : Commandes à traiter, devis, messages, produits en vente. L'onglet Devis > Grilles tarifaires n'a jamais été relié au site (inchangé).
- README et `.env.example` réécrits pour le nouveau site.

### Pages légales : ce que la boutique doit fournir avant la mise en ligne
Pages `/mentions-legales`, `/conditions-de-vente`, `/confidentialite`, `/livraison-et-retours` (rédigées le 2026-12-20 sur un modèle d'entreprise individuelle qui vend à des particuliers ; **à faire relire par la boutique**). Les informations manquantes s'affichent surlignées « à compléter : … ». Tout se remplit dans **un seul fichier**, `src/lib/infos-legales.ts` (sauf le tarif Colissimo, dans `src/lib/boutique.ts`, et l'email, repris de l'admin > Contacts). Rien n'a été recopié du Kbis (dépôt public).
- nom et prénom de l'exploitant (obligatoire pour une entreprise individuelle), adresse du siège ou de la domiciliation, téléphone ;
- SIRET, immatriculation (RCS + ville du greffe), mention de TVA (« TVA non applicable, art. 293 B du CGI » si micro-entreprise en franchise, sinon le numéro de TVA) ;
- directeur de la publication (en général l'exploitant) ;
- médiateur de la consommation : adhésion **obligatoire** pour vendre aux particuliers (nom, adresse, site) ;
- tarif Colissimo, zones desservies, délai d'expédition, adresse de retour ;
- service d'envoi des emails une fois choisi (cité dans Confidentialité).

À savoir sur ces textes :
- l'encadré de la garantie légale de conformité (CGV, section 9) est le texte imposé par l'article D. 211-2 du code de la consommation, recopié mot pour mot (vérifié sur deux reproductions, Légifrance refusant les téléchargements automatiques) : ne pas le reformuler ;
- les CGV prévoient les deux modes de commande (paiement Stripe, ou « demande » tant que Stripe n'est pas branché) et annoncent une confirmation par email : aujourd'hui elle est envoyée à la main depuis l'admin (« Écrire au client ») ; à automatiser avec le service d'emails ;
- Confidentialité annonce une conservation des statistiques de visite (`product_events`) de **25 mois** : rien ne les efface encore, une purge automatique est à mettre en place avant le lancement ;
- l'hébergeur doit en principe être cité avec son téléphone : Vercel n'en publie pas, seule son adresse officielle (Covina) est indiquée ;
- la plateforme européenne de règlement en ligne des litiges a fermé en 2025 : elle n'est volontairement pas citée.

### Commandes : comment ça marche
- **Sans clé Stripe (aujourd'hui)** : le panier envoie une **demande** (email, nom, téléphone facultatif). Statut `demande`, rien n'est décompté. Dans l'admin, « Marquer payée » (règlement reçu hors site) décompte le stock via la fonction SQL `valider_paiement_commande`.
- **Avec clé Stripe** : le panier crée la commande (`attente_paiement`) puis renvoie vers Stripe Checkout (30 min). Le webhook valide le paiement, décompte le stock et passe la commande en `payee` — ou `a_verifier` si une pièce n'était plus en stock (à rembourser depuis Stripe ou à régulariser). Session expirée → `annulee`.
- Le bouton « Payer par carte » reste bloqué tant que `TARIF_COLISSIMO` vaut `null` (on ne peut pas encaisser des frais de port inconnus) : la boutique doit donner le prix, ou choisir la remise en main propre.
- Statuts : `demande` → `payee` → `expediee` / `remise`, ou `annulee`. Numéro lisible `SS-1001`, `SS-1002`… Pastille de l'admin : commandes `demande` / `payee` / `a_verifier` pas encore vues.
- Le client connecté ne lit que **ses** commandes (RLS sur l'email du compte) ; l'admin passe par la clé service.

### À faire au lancement (paiement et compte client)
1. **Stripe** (une fois le SIRET fourni) : créer le compte, mettre `STRIPE_SECRET_KEY` dans Vercel ; créer un point de terminaison webhook vers `https://<domaine>/api/stripe/webhook` avec les événements `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`, et mettre son secret dans `STRIPE_WEBHOOK_SECRET`. **Redéployer** ensuite : la page `/panier` est statique et lit la clé au build.
2. **Tarif Colissimo** : renseigner `TARIF_COLISSIMO` dans `src/lib/boutique.ts`.
3. **Compte client** : brancher un service d'envoi d'emails (Resend ou Brevo, sur le nom de domaine) comme SMTP de Supabase, autoriser les inscriptions par email dans Supabase (Authentication), ajouter `https://<domaine>/auth/confirm` aux URL de redirection autorisées, puis mettre `NEXT_PUBLIC_COMPTES_CLIENTS=1` dans Vercel et redéployer. Sans ça, `/compte` affiche « L'espace client ouvre bientôt ».
4. **Pages légales** : remplir `src/lib/infos-legales.ts` avec les informations de la boutique (liste dans « Pages légales : ce que la boutique doit fournir »), adhérer à un médiateur de la consommation, faire relire les textes, mettre en place la purge des statistiques de visite de plus de 25 mois. Vérifier qu'il ne reste aucun « à compléter » sur les quatre pages.

Point d'attention : les photos produit sont les originaux du téléphone (1,5 à 2,5 Mo). En local sur une connexion lente, l'optimiseur d'images de Next renvoie parfois 504 (délai de 7 s dépassé) ; sur Vercel ça passe. À terme : réduire les photos à l'envoi dans l'admin.

Captures : `docs/screens/refonte-accueil-ordinateur.jpeg`, `refonte-accueil-mobile.jpeg`, `refonte-accueil-creation.jpeg`, `refonte-accueil-services.jpeg`, `refonte-collection-ordinateur.jpeg`, `refonte-produit-ordinateur.jpeg`, `refonte-produit-barre.jpeg`, `refonte-produit-mobile.jpeg`, `refonte-panier-ordinateur.jpeg`, `refonte-panier-mobile.jpeg`, `refonte-commande-ordinateur.jpeg`, `refonte-commande-mobile.jpeg`, `refonte-compte-ordinateur.jpeg`, `refonte-creation-ordinateur.jpeg`, `refonte-creation-mobile.jpeg`, `refonte-configurateur-ordinateur.jpeg`, `refonte-services-ordinateur.jpeg`, `refonte-services-mobile.jpeg`, `refonte-contact-ordinateur.jpeg` (coordonnées masquées : le dépôt est public), `refonte-fiche-caracteristiques.jpeg`, `refonte-admin-caracteristiques.jpeg` (données de démonstration, pas en base), `refonte-cgv-ordinateur.jpeg`, `refonte-cgv-a-completer.jpeg`, `refonte-cgv-mobile.jpeg`, `refonte-livraison-ordinateur.jpeg`, `refonte-confidentialite-ordinateur.jpeg`, `refonte-mentions-ordinateur.jpeg` (email masqué).

---

## 🔍 AUDIT DU 2026-11-07 (code + base + prod) — corrigé le même jour

Choix validés via le questionnaire d'audit (artefact « Arbitrages Pick Sell ») :

| Sujet | Décision |
|-------|----------|
| Vidéo | Pub de la montre phare (`render/montre/sortie/phare_v2_pub.mp4`) en **fond plein écran recadré, en boucle**, sur la **page Horlogerie seulement** |
| Chiffres de l'accueil | **Chiffres réels** calculés depuis la base (montres en vitrine, Seiko MOD en stock, montres vendues, prix d'entrée Seiko MOD). Plus de « 50+ / 100+ / 100 % / 24 h » ni de badge « Ouvert » |
| Informatique | **Masquée** : pages en ligne mais plus liées (accueil, contact, sitemap). Interrupteur `INFORMATIQUE_VISIBLE` dans `src/lib/site.ts`. *Dépassé le 2026-12-20 : pages et interrupteur supprimés, `/informatique/**` redirige vers l'accueil.* |
| Produits vendus / stock 0 | Laissés comme avant (mélangés, « Rupture ») |
| Grille mobile | 1 colonne (inchangé) |
| Descriptions | Hashtags et emojis **masqués à l'affichage** (`src/lib/texte.ts`), rien ne change en base |
| Mentions légales | **Plus tard** (infos de la boutique à fournir : statut, SIRET, adresse) |
| Nouveaux devis / messages | **Pastille** dans l'admin (pas d'email) |
| Nettoyage base | Fait : blocs `concept_horlogerie` / `concept_informatique` supprimés, colonne `products.vinted_link` supprimée (migration `20261107120000_nettoyage_restes.sql`) |

Corrigé :
- **Faille critique Next.js** (exécution de code à distance via l'optimiseur d'images SVG, cache ISR…) : 16.3.5 → **16.4.5**, `npm audit` à 0. `dangerouslyAllowSVG` retiré de `next.config.ts` (plus de SVG dans l'optimiseur d'images).
- **Descriptions invisibles en mode sombre** (téléphone en thème sombre → texte blanc sur fond blanc) : le site force `color-scheme: light`. Retours à la ligne des descriptions gardés (`TexteRiche`, classe `.texte-riche` dans `globals.css`, pas de plugin typography).
- **Image cassée** des produits sans photo (`/placeholder.jpg` inexistant) → `PLACEHOLDER_IMAGE`.
- **Messages du formulaire Contact** : enregistrés depuis mars mais lisibles nulle part → page **`/admin/messages`** (lire, répondre par email, lu / non lu, supprimer).
- **Mot de passe** : page **`/admin/compte`** pour le changer soi-même.
- **SEO** : `sitemap.xml` (pages + fiches horlogerie), `robots.txt`, titre / description / photo de partage par fiche produit, données structurées Product (prix, stock), image de partage par défaut `public/og-horlogerie.jpg`, `metadataBase`.
- **Stats** : visites de robots ignorées à l'enregistrement (`src/lib/robots-ua.ts`) et écartées dans `/admin/stats` ; lecture paginée (Supabase plafonne à 1 000 lignes) ; CA arrondi au centime.
- Fiches produit horlogerie / informatique fusionnées dans `ProductDetail` ; catégories en français sur les cartes ; liens imbriqués dans des boutons corrigés ; contrastes relevés ; animations coupées si « réduire les animations ».
- **Plus aucun emoji dans le code** (≈ 130 remplacés par des icônes SVG `Icon` / `AdminIcon`, ou retirés des libellés de listes).
- `src/lib/api/client.ts` (inutilisé) supprimé. Faux bloc « Infos système » du tableau de bord retiré.

Reste ouvert :
- Mentions légales + politique de confidentialité (obligatoires, en attente des infos boutique).
- Lint : 13 erreurs de la règle React Compiler sur le chargement des données des pages admin (`react-hooks/immutability`, `set-state-in-effect`), apparues avec eslint-config-next 16.4. Aucun effet visible ; chantier séparé.
- Descriptions copiées d'un autre site (« achetez Montre Homme Jaguar… ») et titre en double « montre Geneva doré » : à reprendre par la boutique.

### 🎬 Vidéo de la page Horlogerie
- Fichiers : `public/videos/montre-phare-paysage.mp4` (1080×810, cadrée sur le cadran, 1,9 Mo) et `montre-phare-portrait.mp4` (720×1280, 1,5 Mo) ; images fixes `.jpg` du même nom (montre éclairée) pour « réduire les animations ».
- Composant `src/components/common/HeroVideo.tsx` : choisit la version selon la forme de la bannière (un seul fichier téléchargé), lecture seulement si visible et onglet ouvert.
- Affichée dans la bannière de secours de `/horlogerie` : si une bannière avec image ou vidéo est créée dans l'admin, elle passe devant.
- **Crédit CC BY 4.0 obligatoire** (modèle de Yevhen Artamonov) en bas à droite de la bannière : à garder.
- Refaire les fichiers depuis la vidéo source : recadrage `crop=1080:810:0:495` (paysage) / `scale=720:1280` (portrait), H.264 CRF 25-26, sans son, `+faststart`.

---

## 🔍 AUDIT DU 2026-09-18 (code + base Supabase + prod testés)

> Cette section remplace les listes de bugs plus bas quand elles se contredisent.

### ✅ Corrigé le 2026-09-18 (chantier sécurité)
- Sécurité points 1 à 7 ci-dessous : **tous corrigés** (connexion admin, RLS refermée, storage fermé, Next 16.3.5, images limitées à Supabase).
- Admin cassé : **tout corrigé** (bannières, blocs de contenu, services — y compris le lien de contact qui ne s'enregistrait jamais —, coloris, grilles tarifaires). Testé de bout en bout.
- Restent ouverts : sections « Données » et « Qualité / SEO / légal ».
- Front responsive (même jour) : menu mobile ajouté sur les univers (il n'y avait aucune navigation sous 768 px), débordement horizontal de 12 px corrigé, pied de page branché sur la table `contacts` (liens email/WhatsApp/Instagram/TikTok étaient cassés), page Contact nettoyée (@pseudo, icônes SVG, section vide masquée), bannières sans image ni vidéo ignorées (repli sur le hero du thème), `lang="fr"`, animations désactivées si l'utilisateur réduit les animations. Vérifié sans débordement à 320 / 375 / 768 / 1280 px sur 15 pages. Captures : `docs/screens/`.
- Données corrigées : lien WhatsApp au format international (`wa.me/33…`, l'ancien `wa.me/06…` ne fonctionnait pas), URL Instagram sans espace, plateforme en minuscules. L'admin convertit maintenant un numéro saisi en 06… automatiquement.

## ⌚ Configurateur 3D (démo, depuis le 2026-09-19)

- **Page cachée** `/horlogerie/configurateur` : reliée nulle part, `noindex`. Démo à faire valider par la boutique ; elle **remplacera la page Sur-mesure** (`/horlogerie/services/custom`) une fois validée — ne pas toucher à Sur-mesure d'ici là.
- L'acheteur tourne la montre en 3D, l'écarte avec le curseur « Vue éclatée », touche une pièce pour ouvrir ses choix, voit le prix bouger, puis envoie une **demande de devis** (table `quote_requests`, `service_type = 'custom'`, `data.source = 'configurateur'`).
- **Catalogue** : `src/lib/configurateur/catalogue.ts` = **exemples** (`CATALOGUE_DEMO = true`, bandeau « Démo » sur la page, mention « prix d'exemple » jusque dans l'admin). À remplacer par la liste de la boutique (questionnaire envoyé). Prix de base 140 € : la configuration de départ (montre phare, produit n° 51) retombe sur son prix réel de 160 €.
- **Règles** (incompatibilités, prix, code de lien) : `src/lib/configurateur/regles.ts`, partagé page / serveur. La route `/api/quote-requests` **recalcule** prix et récapitulatif à partir du code : on ne fait pas confiance à la page.
- **Lien partageable** : `?c=cadran.lunette.bracelet.aiguilles.chiffres.couleurChiffres.date.fond` (ex. `?c=noir.cannelee.president.baton.arabes.noir.aucune.transparent`). L'admin Devis affiche la montre composée et un bouton « Voir la montre en 3D ».
- **3D** : three.js (`src/components/configurateur/Visionneuse.tsx`), rendu à la demande (rien ne tourne quand l'image est fixe). Modèle `public/configurateur/montre.glb` (0,9 Mo, compressé Draco, décodeur dans `public/draco/`), toutes les variantes dedans. Il est **généré** par `render/montre/configurateur.py` (dossier `Desktop/Projet/render`, Blender) : ne jamais l'éditer à la main, ré-exporter puis recopier. Noms des nœuds `piece__variante` = identifiants du catalogue.
- **Heure réelle** : les aiguilles affichent l'heure de l'appareil. La trotteuse avance par 8 battements/seconde (cadence d'un mouvement mécanique, 28 800 A/h), donc 8 images/s au lieu de 60. Tout s'arrête quand l'onglet est caché ou la montre sortie de l'écran. Les aiguilles sont gravées dans la pose vitrine 10 h 10 : le décalage est **mesuré au chargement** sur la géométrie, un ré-export Blender dans une autre pose n'a donc rien à casser. Le quantième du guichet reste celui gravé dans le modèle.
- **Crédit obligatoire** (licence CC BY 4.0 du modèle d'origine de Yevhen Artamonov) : ligne en bas du panneau, à garder.
- Captures : `docs/screens/configurateur-desktop.jpeg`, `configurateur-eclatee.jpeg`, `configurateur-mobile.jpeg`.

## 🔐 Connexion admin & écritures (depuis le 2026-09-18)

- `/admin` et `/api/admin/*`, `/api/upload` sont protégés par `src/proxy.ts` (redirection vers `/admin/login`) **et** par `requireAdmin()` dans chaque route (`src/lib/supabase-auth.ts`).
- Est admin un compte Supabase Auth dont `app_metadata.role = 'admin'` (modifiable seulement avec la clé service). Une inscription publique ne donne donc aucun accès.
- **Créer / promouvoir un admin** : `node scripts/create-admin.mjs email@exemple.com "MotDePasse"` (depuis `pick-sell/`, 10 caractères min.). Relancer la commande change le mot de passe.
- **Toutes les écritures passent par le serveur** : pages admin → `adminApi()` (`src/lib/admin-api.ts`) → routes `/api/admin/*` bâties sur `createAdminCrud()` (`src/lib/admin-crud.ts`, liste blanche de colonnes + vidage du cache ISR). Le navigateur ne doit **jamais** écrire directement dans Supabase avec la clé publique.
- RLS : le public (clé anon) peut seulement **lire** products, product_colors, services, hero_slides, content_blocks, contacts, quote_form_configs, reviews. Aucun accès public à product_events, service_quotes, contact_messages, quote_requests. Storage : aucune policy (bucket public en lecture par URL), 5 Mo max, images uniquement.
- **Migrations** : dossier `supabase/migrations/`, appliquées avec `supabase db query --linked -f <fichier>` (projet lié via `supabase link`). Les anciens `SUPABASE_MIGRATION*.sql` sont historiques.

### 🔴 Sécurité — critique
1. **Clé publique (anon) = droits d'écriture sur `products`** : n'importe quel visiteur peut créer / modifier / supprimer des produits directement via Supabase (testé). Cause : l'admin écrit en direct depuis le navigateur avec la clé anon, donc la RLS a été ouverte.
2. **Storage `products` : upload ET suppression publics** (testé, y compris fichiers non-image). Toutes les photos peuvent être effacées par un inconnu.
3. **XSS stockée possible** : `long_description` est rendue en HTML brut (`dangerouslySetInnerHTML`) et modifiable par n'importe qui (point 1).
4. **API `/api/admin/*` sans aucune authentification** (vérifié en prod) : lecture des demandes de devis (nom, email, téléphone — problème RGPD), des stats et du CA ; écriture/suppression sur produits, services, contacts, bannières.
5. **`/admin` ouvert** (pas de login ni de middleware).
6. `hero_slides` : insertion publique autorisée.
7. **Next.js 16.1.6 : failles critiques connues** (npm audit : 1 critique, 4 hautes) → monter en 16.3.x. `next.config.ts` autorise n'importe quel domaine http/https pour `next/image` (proxy d'images ouvert).

### 🟠 Admin cassé (testé en base)
- **Modifier une bannière ne fait rien** : la RLS bloque l'UPDATE anon sans renvoyer d'erreur → « enregistré » mais rien ne change. + la seule bannière en base (horlogerie) a une image vide → bandeau gris à la place du hero. C'est le « bannière qui bug » de la todo.
- **Modifier un bloc de contenu** : échoue (colonne `updated_at` inexistante), et la RLS bloquerait de toute façon.
- **Créer / modifier un service** : échoue (colonnes `images` et `updated_at` inexistantes). **Supprimer un service** : ne fait rien en silence (RLS).
- **Ajouter un coloris** / **une grille tarifaire** : refusé par la RLS.
- `PUT /api/admin/products` et `/api/admin/services` envoient `updated_at` → échouent (colonne absente). Non utilisés par les formulaires actuels, mais piège pour la suite.
- Messages du formulaire contact (`contact_messages`) : aucune page admin pour les lire.

### 🟡 Données
- 2 blocs de contenu en double (`concept_horlogerie` / `concept-horlogerie`, idem informatique) — seuls ceux avec tiret sont utilisés.
- `products` a 2 colonnes lien Vinted : `vinted_link` (vide partout, inutile) et `vinted_url`.
- Services : lien WhatsApp factice `wa.me/33123456789` sur les 3 services.
- Contacts : URL Instagram avec espace au début ; icônes en emoji ; plateforme `Instagram` avec majuscule → pas reconnue par la page contact.
- 4 produits sans image, 4 sans lien Vinted, 1 titre en double. 11 produits à stock 0 toujours affichés au catalogue.
- Storage : 70 fichiers / 108 Mo (≈1,5 Mo par photo, non compressées), 20 fichiers orphelins.
- Stats : 42 des 287 événements viennent de robots et sont comptés comme des visites. `limit(5000)` sera plafonné à 1000 lignes par Supabase.
- Types de dates mélangés (`timestamp` sans fuseau / `timestamptz`).
- Fréquentation : 124 événements en mai, 3 en août, **aucun depuis le 1er août** (le tracking fonctionne, testé).
- Pas de dossier de migrations : fichiers SQL V1/V2/V3 exécutés à la main, `supabase_schema.sql` est un dump non exécutable.

### 🟢 Qualité / SEO / légal
- Build OK, typecheck OK, lint : 58 erreurs (surtout `any` et apostrophes).
- `<html lang="en">` sur un site français. Pas de metadata sur les fiches produit, pas de sitemap ni de robots.txt (404 en prod).
- Pas de mentions légales, CGV, politique de confidentialité (obligatoire : on collecte nom/email/téléphone).
- 230 emojis dans l'UI (33 fichiers) à remplacer par des SVG.
- Fiches produit horlogerie / informatique dupliquées (2 × 151 lignes) ; `html-react-parser` installé mais inutilisé ; `lib/api/client.ts` quasi inutilisé.
- CA affiché en flottant brut (`869.1800000000001`) côté API.

---

## 🗂️ Stack technique
- **Framework** : Next.js 16.4.5 (App Router, Server Components, ISR)
- **UI** : React 19 + Tailwind CSS v4
- **BDD / Backend** : Supabase (PostgreSQL + Storage)
- **Langage** : TypeScript strict
- **Hébergement cible** : Vercel

---

## 📁 Structure du projet
```
pick-sell/
├── src/app/
│   ├── (site)/                   → Nouveau site Ssæa Paris (branche refonte-ssaea) : layout (intro du logo, en-tête, pied), template (fondu), page.tsx (accueil 3 univers)
│   │   ├── collection/, produit/[id]/, panier/  → Boutique
│   │   ├── creation/             → Univers Création + configurateur/ (3D)
│   │   ├── services/, contact/   → Atelier (8 cartes + devis), contact
│   │   ├── commande/merci/       → Confirmation (demande ou paiement), vide le panier
│   │   ├── compte/               → Espace client (lien email), fermé tant que NEXT_PUBLIC_COMPTES_CLIENTS ≠ 1
│   ├── auth/confirm/             → Retour du lien de connexion envoyé par email
│   │   └── livraison-et-retours/, conditions-de-vente/, mentions-legales/, confidentialite/  → Pages légales (infos dans src/lib/infos-legales.ts)
│   │                             (anciennes pages /horlogerie/** et /informatique/** supprimées le 2026-12-20 : redirections dans next.config.ts)
│   ├── admin/                    → Panel d'administration
│   │   ├── products/             → CRUD produits
│   │   ├── colors/, services/, content/, hero-slides/  → Coloris, services, blocs de contenu, bannières : n'alimentent plus le site, retirés du menu (pages toujours à leur adresse)
│   │   ├── quotes/               → Demandes de devis et grilles tarifaires (onglet Formulaires retiré)
│   │   ├── contacts/             → Infos de contact
│   │   └── commandes/            → Commandes de la boutique (statuts, note interne, « Marquer payée »)
│   └── api/
│       ├── upload/               → Upload images → Supabase Storage
│       ├── quote-requests/       → Soumission formulaires devis
│       ├── panier/, commandes/   → Relecture du panier, création des commandes (+ session Stripe)
│       ├── stripe/webhook/       → Validation des paiements Stripe
│       └── admin/                → API admin (products, services, configs)
```

---

## 🗄️ Tables Supabase

| Table | Description | Status |
|-------|-------------|--------|
| `products` | Produits (montres & PC) | ✅ Utilisée |
| `product_colors` | Variantes couleur | ✅ Table OK, admin OK, mais pas affiché sur fiche produit |
| `services` | Descriptions services | ✅ Utilisée en admin |
| `hero_slides` | Bannières slider | ✅ Utilisée |
| `content_blocks` | Blocs texte éditables | ✅ Utilisée en admin |
| `quote_requests` | Demandes de devis clients | ✅ Insertion OK, lecture admin ⚠️ (voir bug RLS) |
| `quote_form_configs` | Config champs formulaires | ✅ Utilisée (dynamique) |
| `service_quotes` | Grilles tarifaires | ⚠️ Table créée, admin présent mais non reliée au front |
| `reviews` | Avis clients | ❌ Table créée, JAMAIS utilisée |
| `contacts` | Infos contact (email/WA/etc.) | ⚠️ Admin OK mais page contact ne l'utilise pas |
| `product_events` | Tracking clics & visites (V3) | ✅ Insertion publique, lecture admin — alimente `/admin/stats` |
| `products.sold_*` | Colonnes `sold_at`, `sold_price`, `sold_channel` | ✅ Marquage vente manuelle depuis admin |
| `products.caracteristiques` | Lignes du volet « Caractéristiques » de la fiche (`jsonb`, liste, `[]` par défaut) | ✅ Créée le 2026-12-20, saisie dans l'admin > Produits |
| `orders` | Commandes de la boutique (numéro `SS-…`, statut, client, livraison, montants, adresse, session Stripe, note et « vu » admin) | ✅ Créée le 2026-12-19 (branche refonte-ssaea) |
| `order_items` | Articles d'une commande (titre et prix figés au moment de la commande) | ✅ Créée le 2026-12-19 |

### Storage Supabase
- **Bucket** : `products`
- **Usage** : Upload photos produits → `/products/{timestamp}-{filename}`
- **Accès** : URL publique auto-générée
- **Limite** : 5MB par image, images uniquement

---

## ✅ CE QUI FONCTIONNE

1. **Catalogue produits** — Affichage dynamique depuis Supabase (ISR 60s), filtrage par univers et catégorie
2. **Fiche produit** — Page détail avec image, prix, stock, description, bouton Vinted
3. **Hero Slider** — Auto-rotation configurable par univers
4. **Formulaires de devis** — Envoi réel vers Supabase (`quote_requests`), champs dynamiques depuis la BDD, validation serveur
5. **Upload images** — Fonctionne via `/api/upload` → Supabase Storage bucket `products`
6. **Panel admin** — CRUD complet : produits, services, coloris, bannières, contenu, contacts, configs devis
7. **Admin mobile** — Sidebar avec drawer responsive
8. **Revalidation ISR** — Les actions admin invalident le cache Next.js immédiatement
9. **Les deux univers** — Horlogerie et Informatique bien séparés avec thèmes distincts

---

## ❌ CE QUI NE FONCTIONNE PAS (bugs confirmés)

### 🔴 CRITIQUE

1. ~~**Formulaire Contact — simulation uniquement**~~ ✅ **CORRIGÉ** — sauvegarde dans `contact_messages`
   - `contact/page.tsx` ligne 29 : `setTimeout(() => {...}, 1000)` — fake submit
   - **Aucun email n'est envoyé, rien n'est sauvegardé en BDD**
   - Fix : brancher sur une vraie API (Resend, Nodemailer, ou table Supabase)

2. **Admin sans protection**
   - `/admin` est accessible par n'importe qui sans login
   - **N'importe qui peut modifier/supprimer tous les produits**
   - Fix : ajouter Supabase Auth ou middleware Next.js

3. **placeholder.jpg manquant**
   - Le code utilise `/placeholder.jpg` mais ce fichier n'existe pas dans `/public/`
   - Toutes les images manquantes → erreur 404 + image cassée
   - Fix : ajouter un vrai fichier `/public/placeholder.jpg`

### 🟠 IMPORTANT

4. **Page Contact — données codées en dur**
   - Email, téléphone, WhatsApp sont des faux hardcodés (`+33 1 23 45 67 89`, `contact@picksell.fr`)
   - La table `contacts` Supabase n'est pas lue par la page contact
   - Fix : fetch les contacts depuis Supabase au chargement

5. **RLS Supabase — lecture devis en admin**
   - La table `quote_requests` exige `authenticated` ou `service_role` pour SELECT
   - L'admin utilise le client anon (`lib/supabase.ts`) → les devis ne peuvent pas être lus
   - Fix : utiliser `SUPABASE_SERVICE_ROLE_KEY` dans les API routes admin (déjà fait dans `/api/quote-requests` mais pas dans `/api/admin/quote-requests`)

6. ~~**Boutons "Actions rapides" du dashboard**~~ ✅ **CORRIGÉ** — boutons deviennent des `<Link>` vers les pages admin

### 🟡 MINEUR

7. **`product_colors` non affichés**
   - Les coloris sont gérables en admin mais la fiche produit ne les affiche pas du tout

8. **Description longue rendue en texte brut**
   - `horlogerie/products/[id]/page.tsx` ligne 130 : `{product.long_description}` sans `dangerouslySetInnerHTML`
   - Le HTML n'est pas interprété

9. **Catégories en anglais sur les fiches**
   - `seiko-mod`, `diverse`, `computer` affiché tel quel au lieu de labels français

---

## 🔧 CE QUI PEUT ÊTRE AMÉLIORÉ / OPTIMISÉ

1. **SEO** — Pas de `<head>` metadata sur les pages horlogerie/informatique ni les fiches produit, pas de sitemap.xml, pas d'OG tags pour partage réseaux sociaux
2. **Pagination produits** — Aucune pagination, si beaucoup de produits → page lente
3. **Filtres et recherche** — Pas de filtrage par prix, catégorie, stock sur le catalogue
4. **Footer** — Hardcodé, pas connecté à la table `contacts`
5. **Table `reviews`** — Existe en BDD, pas utilisée du tout. Pourrait afficher les avis Vinted/interne sur les fiches produit
6. **Table `service_quotes`** — Grilles tarifaires non affichées au public
7. **`StickyHero` composant** — Importé dans les types mais jamais utilisé dans une page
8. **`strapi-schema.ts`** — Vestige inutile d'une ancienne architecture Strapi, peut être supprimé
9. **`useSupabase.ts` hook** — Probablement inutilisé, à vérifier

---

## 💡 CHOSES À AJOUTER (non pensées)

| Feature | Priorité | Raison |
|---------|----------|--------|
| **Authentification admin** | 🔴 Critique | Sécurité site en prod |
| **Envoi email** (Resend/Sendgrid) | 🔴 Critique | Confirmations devis + contact |
| **Mentions légales + CGV** | 🔴 Obligatoire | Loi française pour site commercial |
| **Politique RGPD + Cookie banner** | 🔴 Obligatoire | Loi française |
| **Avis clients** (table `reviews`) | 🟠 Important | Social proof = conversions |
| **Galerie photos produit** | 🟠 Important | Plusieurs photos par produit |
| **Filtres catalogue** (prix, stock) | 🟠 Important | UX catalogue |
| **Notifications nouvelles demandes** | 🟠 Important | Ne pas rater les leads |
| **Sitemap.xml + robots.txt** | 🟡 SEO | Référencement Google |
| **OG image** pour partage social | 🟡 Marketing | WhatsApp/Instagram preview |
| **Breadcrumb** sur les fiches | 🟡 UX | Navigation |
| **Page "Nos Réalisations"** | 🟡 Portfolio | Montrer le travail |
| **Lien Vinted visible** dans header/nav | 🟡 UX | Canal de vente principal |
| **Favoris** (localStorage) | 🟢 Nice | Engagement clients |

---

## 🔑 Variables d'environnement (.env.local)
```
NEXT_PUBLIC_SUPABASE_URL=https://vgumzdhhzuxkelemdkze.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
SUPABASE_SERVICE_ROLE_KEY=sb_secret_...
NEXT_PUBLIC_SITE_NAME=Pick Sell
NEXT_PUBLIC_VINTED_PROFILE=https://www.vinted.fr/member/your_id   ← À mettre à jour
NEXT_PUBLIC_WHATSAPP_NUMBER=+33XXXXXXXXX                           ← À mettre à jour
NEXT_PUBLIC_CONTACT_EMAIL=contact@picksel.com                      ← À mettre à jour
STRIPE_SECRET_KEY=sk_live_...           ← au lancement (sans elle : demandes de commande)
STRIPE_WEBHOOK_SECRET=whsec_...         ← au lancement, secret du webhook /api/stripe/webhook
NEXT_PUBLIC_COMPTES_CLIENTS=1           ← au lancement, une fois l'envoi d'emails branché
```

---

## 📋 HISTORIQUE DES MODIFICATIONS

| Date | Modification | Fichier(s) |
|------|-------------|------------|
| 2026-03-20 | Création du fichier contexte + audit initial | `CONTEXTE_PROJET.md` |
| 2026-03-20 | **Refonte UI complète** : homepage redesign, pages horlogerie/informatique, fiches produit | `src/app/page.tsx`, `horlogerie/page.tsx`, `informatique/page.tsx`, `products/[id]/page.tsx` |
| 2026-03-20 | **ContentSection** : support image/vidéo de fond avec overlay | `ContentSection.tsx` |
| 2026-03-20 | **ContentForm admin** : champs bg_image_url, bg_video_url, bg_overlay_opacity + upload | `ContentForm.tsx` |
| 2026-03-20 | **Formulaire contact** : sauvegarde Supabase (table `contact_messages`) + lecture contacts DB | `contact/page.tsx`, `api/contact/route.ts`, `api/contacts/route.ts` |
| 2026-03-20 | **Admin dashboard** : fix boutons quick actions (+ compteur devis nouveaux) | `admin/page.tsx` |
| 2026-03-20 | **Fiches produit** : HTML rendering, labels catégories FR, visuel amélioré | `products/[id]/page.tsx` x2 |
| 2026-03-20 | **placeholder.svg** créé + next.config.ts mis à jour (SVG support) | `public/placeholder.svg`, `next.config.ts` |
| 2026-03-20 | **SQL migration V2** créée (bg columns + contact_messages) | `SUPABASE_MIGRATION_V2.sql` |
| 2026-03-20 | **Types** : ContentBlock mis à jour avec bg fields | `lib/types/index.ts` |
| 2026-03-20 | **Favicon** : IMG_4018.jpeg copié en `src/app/icon.jpeg` (favicon onglet navigateur) | `src/app/icon.jpeg` |
| 2026-03-20 | **Fix SQL** : guillemets doubles → simples dans SUPABASE_MIGRATION_V2.sql | `SUPABASE_MIGRATION_V2.sql` |
| 2026-04-09 | **Nettoyage code mort** : suppression `useSupabase.ts`, `StickyHero.tsx`, `hooks/index.ts` (hooks Strapi obsolètes, jamais utilisés) | `src/hooks/`, `src/components/common/StickyHero.tsx` |
| 2026-04-09 | **Fix sécurité** : `api/admin/quote-requests/route.ts` — message d'erreur interne ne s'expose plus au client | `src/app/api/admin/quote-requests/route.ts` |
| 2026-04-09 | **Fix critique** : `getProductColors` ne fait plus de HTTP fetch (échoue en prod), requête directe Supabase à la place | `src/lib/product-helpers.ts` |
| 2026-04-09 | **Fix cosmétique** : tooltip couleur affichait `##ff0000` (double #) → corrigé | `src/components/common/ProductColors.tsx` |
| 2026-04-09 | **Nettoyage MD** : suppression de 15 fichiers d'audit redondants générés par Copilot (AUDIT_COMPLET, BUGS_PAR_FICHIER, PROBLEMES_CRITIQUES_TROUVES, RESUME_EXECUTIVE, RAPPORT_FINAL, CHANGEMENTS_IMPLEMENTES, CODEBASE_ANALYSIS, INDEX, COMMANDS, FIXES_RAPIDES, ENV_SETUP, SETUP_SUMMARY, SUPABASE_QUICKSTART, ADMIN_GUIDE, ARCHITECTURE) | racine du projet |
| 2026-04-19 | **Fond unifié** horlogerie/informatique → `bg-white` (main + section produits), textes adaptés (gray-900/gray-500) — sections hero/services gardent leur fond sombre (self-contained) | `src/app/horlogerie/page.tsx`, `src/app/informatique/page.tsx` |
| 2026-04-19 | **Fix SQL V3** : FK `product_events.product_id` → `BIGINT` (table `products.id` est `bigint`, pas `uuid`) | `SUPABASE_MIGRATION_V3.sql` |
| 2026-04-19 | **Stats : vente historique** : bouton "+ Ajouter une vente" (modal avec sélecteur produit, date custom, prix, canal) — API sell accepte désormais `sold_at` | `src/app/admin/stats/page.tsx`, `src/app/api/admin/products/sell/route.ts` |
| 2026-04-19 | **Stats : responsive mobile** : range-picker pill group, sections collapse, timeline scroll, modal fullscreen sur petit écran | `src/styles/admin.css`, `src/app/admin/stats/page.tsx` |
| 2026-04-19 | **Système de tracking clics/visites** : table `product_events` + API POST `/api/track` + helper `lib/track.ts` (sendBeacon/fetch) + composants `TrackPageView`, `VintedButton`, `ServiceLink` | `SUPABASE_MIGRATION_V3.sql`, `src/app/api/track/route.ts`, `src/lib/track.ts`, `src/components/common/TrackPageView.tsx`, `VintedButton.tsx`, `ServiceLink.tsx` |
| 2026-04-19 | **Tracking branché** sur landing, horlogerie, informatique, fiches produit (view_product + click_vinted + click_service), cartes produits | `src/app/page.tsx`, `horlogerie/page.tsx`, `informatique/page.tsx`, `*/products/[id]/page.tsx`, `components/common/ProductCard.tsx` |
| 2026-04-19 | **Dashboard stats admin** `/admin/stats` : overview, timeline 7/30/90/365 j, top produits, ventes, répartition par univers, events récents | `src/app/admin/stats/page.tsx`, `src/app/api/admin/stats/route.ts` |
| 2026-04-19 | **Marquage vente** : API `/api/admin/products/sell` + modal dans `ProductTable` (prix + canal vinted/direct/autre), stock auto → 0, annulation possible | `src/app/api/admin/products/sell/route.ts`, `src/components/admin/ProductTable.tsx`, `src/lib/types/index.ts` |
| 2026-04-19 | **Sidebar admin** : ajout lien "Statistiques & ventes" | `src/app/admin/layout.tsx` |
| 2026-09-18 | **Audit complet** code + base + prod (sécurité, admin, données, SEO) — voir section « AUDIT DU 2026-09-18 ». Aucun code modifié. | `CONTEXTE_PROJET.md` |
| 2026-09-18 | **Chantier sécurité** : connexion admin (Supabase Auth, rôle `admin`), proxy + `requireAdmin` sur toutes les routes admin/upload, écritures admin 100 % serveur (`admin-crud`, `admin-api`), nouvelles routes `content-blocks` et `service-quotes`, migration RLS (lecture seule publique, storage fermé), Next 16.3.5, images limitées à Supabase, correctifs admin (bannières, contenus, services, coloris, grilles), emojis admin → SVG / retirés, `html-react-parser` retiré | `src/proxy.ts`, `src/lib/*`, `src/app/api/**`, `src/app/admin/**`, `src/components/admin/*`, `supabase/migrations/20260918120000_securite_rls.sql`, `scripts/create-admin.mjs` |
| 2026-09-18 | **Front responsive** : menu mobile (`Navigation`), rognage horizontal, pied de page sur la table `contacts` (`Footer` serveur), icônes partagées `Icon` / `PlatformIcon`, page Contact revue, bannières vides ignorées, `lang="fr"`, reduced-motion, onglets bannières admin qui passent à la ligne, emojis → SVG sur les pages touchées | `src/components/common/*`, `src/app/contact/*`, `src/app/horlogerie/*`, `src/app/informatique/*`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/admin/hero-slides/page.tsx`, `src/components/admin/ContactForm.tsx` |
| 2026-09-19 | **Configurateur 3D (démo cachée)** : page `/horlogerie/configurateur` (three.js, vue éclatée au curseur, 7 pièces, nuancier, prix en direct, incompatibilités, lien partageable), catalogue d'exemple, envoi en devis avec prix recalculé côté serveur, bloc « Montre composée » + « Voir la montre en 3D » dans l'admin Devis, emojis du tableau des demandes → SVG | `src/app/horlogerie/configurateur/page.tsx`, `src/components/configurateur/*`, `src/lib/configurateur/*`, `src/app/api/quote-requests/route.ts`, `src/components/admin/QuoteRequestTable.tsx`, `src/components/admin/AdminIcon.tsx`, `public/configurateur/montre.glb`, `public/draco/*` |

| 2026-09-19 | **Montre à l'heure** : les aiguilles du configurateur donnent l'heure réelle, trotteuse à 8 battements/seconde, rendu suspendu onglet caché / montre hors écran | `src/components/configurateur/Visionneuse.tsx` |
| 2026-12-19 | **Retours de la boutique** (PDF de refonte en Ssaea Paris) analysés, sites de référence passés en revue, questionnaire d'arbitrage envoyé. Aucun code modifié. Captures de référence exclues du dépôt (`.gitignore`) | `CONTEXTE_PROJET.md`, `.gitignore` |
| 2026-12-19 | **Arbitrages tranchés + maquette** : 14 décisions enregistrées (base et admin gardés, Stripe, lien email, Colissimo, configurateur 3D…), logo vectorisé en SVG avec l'aiguille séparée, maquette de 8 écrans à valider (canevas claude.ai). Toujours aucun code du site modifié | `CONTEXTE_PROJET.md`, `public/brand/ssaea-logo.svg` |
| 2026-12-20 | **Admin allégé** : Coloris, Services, Blocs de contenu, Bannières retirés du menu et onglet Devis > Formulaires retiré (données gardées) ; tableau de bord recentré sur commandes, devis, messages et produits en vente | `src/app/admin/{layout.tsx,page.tsx,quotes/page.tsx}` |
| 2026-12-20 | **Refonte Ssaea, étape 5 (3/3)** : redirections des anciennes adresses (308, informatique en 307 vers l'accueil), sitemap du nouveau site, suppression des anciennes pages Horlogerie / Informatique et de leurs composants, styles et fichiers, README et `.env.example` réécrits, exemple de marque retiré du formulaire de devis | `next.config.ts`, `src/app/sitemap.ts`, `src/app/{horlogerie,informatique}/**` (supprimés), `src/components/common/*` (15 supprimés), `src/lib/{site,product-helpers,product-metadata,types/index}.ts`, `src/utils/constants.ts`, `src/app/globals.css`, `public/*.svg`, `README.md`, `.env.example` |
| 2026-12-20 | **Refonte Ssaea, étape 5 (2/3)** : pages Mentions légales, Conditions de vente (sommaire, rétractation, encadré officiel de garantie, formulaire type), Confidentialité (données, durées, prestataires, stockage navigateur, droits) et Livraison et retours ; informations manquantes centralisées et signalées « à compléter » ; lien vers la page depuis la fiche produit | `src/app/(site)/{mentions-legales,conditions-de-vente,confidentialite,livraison-et-retours}/page.tsx`, `src/components/site/Legal.tsx`, `src/lib/infos-legales.ts`, `src/app/(site)/produit/[id]/page.tsx` |
| 2026-12-20 | **Refonte Ssaea, étape 5 (1/3)** : colonne `products.caracteristiques` + saisie dans l'admin (ajout, ordre, lignes habituelles) + volet « Caractéristiques » de la fiche ; libellés de catégories et titres de l'admin au nom de Ssæa Paris ; demande de commande de test créée puis supprimée en production (avec accord) | `supabase/migrations/20261220120000_caracteristiques.sql`, `src/components/admin/{ProductForm,ProductTable,AdminIcon}.tsx`, `src/app/admin/{layout.tsx,login/page.tsx}`, `src/app/api/admin/products/route.ts`, `src/app/(site)/produit/[id]/page.tsx`, `src/lib/{boutique.ts,types/index.ts}`, `src/styles/admin.css` |
| 2026-12-19 | **Refonte Ssaea, étape 4** : page Création (vraies pièces en stock autour d'une montre, flottaison légère coupée si moins d'animations), configurateur 3D sur `/creation/configurateur` aux couleurs Ssæa, page Services (8 cartes reliées au formulaire de devis), nouvelle page Contact (contacts de l'admin, formulaire vers Messages), ancienne page contact supprimée, lien admin du configurateur mis à jour | `src/app/(site)/{creation,services,contact}/**`, `src/components/site/{DevisAtelier,FormulaireContact}.tsx`, `src/components/configurateur/Configurateur.tsx`, `src/lib/{catalogue,contacts}.ts`, `src/app/globals.css`, `src/components/admin/QuoteRequestTable.tsx`, `src/app/contact/*` (supprimé) |
| 2026-12-19 | **Refonte Ssaea, étape 3** : tables `orders` / `order_items` + fonction `valider_paiement_commande` (décompte du stock, idempotente), paiement Stripe Checkout + webhook, demande de commande sans Stripe, page de confirmation, espace client par lien email (codé, fermé jusqu'au lancement), page Commandes de l'admin + pastille, pied de page toujours en bas des pages courtes | `supabase/migrations/20261219120000_commandes.sql`, `src/lib/{stripe,commandes,boutique}.ts`, `src/lib/types/index.ts`, `src/app/api/{commandes,stripe/webhook,admin/orders,admin/notifications}/**`, `src/app/auth/confirm/route.ts`, `src/app/(site)/{layout.tsx,commande,compte,panier}/**`, `src/components/site/{Panier,ConnexionClient,ViderPanier}.tsx`, `src/app/admin/{commandes/page.tsx,layout.tsx}`, `src/styles/admin.css`, `src/proxy.ts` |
| 2026-12-19 | **Refonte Ssaea, étape 2** : pages Collection (3 catégories en onglets avec compteurs), fiche produit (grille photo / achat collant / volets, ordre photo → achat → volets sur mobile, barre « Ajouter au panier » fixe qui apparaît quand le bouton passe sous l'en-tête), page panier (route `GET /api/panier`), format de prix sans centimes nuls (`formatPrixCourt`), modes de livraison | `src/app/(site)/{collection,produit,panier}/**`, `src/app/api/panier/route.ts`, `src/components/site/{CarteProduit,AchatProduit,Panier,Pied}.tsx`, `src/lib/{boutique,catalogue,product-metadata}.ts`, `src/utils/constants.ts`, `src/app/globals.css` |
| 2026-12-19 | **Refonte Ssaea, étape 1 (branche `refonte-ssaea`)** : maquette validée ; polices Bodoni Moda + Inter, jetons de couleur, favicon SVG, déclinaisons du logo, groupe `(site)` avec intro du logo, en-tête, pied et fondu entre pages, nouvel accueil (bannière, pilule à 3 univers, réassurance), panier local, ancienne page d'accueil Pick Sell supprimée | `src/app/(site)/*`, `src/app/{layout.tsx,globals.css,icon.svg}`, `src/components/site/*`, `src/components/common/Icon.tsx`, `src/lib/{boutique,catalogue,panier,site}.ts`, `public/brand/*` |
| 2026-11-07 | **Audit + corrections** (voir « AUDIT DU 2026-11-07 ») : Next 16.4.5, vidéo de la montre phare sur Horlogerie, accueil aux chiffres réels sans l'informatique, fiches produit (mode sombre, mise en forme, SEO, fusion), sitemap / robots, pages admin Messages et Mon compte + pastilles, stats sans robots, emojis → SVG, nettoyage base | `src/app/**`, `src/components/**`, `src/lib/{site,texte,products,product-metadata,robots-ua,admin-notifications}.ts`, `public/videos/*`, `supabase/migrations/20261107120000_nettoyage_restes.sql` |

---

## ⚠️ ACTION REQUISE — À FAIRE MANUELLEMENT

**Exécuter `SUPABASE_MIGRATION_V2.sql` dans Supabase > SQL Editor**
- Ajoute les colonnes `bg_image_url`, `bg_video_url`, `bg_overlay_opacity` à `content_blocks`
- Crée la table `contact_messages`
- Seed les blocs de contenu par défaut

**Exécuter `SUPABASE_MIGRATION_V3.sql` dans Supabase > SQL Editor** (tracking & ventes)
- Crée la table `product_events` + index + policies RLS (insert public, select admin)
- Ajoute `sold_at`, `sold_price`, `sold_channel` à `products`
- Sans cette migration, `/admin/stats` et le bouton "Marquer comme vendu" échoueront silencieusement

---

## 🚀 PROCHAINES ACTIONS RECOMMANDÉES (par ordre de priorité)

1. **[ ]** ⚠️ Exécuter `SUPABASE_MIGRATION_V2.sql` dans Supabase
2. **[ ]** Protéger `/admin` avec authentification (Supabase Auth + middleware)
3. **[ ]** Ajouter metadata SEO sur les pages principales (horlogerie, informatique, produits)
4. **[ ]** Afficher les coloris sur les fiches produit
5. **[ ]** Ajouter page admin pour voir les messages de contact
6. **[ ]** Créer pages Mentions légales + CGV
7. **[ ]** Ajouter sitemap.xml + robots.txt
