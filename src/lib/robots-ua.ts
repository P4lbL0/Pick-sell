/**
 * Reconnaît les robots (moteurs de recherche, aperçus de liens, outils d'audit)
 * à leur user-agent, pour ne pas les compter comme des visites.
 */
const ROBOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|quora link|whatsapp\/|lighthouse|pagespeed|headless|phantom|puppeteer|playwright|python-requests|curl|wget|axios|node-fetch|go-http|java\/|vercel-(screenshot|favicon)/i

export function estUnRobot(userAgent: string | null | undefined): boolean {
  if (!userAgent) return true
  return ROBOT.test(userAgent)
}
