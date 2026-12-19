-- Volet « Caractéristiques » de la fiche produit (refonte Ssaea, décision du 2026-12-19).
-- Liste ordonnée de paires libellé / valeur saisie dans l'admin, par exemple :
--   [{"libelle": "Diamètre", "valeur": "40 mm"}, {"libelle": "Verre", "valeur": "Saphir"}]
-- Vide par défaut : la fiche n'affiche le volet que s'il y a au moins une ligne.
-- Non destructif : ajout d'une colonne, aucune donnée existante modifiée.

ALTER TABLE products
  ADD COLUMN IF NOT EXISTS caracteristiques jsonb NOT NULL DEFAULT '[]'::jsonb;

ALTER TABLE products
  ADD CONSTRAINT products_caracteristiques_liste CHECK (jsonb_typeof(caracteristiques) = 'array');
