# Ssæa Paris

Site d'une boutique d'horlogerie indépendante : ses propres créations, des montres choisies une
à une, des pièces détachées et un atelier de réparation. Avec panier, commande et espace
d'administration.

![Accueil](docs/screens/refonte-accueil-ordinateur.jpeg)

## Le projet

Le site est organisé autour de trois univers, accessibles depuis l'accueil :

- **Collection** : la collection maison, des montres diverses (vintage et occasion) et des
  pièces et accessoires, chacune avec sa fiche.
- **Création** : composer sa montre, pièce par pièce, dans un configurateur 3D, ou décrire son
  projet à l'atelier.
- **Services** : réparation et entretien (pile, révision, verre, étanchéité, bracelet…), sur
  devis.

L'ancienne version du site (« Pick Sell », avec un univers informatique) reste dans
l'historique Git ; ses adresses redirigent vers les nouvelles pages.

## Fonctionnalités

- Catalogue par catégorie, fiches produit (photos, volets Description, Caractéristiques,
  Livraison et retours, barre « Ajouter au panier » fixe) et données structurées pour Google.
- **Panier et commande** : prix et stock relus en base, Colissimo ou remise en main propre.
  Paiement par carte avec **Stripe Checkout** (webhook qui valide le paiement et décompte le
  stock) ; sans clé Stripe, la commande part en « demande » et la boutique recontacte le
  client.
- **Espace client** facultatif, sans mot de passe (lien de connexion par email).
- **Configurateur 3D** (three.js) : l'acheteur compose sa montre (cadran, lunette, bracelet,
  aiguilles…), la fait tourner, l'éclate pièce par pièce et voit le prix évoluer. Le prix est
  recalculé côté serveur à la demande de devis.
- Demandes de devis de l'atelier et formulaire de contact.
- Pages légales (mentions, conditions de vente, confidentialité, livraison et retours), dont
  les informations de la boutique se remplissent dans un seul fichier.
- **Espace d'administration** : produits et caractéristiques, commandes, devis, messages,
  contacts et statistiques de visite (robots exclus).
- `sitemap.xml`, `robots.txt`, redirections permanentes depuis les anciennes adresses.

![Configurateur 3D](docs/screens/refonte-configurateur-ordinateur.jpeg)

## Stack technique

- **Next.js 16** (App Router), **React 19** avec le React Compiler, **TypeScript**
- **Tailwind CSS 4**
- **Supabase** : base PostgreSQL avec règles RLS, authentification (admin et clients),
  stockage des photos
- **Stripe** (Checkout + webhook) pour le paiement
- **three.js** pour le configurateur (modèle glTF compressé Draco)
- Hébergement sur **Vercel**

## Pages

| Partie | Pages |
|---|---|
| Accueil | `/` |
| Collection | `/collection/[categorie]` (`ssaea`, `montres-diverses`, `pieces-et-accessoires`), `/produit/[id]` |
| Création | `/creation`, `/creation/configurateur` |
| Atelier | `/services`, `/contact` |
| Achat | `/panier`, `/commande/merci`, `/compte` |
| Informations | `/livraison-et-retours`, `/conditions-de-vente`, `/mentions-legales`, `/confidentialite` |
| Admin | `/admin` et ses sections (produits, commandes, devis, messages, statistiques…) |

## Lancer en local

```bash
npm install
cp .env.example .env.local   # puis renseigner l'URL et les clés Supabase
npm run dev                  # http://localhost:3000
```

Les migrations de la base sont dans `supabase/migrations/`.

MIT - © 2024-2026
