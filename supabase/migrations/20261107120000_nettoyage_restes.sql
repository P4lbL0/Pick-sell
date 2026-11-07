-- Nettoyage validé le 2026-11-07 (audit) : restes inutilisés, aucun effet sur le site.

-- Blocs de contenu en double : seules les clés avec tiret (concept-horlogerie,
-- concept-informatique) sont lues par les pages.
delete from public.content_blocks
where key in ('concept_horlogerie', 'concept_informatique');

-- Lien Vinted : c'est vinted_url qui sert, vinted_link est vide sur tous les produits.
alter table public.products drop column if exists vinted_link;
