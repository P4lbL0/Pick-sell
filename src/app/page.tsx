import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { TrackPageView } from '@/components/common/TrackPageView'
import { Icon, type IconName } from '@/components/common/Icon'
import { supabase } from '@/lib/supabase'
import { INFORMATIQUE_VISIBLE } from '@/lib/site'
import { formatPrice } from '@/utils/constants'

// Les chiffres de l'accueil viennent de la base : recalculés toutes les heures
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Pick Sell — Montres Seiko MOD, vintage et sur-mesure',
  description: 'Montres Seiko MOD exclusives, pièces vintage restaurées, réparation et création sur-mesure. Devis en ligne, achat sécurisé via Vinted.',
  alternates: { canonical: '/' },
}

const MARQUEE_ITEMS = [
  'Seiko MOD', 'Horlogerie', 'Sur-mesure', 'Réparation', 'Vintage', 'Mouvements automatiques', 'Qualité', 'Transparence',
  ...(INFORMATIQUE_VISIBLE ? ['Ordinateurs reconditionnés'] : []),
]

const TOUS_LES_SERVICES: { icon: IconName; title: string; sub: string; href: string; tag: string; horlogerie: boolean }[] = [
  { icon: 'wrench', title: 'Réparation Montre', sub: 'Révision complète, remplacement de pièces, restauration cosmétique.', href: '/horlogerie/services/repair', tag: 'Horlogerie', horlogerie: true },
  { icon: 'palette', title: 'Montre Sur-mesure', sub: 'Créez votre Seiko MOD : cadran, aiguilles, lunette, crystal saphir.', href: '/horlogerie/services/custom', tag: 'Horlogerie', horlogerie: true },
  { icon: 'monitor', title: 'Réparation PC', sub: 'Diagnostic, écran, batterie, OS, virus, récupération de données.', href: '/informatique/services/repair', tag: 'Informatique', horlogerie: false },
  { icon: 'recycle', title: 'Reprise Ordinateur', sub: 'Évaluation gratuite de votre matériel et rachat rapide.', href: '/informatique/services/buyback', tag: 'Informatique', horlogerie: false },
]
const SERVICES = TOUS_LES_SERVICES.filter(s => s.horlogerie || INFORMATIQUE_VISIBLE)

const VALUES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'award', title: 'Qualité', text: 'Chaque produit est sélectionné et testé avec rigueur. Nous ne vendons que ce que nous accepterions pour nous-mêmes.' },
  { icon: 'eye', title: 'Transparence', text: 'Descriptions honnêtes, prix justes, service attentionné. Vous savez exactement ce que vous achetez avant de payer.' },
  { icon: 'leaf', title: 'Durabilité', text: "Réparer plutôt que jeter, restaurer plutôt qu'acheter neuf. Une démarche responsable, sans compromis." },
]

interface Chiffre { num: string; label: string; sub: string }

/** Chiffres réels de la boutique (aucun chiffre écrit en dur). */
async function getChiffres(): Promise<Chiffre[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('category, stock, price, sold_at')
      .eq('universe', 'horlogerie')
    if (error) throw error
    const montres = (data ?? []).filter(p => p.category !== 'accessories')
    const enVitrine = montres.filter(p => p.stock > 0)
    const seiko = enVitrine.filter(p => p.category === 'seiko-mod')
    const vendues = montres.filter(p => p.sold_at).length

    const chiffres: Chiffre[] = []
    if (enVitrine.length) chiffres.push({ num: String(enVitrine.length), label: 'Montres en vitrine', sub: 'Disponibles maintenant' })
    if (seiko.length) chiffres.push({ num: String(seiko.length), label: 'Seiko MOD en stock', sub: 'Pièces uniques' })
    if (vendues) chiffres.push({ num: String(vendues), label: 'Montres vendues', sub: 'Sur Vinted et en direct' })
    if (seiko.length) {
      const prixMin = Math.min(...seiko.map(p => Number(p.price)))
      chiffres.push({ num: formatPrice(prixMin).replace(/[,.]00(?=\s*€)/, ''), label: 'Prix d’entrée Seiko MOD', sub: 'En vitrine aujourd’hui' })
    }
    return chiffres
  } catch {
    return []
  }
}

export default async function Home() {
  const chiffres = await getChiffres()

  return (
    <main className="min-h-screen bg-[#030712] overflow-x-hidden">
      <TrackPageView universe="global" />

      {/* ─── NAV ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#030712]/80 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition">
            <Image src="/logo.jpg" alt="Pick Sell" width={32} height={32} className="rounded-lg object-cover ring-1 ring-white/10" />
            <span className="text-xl font-black text-white tracking-tight hidden sm:inline">
              <span className="text-amber-400">Pick</span> Sell
            </span>
          </Link>
          <div className="flex items-center gap-1 text-sm">
            <Link href="/horlogerie" className="px-3 py-1.5 text-gray-300 hover:text-white hover:bg-white/8 rounded-lg transition inline-flex items-center gap-1.5">
              <Icon name="watch" className="w-4 h-4 text-amber-400" /> Horlogerie
            </Link>
            {INFORMATIQUE_VISIBLE && (
              <Link href="/informatique" className="px-3 py-1.5 text-gray-300 hover:text-white hover:bg-white/8 rounded-lg transition hidden sm:inline-flex items-center gap-1.5">
                <Icon name="laptop" className="w-4 h-4 text-blue-400" /> Informatique
              </Link>
            )}
            <Link href="/contact" className="ml-1 px-4 py-1.5 bg-white/8 border border-white/10 text-gray-200 hover:text-white hover:border-white/20 rounded-lg transition text-sm">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 pb-16 overflow-hidden">

        {/* Grille de fond */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Halos */}
        <div className="absolute top-1/4 -left-32 w-[700px] h-[700px] bg-amber-500/[0.07] rounded-full blur-[120px] anim-float pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-[700px] h-[700px] bg-amber-700/[0.06] rounded-full blur-[120px] anim-float pointer-events-none" style={{ animationDelay: '2.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-white/[0.02] rounded-full blur-[80px] pointer-events-none" />

        {/* Montre décorative — ordinateur uniquement */}
        <div className="absolute right-[8%] top-1/2 -translate-y-[60%] text-amber-200 opacity-[0.05] select-none pointer-events-none hidden lg:block anim-float">
          <Icon name="watch" className="w-40 h-40" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto w-full">

          <div className="anim-fade-up inline-flex items-center gap-2 px-4 py-1.5 bg-white/[0.05] rounded-full text-gray-300 text-xs sm:text-sm mb-8 border border-white/[0.08] backdrop-blur-sm" style={{ animationDelay: '0.1s' }}>
            <Icon name="watch" className="w-4 h-4 text-amber-400" />
            Ssæa Paris · Montres Seiko MOD
          </div>

          <h1
            className="anim-fade-up font-black text-white leading-[0.9] tracking-tight mb-6"
            style={{ fontSize: 'clamp(72px, 14vw, 148px)', animationDelay: '0.2s' }}
          >
            <span className="anim-shimmer-text">Pick</span>
            <span className="text-white"> Sell</span>
          </h1>

          <div className="anim-fade-in mx-auto mb-6 h-px w-24 bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" style={{ animationDelay: '0.35s' }} />

          <p className="anim-fade-up text-gray-300 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed mb-12" style={{ animationDelay: '0.4s' }}>
            <span className="text-white">Montres Seiko MOD uniques</span>, pièces vintage restaurées,{' '}
            réparation et <span className="text-white">création sur-mesure</span>.
          </p>

          <div className="anim-fade-up flex flex-col sm:flex-row gap-3 justify-center" style={{ animationDelay: '0.55s' }}>
            <Link
              href="/horlogerie"
              className="group px-7 py-3.5 bg-gradient-to-r from-amber-600 to-amber-500 rounded-xl font-bold text-white text-base sm:text-lg hover:from-amber-500 hover:to-amber-400 transition-all duration-300 shadow-lg shadow-amber-900/30 hover:shadow-amber-500/25 hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2.5 justify-center"
            >
              <Icon name="watch" />
              Découvrir les montres
              <span className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-sm" aria-hidden="true">→</span>
            </Link>
            {INFORMATIQUE_VISIBLE ? (
              <Link
                href="/informatique"
                className="group px-7 py-3.5 glass-dark rounded-xl font-bold text-gray-200 text-base sm:text-lg hover:bg-white/[0.07] hover:text-white transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2.5 justify-center"
              >
                <Icon name="laptop" />
                Univers Informatique
                <span className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-sm" aria-hidden="true">→</span>
              </Link>
            ) : (
              <Link
                href="/horlogerie/services"
                className="group px-7 py-3.5 glass-dark rounded-xl font-bold text-gray-200 text-base sm:text-lg hover:bg-white/[0.07] hover:text-white transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2.5 justify-center"
              >
                <Icon name="wrench" />
                Réparation & sur-mesure
                <span className="opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-sm" aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 text-xs anim-fade-in" style={{ animationDelay: '1.2s' }}>
          <span className="uppercase tracking-widest">Découvrir</span>
          <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ─── BANDEAU DÉFILANT ─── */}
      <div className="overflow-hidden bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 py-3 border-y border-amber-400/20" aria-hidden="true">
        <div className="flex anim-marquee gap-0 select-none">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-4 px-4 text-amber-950 font-bold text-xs uppercase tracking-[0.15em] whitespace-nowrap">
              {item}
              <span className="text-amber-800/70 text-lg font-thin">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ─── CHIFFRES (réels, depuis la base) ─── */}
      {chiffres.length > 0 && (
        <section className="py-20 md:py-28 bg-[#030712]">
          <div className="max-w-5xl mx-auto px-4">
            <div className={`grid grid-cols-2 gap-4 md:gap-6 ${chiffres.length >= 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
              {chiffres.map((s, i) => (
                <ScrollReveal key={s.label} delay={i * 80}>
                  <div className="glass-dark rounded-2xl p-6 text-center h-full">
                    <p className="text-4xl md:text-5xl font-black text-white mb-1 anim-shimmer-text tabular-nums">{s.num}</p>
                    <p className="text-white font-semibold text-sm mb-1">{s.label}</p>
                    <p className="text-gray-400 text-xs">{s.sub}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── UNIVERS ─── */}
      <section className="py-20 md:py-32 px-4 bg-[#030712]">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <p className="text-gray-400 text-xs uppercase tracking-[0.2em] mb-3">Explorez</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{INFORMATIQUE_VISIBLE ? 'Nos Univers' : 'La Boutique'}</h2>
            <p className="text-gray-400 text-lg max-w-lg mx-auto">
              {INFORMATIQUE_VISIBLE
                ? 'Chaque univers a son identité, ses produits, ses services.'
                : 'Seiko MOD, montres vintage et accessoires horlogers, sélectionnés un par un.'}
            </p>
          </ScrollReveal>

          <div className={INFORMATIQUE_VISIBLE ? 'grid grid-cols-1 md:grid-cols-2 gap-5' : 'max-w-3xl mx-auto'}>

            {/* Horlogerie */}
            <ScrollReveal delay={100} direction="left">
              <Link href="/horlogerie" className="block group">
                <div className="relative overflow-hidden rounded-3xl min-h-[420px] flex flex-col justify-between p-10 transition-all duration-500 cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-900/30" style={{ background: 'linear-gradient(135deg, #1c0a00 0%, #3d1a00 50%, #2d1200 100%)' }}>
                  <div className="absolute inset-0 rounded-3xl ring-1 ring-amber-500/20 group-hover:ring-amber-400/40 transition-all duration-500" />
                  <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full -translate-y-1/3 translate-x-1/3 group-hover:bg-amber-500/18 group-hover:scale-110 transition-all duration-700 blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-600/8 rounded-full translate-y-1/3 -translate-x-1/3 blur-3xl" />
                  <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(251 191 36) 1px, transparent 0)', backgroundSize: '24px 24px' }} />

                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/15 flex items-center justify-center text-amber-300 mb-8 ring-1 ring-amber-400/20 group-hover:bg-amber-500/25 transition-all duration-300">
                      <Icon name="watch" className="w-7 h-7" />
                    </div>
                    <p className="text-amber-300 text-xs uppercase tracking-[0.2em] font-semibold mb-2">Ssæa Montres</p>
                    <h3 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">L&apos;Art de<br />l&apos;Horlogerie</h3>
                    <p className="text-amber-100/75 text-sm leading-relaxed mb-6 max-w-xs">
                      Montres Seiko MOD exclusives, pièces vintage restaurées, accessoires horlogers. Réparations & créations sur-mesure.
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      {['Seiko MOD', 'Vintage', 'Sur-mesure', 'Réparation'].map(tag => (
                        <span key={tag} className="px-2.5 py-1 bg-amber-500/10 text-amber-200/85 text-xs rounded-full border border-amber-500/15">{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 mt-10">
                    <span className="inline-flex items-center gap-2 bg-amber-500 text-amber-950 px-6 py-3 rounded-xl font-bold text-sm group-hover:bg-amber-400 transition-all duration-300 shadow-lg shadow-amber-900/40">
                      Découvrir la boutique
                      <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>

            {/* Informatique (masqué tant que INFORMATIQUE_VISIBLE = false) */}
            {INFORMATIQUE_VISIBLE && (
              <ScrollReveal delay={200} direction="right">
                <Link href="/informatique" className="block group">
                  <div className="relative overflow-hidden rounded-3xl min-h-[420px] flex flex-col justify-between p-10 transition-all duration-500 cursor-pointer hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/20" style={{ background: 'linear-gradient(135deg, #020b18 0%, #071a30 50%, #040e20 100%)' }}>
                    <div className="absolute inset-0 rounded-3xl ring-1 ring-blue-500/20 group-hover:ring-blue-400/40 transition-all duration-500" />
                    <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/8 rounded-full -translate-y-1/3 translate-x-1/3 group-hover:bg-blue-500/15 group-hover:scale-110 transition-all duration-700 blur-2xl" />
                    <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(rgba(96,165,250,1) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,1) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

                    <div className="relative z-10">
                      <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-300 mb-8 ring-1 ring-blue-400/20 group-hover:bg-blue-500/20 transition-all duration-300">
                        <Icon name="laptop" className="w-7 h-7" />
                      </div>
                      <p className="text-blue-300 text-xs uppercase tracking-[0.2em] font-semibold mb-2">Informatique</p>
                      <h3 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">Performance<br />Durable</h3>
                      <p className="text-blue-100/75 text-sm leading-relaxed mb-6 max-w-xs">
                        Ordinateurs et accessoires testés, garantis. Une alternative écologique et économique sans compromis.
                      </p>
                    </div>

                    <div className="relative z-10 mt-10">
                      <span className="inline-flex items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-xl font-bold text-sm group-hover:bg-blue-400 transition-all duration-300 shadow-lg shadow-blue-900/40">
                        Découvrir la boutique
                        <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section className="py-20 md:py-28 px-4" style={{ background: '#050d1a' }}>
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <p className="text-gray-400 text-xs uppercase tracking-[0.2em] mb-3">Expertise</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Nos Services</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Au-delà des produits, nous offrons notre savoir-faire</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((s, i) => (
              <ScrollReveal key={s.href} delay={i * 80}>
                <Link href={s.href} className="block group h-full">
                  <div className={`relative overflow-hidden rounded-2xl p-7 h-full flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br border glass-dark ${s.horlogerie ? 'from-amber-500/20 to-amber-600/5 border-amber-500/20 hover:border-amber-400/50' : 'from-blue-500/20 to-blue-600/5 border-blue-500/20 hover:border-blue-400/50'}`}>
                    <div className="flex items-start justify-between">
                      <span className={s.horlogerie ? 'text-amber-300' : 'text-blue-300'}><Icon name={s.icon} className="w-8 h-8" /></span>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${s.horlogerie ? 'bg-amber-500/10 text-amber-300' : 'bg-blue-500/10 text-blue-300'}`}>{s.tag}</span>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                      <p className="text-gray-300 text-sm leading-relaxed">{s.sub}</p>
                    </div>
                    <div className="mt-auto pt-2">
                      <span className="text-gray-400 text-sm group-hover:text-gray-200 transition-colors inline-flex items-center gap-1.5">
                        Demander un devis
                        <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NOTRE APPROCHE ─── */}
      <section className="py-20 md:py-28 px-4 bg-[#030712]">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <p className="text-gray-400 text-xs uppercase tracking-[0.2em] mb-3">Valeurs</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Notre Approche</h2>
            <p className="text-gray-400 text-lg">Ce qui nous distingue</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 100}>
                <div className="group text-center px-6 py-8 rounded-2xl glass-dark hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="mb-5 inline-flex text-amber-300 group-hover:scale-110 transition-transform"><Icon name={v.icon} className="w-11 h-11" /></div>
                  <h3 className="text-xl font-bold text-white mb-3">{v.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{v.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section className="relative py-24 md:py-32 overflow-hidden px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950 via-[#0f0a02] to-slate-900" />
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-500/10 rounded-full blur-[80px] pointer-events-none" />

        <ScrollReveal className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="text-amber-300 text-xs uppercase tracking-[0.2em] mb-4">Contact</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            Une question ?<br />
            <span className="text-amber-400">On est là.</span>
          </h2>
          <p className="text-gray-300 mb-10 text-lg leading-relaxed max-w-xl mx-auto">
            Devis, renseignement sur une montre, collaboration... Écrivez-nous, on vous répond rapidement.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-amber-50 transition-all duration-300 text-lg shadow-2xl hover:shadow-amber-500/20 hover:-translate-y-0.5 active:translate-y-0"
          >
            Nous contacter →
          </Link>
        </ScrollReveal>
      </section>

      {/* ─── PIED DE PAGE ─── */}
      <footer className="bg-[#030712] text-gray-400 py-16 px-4 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            <div>
              <p className="text-white font-black text-xl mb-3">
                <span className="text-amber-400">Pick</span> Sell
              </p>
              <p className="text-sm leading-relaxed text-gray-400">
                Montres Seiko MOD, vintage et sur-mesure. Sélection, réparation et création, avec expertise et passion.
              </p>
            </div>
            <div>
              <p className="text-gray-200 font-semibold text-sm mb-4 uppercase tracking-widest">Navigation</p>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/horlogerie" className="hover:text-white transition-colors inline-flex items-center gap-2"><Icon name="watch" className="w-3.5 h-3.5 text-amber-400" /> Horlogerie (Ssæa Montres)</Link></li>
                {INFORMATIQUE_VISIBLE && (
                  <li><Link href="/informatique" className="hover:text-white transition-colors inline-flex items-center gap-2"><Icon name="laptop" className="w-3.5 h-3.5 text-blue-400" /> Informatique</Link></li>
                )}
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact & À Propos</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-gray-200 font-semibold text-sm mb-4 uppercase tracking-widest">Services</p>
              <ul className="space-y-2.5 text-sm">
                {SERVICES.map(s => (
                  <li key={s.href}><Link href={s.href} className="hover:text-white transition-colors">{s.title}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
            <p>© 2024-2026 Pick Sell. Tous droits réservés.</p>
            <Link href="/contact" className="hover:text-white transition-colors">Contact & À Propos</Link>
          </div>
        </div>
      </footer>

    </main>
  )
}
