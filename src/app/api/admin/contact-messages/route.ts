import { createAdminCrud } from '@/lib/admin-crud'

// Messages du formulaire Contact : l'admin les lit, les marque lus (status 'new' → 'read') et les supprime.
// Pas de POST ici : les messages arrivent par /api/contact.
export const { GET, PUT, DELETE } = createAdminCrud('contact_messages', {
  columns: ['status'],
  filters: ['status'],
})
