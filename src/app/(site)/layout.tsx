import { Entete } from '@/components/site/Entete'
import { Pied } from '@/components/site/Pied'
import { IntroLogo } from '@/components/site/IntroLogo'
import { CLE_INTRO } from '@/lib/site'

// Lu avant le premier affichage : si l'animation d'arrivée a déjà été vue dans
// cette session, le voile est masqué tout de suite (pas de flash au rechargement).
const SCRIPT_INTRO = `try{if(sessionStorage.getItem('${CLE_INTRO}'))document.documentElement.dataset.intro='vue'}catch(e){}`

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT_INTRO }} />
      <IntroLogo />
      {/* Pleine hauteur : sur une page courte, le pied reste en bas sans bande blanche dessous */}
      <div className="flex min-h-dvh flex-col bg-ivoire">
        <Entete />
        <div className="flex-1">{children}</div>
        <Pied />
      </div>
    </>
  )
}
