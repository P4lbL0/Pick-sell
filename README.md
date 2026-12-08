# Pick Sell

Site vitrine et catalogue d'une boutique de montres (Seiko Mod, montres reconditionnées) et de
matériel informatique reconditionné, avec son espace d'administration.

En ligne : **[pick-sell.vercel.app](https://pick-sell.vercel.app)**

![Page Horlogerie](docs/screens/horlogerie-video-desktop.jpeg)

## Le projet

Le site est divisé en deux univers :

- **Horlogerie (Ssæa Montres)** : montres Seiko Mod, montres reconditionnées, accessoires,
  réparation et création sur mesure.
- **Informatique** : ordinateurs reconditionnés, accessoires, réparation et reprise. L'univers
  est actuellement masqué (pages en ligne mais plus liées), réglable avec
  `INFORMATIQUE_VISIBLE` dans `src/lib/site.ts`.

Il n'y a **pas de panier ni de paiement en ligne** : l'achat se conclut sur Vinted, WhatsApp
ou par email. Le site sert à présenter le stock, recevoir des demandes de devis et des
messages.

## Fonctionnalités

- Catalogue par univers, fiches produit avec prix, stock et données structurées (SEO).
- Demandes de devis (réparation, sur-mesure, reprise) et formulaire de contact.
- Page Horlogerie avec une vidéo de la montre phare en fond (rendue sous Blender).
- **Configurateur 3D** en démo (three.js) : l'acheteur compose sa montre (cadran, lunette,
  bracelet, aiguilles…), la fait tourner, l'éclate pièce par pièce et voit le prix évoluer.
  Le prix est recalculé côté serveur à la demande de devis.
- **Espace d'administration** : produits, bannières, contenus, couleurs, services, devis,
  messages, contacts et statistiques de visite (robots exclus).
- `sitemap.xml`, `robots.txt` et image de partage par fiche produit.

![Configurateur 3D](docs/screens/configurateur-desktop.jpeg)

## Stack technique

- **Next.js 16** (App Router), **React 19** avec le React Compiler, **TypeScript**
- **Tailwind CSS 4**
- **Supabase** : base PostgreSQL avec règles RLS, authentification de l'admin, stockage des
  photos
- **three.js** pour le configurateur (modèle glTF compressé Draco)
- Hébergement sur **Vercel**

## Pages

| Univers | Pages |
|---|---|
| Accueil | `/` (choix entre les deux univers), `/contact` |
| Horlogerie | `/horlogerie`, `/horlogerie/products/[id]`, `/horlogerie/services`, `/horlogerie/services/repair`, `/horlogerie/services/custom` |
| Informatique | `/informatique`, `/informatique/products/[id]`, `/informatique/services`, `/informatique/services/repair`, `/informatique/services/buyback` |
| Admin | `/admin` et ses sections (produits, devis, messages, statistiques…) |

## Lancer en local

```bash
npm install
cp .env.example .env.local   # puis renseigner l'URL et la clé publique Supabase
npm run dev                  # http://localhost:3000
```

Les migrations de la base sont dans `supabase/migrations/`.

MIT - © 2024-2026 Pick Sell
