import { contientHtml, sansHashtags } from '@/lib/texte'

interface TexteRicheProps {
  texte: string | null | undefined
  className?: string
}

/**
 * Affiche une description saisie dans l'admin : HTML si elle en contient,
 * sinon texte brut avec ses retours à la ligne. Les hashtags ne sont pas affichés.
 */
export function TexteRiche({ texte, className = '' }: TexteRicheProps) {
  const propre = sansHashtags(texte)
  if (!propre) return null

  if (contientHtml(propre)) {
    return <div className={`texte-riche ${className}`} dangerouslySetInnerHTML={{ __html: propre }} />
  }
  return <div className={`texte-riche texte-brut ${className}`}>{propre}</div>
}
