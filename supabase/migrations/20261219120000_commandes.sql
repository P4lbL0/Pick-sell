-- Commandes de la boutique Ssæa Paris (refonte 2026-12).
-- Ajout pur : deux tables, une séquence, une fonction. Aucune table existante modifiée.
--
-- Cycle d'une commande :
--   paiement Stripe actif   : attente_paiement → payee (webhook) → expediee / remise
--   sans clés Stripe        : demande (la boutique recontacte le client) → payee → …
--   payee mais stock manquant au moment du paiement : a_verifier (remboursement à décider)
--   session Stripe expirée ou annulation par l'admin : annulee

CREATE SEQUENCE public.orders_numero_seq START 1001;

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  numero text NOT NULL UNIQUE DEFAULT ('SS-' || nextval('public.orders_numero_seq')),
  created_at timestamptz NOT NULL DEFAULT now(),
  statut text NOT NULL DEFAULT 'demande'
    CHECK (statut IN ('demande', 'attente_paiement', 'payee', 'a_verifier', 'expediee', 'remise', 'annulee')),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
  nom text CHECK (char_length(nom) <= 120),
  telephone text CHECK (char_length(telephone) <= 40),
  livraison text NOT NULL CHECK (livraison IN ('colissimo', 'main-propre')),
  frais_livraison numeric(10,2) NOT NULL DEFAULT 0 CHECK (frais_livraison >= 0),
  sous_total numeric(10,2) NOT NULL CHECK (sous_total >= 0),
  total numeric(10,2) NOT NULL CHECK (total >= 0),
  -- Adresse de livraison saisie sur la page de paiement Stripe
  adresse jsonb,
  stripe_session_id text UNIQUE,
  paye_le timestamptz,
  note_admin text,
  -- Pastille « nouvelle commande » de l'admin
  vu_admin boolean NOT NULL DEFAULT false
);

ALTER SEQUENCE public.orders_numero_seq OWNED BY public.orders.numero;

CREATE TABLE public.order_items (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id bigint REFERENCES public.products(id) ON DELETE SET NULL,
  -- Titre et prix figés au moment de la commande
  titre text NOT NULL,
  prix_unitaire numeric(10,2) NOT NULL CHECK (prix_unitaire >= 0),
  quantite integer NOT NULL CHECK (quantite BETWEEN 1 AND 20)
);

CREATE INDEX orders_created_at_idx ON public.orders (created_at DESC);
CREATE INDEX orders_email_idx ON public.orders (lower(email));
CREATE INDEX order_items_order_id_idx ON public.order_items (order_id);

-- RLS : aucune écriture publique (tout passe par le serveur avec la clé service).
-- Un client connecté (lien reçu par email) lit les commandes passées avec son adresse.
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY lecture_ses_commandes ON public.orders
  FOR SELECT TO authenticated
  USING (lower(email) = lower(auth.jwt() ->> 'email'));

CREATE POLICY lecture_ses_articles ON public.order_items
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.orders o
    WHERE o.id = order_id AND lower(o.email) = lower(auth.jwt() ->> 'email')
  ));

-- Paiement confirmé par le webhook Stripe : décompte du stock et passage en « payée », d'un bloc.
-- Rejouable sans effet (Stripe peut envoyer deux fois le même événement).
CREATE FUNCTION public.valider_paiement_commande(
  p_commande uuid,
  p_session text,
  p_adresse jsonb,
  p_nom text,
  p_telephone text
) RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_statut text;
  v_manque boolean := false;
  r record;
BEGIN
  SELECT statut INTO v_statut FROM orders WHERE id = p_commande FOR UPDATE;
  IF v_statut IS NULL THEN
    RETURN 'introuvable';
  END IF;
  IF v_statut IN ('payee', 'a_verifier', 'expediee', 'remise') THEN
    RETURN 'deja_traitee';
  END IF;

  FOR r IN SELECT product_id, quantite FROM order_items WHERE order_id = p_commande AND product_id IS NOT NULL LOOP
    UPDATE products SET stock = stock - r.quantite WHERE id = r.product_id AND stock >= r.quantite;
    IF NOT FOUND THEN
      v_manque := true;
    END IF;
  END LOOP;

  UPDATE orders SET
    statut = CASE WHEN v_manque THEN 'a_verifier' ELSE 'payee' END,
    paye_le = now(),
    stripe_session_id = coalesce(p_session, stripe_session_id),
    adresse = coalesce(p_adresse, adresse),
    nom = coalesce(nullif(p_nom, ''), nom),
    telephone = coalesce(nullif(p_telephone, ''), telephone),
    vu_admin = false
  WHERE id = p_commande;

  RETURN CASE WHEN v_manque THEN 'a_verifier' ELSE 'payee' END;
END;
$$;

REVOKE ALL ON FUNCTION public.valider_paiement_commande(uuid, text, jsonb, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.valider_paiement_commande(uuid, text, jsonb, text, text) TO service_role;
