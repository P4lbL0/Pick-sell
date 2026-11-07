/**
 * Pastilles de l'admin (nouveaux devis / messages).
 * Une page qui change un statut appelle rafraichirPastilles() pour que la barre latérale se mette à jour.
 */
export const EVENEMENT_PASTILLES = 'admin:pastilles'

export function rafraichirPastilles() {
  window.dispatchEvent(new Event(EVENEMENT_PASTILLES))
}
