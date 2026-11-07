/**
 * Mise en forme des textes saisis dans l'admin (souvent copiés depuis Vinted).
 */

const BALISE_HTML = /<[a-z][^>]*>/i
// Un hashtag : # collé à des lettres/chiffres, en début de texte ou après un espace / une parenthèse
const HASHTAG = /(^|[\s(])#[\p{L}\p{N}_-]+/gu

export function contientHtml(texte: string): boolean {
  return BALISE_HTML.test(texte)
}

// Emojis (pas d'emoji dans l'interface du site) ; les glyphes ★ ✦ ✓ ne sont pas concernés
const EMOJI = /\p{Extended_Pictographic}️?/gu

function nettoyerSegment(texte: string): string {
  return texte.replace(HASHTAG, '$1').replace(EMOJI, '')
}

function nettoyerTexteBrut(texte: string): string {
  return nettoyerSegment(texte)
    .replace(/^[ \t]+|[ \t]+$/gm, '') // espaces laissés en début / fin de ligne
    .replace(/\n{3,}/g, '\n\n')       // lignes vides en trop
    .trim()
}

/**
 * Retire à l'affichage les hashtags (#seiko #nh35…) et les emojis copiés depuis Vinted,
 * sans toucher à la base. En HTML, seuls les textes entre les balises sont modifiés.
 */
export function sansHashtags(texte: string | null | undefined): string {
  if (!texte) return ''
  if (!contientHtml(texte)) return nettoyerTexteBrut(texte)
  return texte
    .split(/(<[^>]+>)/)
    .map(part => (part.startsWith('<') ? part : nettoyerSegment(part)))
    .join('')
    .trim()
}

/** Texte court pour une balise meta (une ligne, sans hashtags). */
export function resume(texte: string | null | undefined, max = 160): string {
  const brut = sansHashtags(texte).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  return brut.length > max ? brut.slice(0, max - 1).trimEnd() + '…' : brut
}
