import type { Metadata } from 'next'
import Configurateur from '@/components/configurateur/Configurateur'
import { CATALOGUE_DEMO } from '@/lib/configurateur/catalogue'
import { decoder } from '@/lib/configurateur/regles'

// Tant que le catalogue réel de la boutique n'est pas branché (pièces et prix d'exemple),
// la page reste hors des moteurs de recherche.
export const metadata: Metadata = {
  title: 'Configurateur 3D — Créez votre montre — Ssæa Paris',
  description: 'Composez votre montre en 3D : cadran, lunette, bracelet, aiguilles, chiffres, date et fond, avec le prix à chaque choix.',
  alternates: { canonical: '/creation/configurateur' },
  ...(CATALOGUE_DEMO ? { robots: { index: false, follow: true } } : {}),
}

export default async function PageConfigurateur({
  searchParams,
}: {
  searchParams: Promise<{ [cle: string]: string | string[] | undefined }>
}) {
  const { c } = await searchParams
  return (
    <main>
      <Configurateur initiale={decoder(typeof c === 'string' ? c : null)} />
    </main>
  )
}
