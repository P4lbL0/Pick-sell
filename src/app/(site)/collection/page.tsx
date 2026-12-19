import { redirect } from 'next/navigation'
import { CATEGORIES_BOUTIQUE } from '@/lib/boutique'

/** « Collection » dans le menu : ouvre la première catégorie. */
export default function Collection() {
  redirect(`/collection/${CATEGORIES_BOUTIQUE[0].slug}`)
}
