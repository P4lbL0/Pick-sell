import { createAdminCrud } from '@/lib/admin-crud'

// Commandes de la boutique : l'admin les lit (avec leurs articles), change leur statut, les marque vues.
// Pas de POST ni de DELETE : les commandes arrivent par /api/commandes et restent en historique.
const { GET, PUT } = createAdminCrud('orders', {
  columns: ['statut', 'note_admin', 'vu_admin'],
  filters: ['statut'],
  select: '*, order_items(*)',
})

export { GET, PUT }
