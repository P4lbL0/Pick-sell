import { HeroSlider } from '@/components/common/HeroSlider'
import { FilteredProducts } from '@/components/common/FilteredProducts'
import { ContentSection } from '@/components/common/ContentSection'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { TrackPageView } from '@/components/common/TrackPageView'
import { ServiceLink } from '@/components/common/ServiceLink'
import { supabase } from '@/lib/supabase'
import { Icon } from '@/components/common/Icon'
import { HeroVideo } from '@/components/common/HeroVideo'

export const revalidate = 60

// Adresse canonique ici et pas dans le layout : sinon toutes les sous-pages en hériteraient
export const metadata = { alternates: { canonical: '/horlogerie' } }

async function getHorlogerieProducts() {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('universe', 'horlogerie')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data || []
  } catch { return [] }
}

async function getHeroSlides() {
  try {
    const { data, error } = await supabase
      .from('hero_slides')
      .select('*')
      .in('universe_type', ['horlogerie', 'global'])
      .order('order_index', { ascending: true })
    if (error) throw error
    return data || []
  } catch { return [] }
}

async function getConceptBlock() {
  try {
    const { data } = await supabase
      .from('content_blocks')
      .select('*')
      .eq('key', 'concept-horlogerie')
      .single()
    return data || null
  } catch { return null }
}

export default async function HorlogerieHome() {
  const [products, heroSlides, conceptBlock] = await Promise.all([
    getHorlogerieProducts(),
    getHeroSlides(),
    getConceptBlock(),
  ])
  const slides = heroSlides.filter(s => s.image_url?.trim() || s.video_url?.trim())

  return (
    <main className="min-h-screen bg-white">
      <TrackPageView universe="horlogerie" />

      {/* ── Hero Slider ou Hero Fallback ── */}
      {slides.length > 0 ? (
        <section className="mb-12 md:mb-16">
          <HeroSlider slides={slides} autoplay={true} />
        </section>
      ) : (
        <section className="relative overflow-hidden bg-[#050505] min-h-[calc(100svh-77px)] md:min-h-[620px] lg:min-h-[680px] flex items-end md:items-center">

          {/* Pub de la montre phare en fond, en boucle */}
          <HeroVideo />

          {/* Voile pour lire le texte : par le bas sur téléphone, par la gauche sur ordinateur */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 from-15% via-black/50 via-45% to-transparent to-75% md:bg-gradient-to-r md:from-black/85 md:from-0% md:via-black/45 md:via-50% md:to-black/5 md:to-100%" />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pt-32 pb-16 md:py-24">
            <div className="max-w-xl mx-auto md:mx-0 text-center md:text-left">

              <div className="anim-fade-in inline-flex items-center gap-2 px-4 py-1.5 border border-amber-400/30 bg-black/30 backdrop-blur-sm rounded-full text-amber-300 text-xs font-semibold uppercase tracking-[0.2em] mb-5 md:mb-8" style={{ animationDelay: '0.1s' }}>
                Ssæa Montres
              </div>

              <h1 className="anim-fade-up font-black text-white leading-[0.9] tracking-tight mb-4 md:mb-6" style={{ fontSize: 'clamp(44px, 9vw, 104px)', animationDelay: '0.2s' }}>
                L&apos;Art de<br />
                <span className="anim-shimmer-text">l&apos;Horlogerie</span>
              </h1>

              <div className="anim-fade-in w-20 h-px bg-gradient-to-r from-amber-500/70 to-transparent mb-5 md:mb-8 mx-auto md:mx-0 hidden md:block" style={{ animationDelay: '0.35s' }} />

              <p className="anim-fade-up text-gray-200 text-base md:text-xl max-w-lg mb-6 md:mb-10 mx-auto md:mx-0 leading-relaxed" style={{ animationDelay: '0.4s' }}>
                Montres Seiko MOD exclusives, pièces vintage restaurées, réparations et créations sur-mesure.
              </p>

              <div className="anim-fade-up grid grid-cols-2 gap-2 sm:flex sm:gap-3 justify-center md:justify-start" style={{ animationDelay: '0.55s' }}>
                <ServiceLink href="/horlogerie/services/repair" universe="horlogerie" serviceType="repair" className="px-3 sm:px-7 py-3 sm:py-3.5 bg-amber-500 text-amber-950 font-bold rounded-xl hover:bg-amber-400 transition-all duration-300 shadow-lg shadow-black/40 hover:-translate-y-0.5 flex items-center gap-2 justify-center whitespace-nowrap text-sm sm:text-base">
                  <Icon name="wrench" className="w-5 h-5 hidden sm:block" /> Réparer ma montre
                </ServiceLink>
                <ServiceLink href="/horlogerie/services/custom" universe="horlogerie" serviceType="custom" className="px-3 sm:px-7 py-3 sm:py-3.5 bg-black/30 backdrop-blur-sm border border-white/25 text-white font-bold rounded-xl hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 justify-center whitespace-nowrap text-sm sm:text-base">
                  <Icon name="palette" className="w-5 h-5 hidden sm:block" /> Créer sur-mesure
                </ServiceLink>
              </div>
            </div>
          </div>

          {/* Crédit obligatoire du modèle 3D (licence CC BY 4.0) */}
          <p className="absolute z-10 bottom-3 right-4 left-4 text-right text-[11px] leading-5">
            <span className="bg-black/55 text-gray-200 rounded px-1.5 py-0.5 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
            Montre en 3D d&apos;après un{' '}
            <a className="underline hover:text-white" href="https://sketchfab.com/3d-models/rolex-datejust-9ad3e4c91e91405d9fc526c8ef496d0e" target="_blank" rel="noopener noreferrer">modèle</a>{' '}
            de{' '}
            <a className="underline hover:text-white" href="https://sketchfab.com/YevhenArtamonov" target="_blank" rel="noopener noreferrer">Yevhen Artamonov</a>
            , licence{' '}
            <a className="underline hover:text-white" href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
            </span>
          </p>
        </section>
      )}

      {/* ── Concept block ── */}
      <ContentSection
        title={conceptBlock?.title || 'Notre Concept'}
        subtitle="L'excellence horlogère accessible"
        content={conceptBlock?.content || "<p>Chez Ssæa Montres, nous nous dédions à l'art de l'horlogerie. Notre passion est de proposer des montres de qualité, qu'elles soient des modifications exclusives de modèles Seiko ou des pièces reconditionnées avec soin.</p><p>Chaque montre est sélectionnée avec rigueur et traitée avec expertise pour vous offrir un produit qui correspond à vos attentes.</p>"}
        backgroundColor="bg-amber-50"
        textAlign="center"
        maxWidth="xl"
        bgImageUrl={conceptBlock?.bg_image_url}
        bgVideoUrl={conceptBlock?.bg_video_url}
        bgOverlayOpacity={conceptBlock?.bg_overlay_opacity ?? 0.55}
      />

      {/* ── Produits ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal className="mb-10">
            <p className="text-amber-600 text-xs font-semibold uppercase tracking-[0.2em] mb-2">Boutique</p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900">Nos Montres & Accessoires</h2>
            <p className="text-gray-500 mt-2 max-w-lg text-sm">
              Filtrez par collection ou recherchez directement ce que vous cherchez
            </p>
          </ScrollReveal>

          {products.length === 0 ? (
            <ScrollReveal>
              <div className="py-20 text-center rounded-2xl border border-amber-200 bg-amber-50">
                <div className="mb-4 flex justify-center text-amber-700 opacity-40"><Icon name="watch" className="w-12 h-12" /></div>
                <p className="text-gray-600 text-lg">Aucun produit disponible pour l&apos;instant</p>
                <p className="text-gray-400 text-sm mt-2">Revenez bientôt !</p>
              </div>
            </ScrollReveal>
          ) : (
            <FilteredProducts products={products} universe="horlogerie" />
          )}
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-20 md:py-28" style={{ background: 'linear-gradient(180deg, #030712 0%, #0a0f1f 50%, #030712 100%)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal className="text-center mb-14">
            <p className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em] mb-3">Expertise</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-3">Services Horlogerie</h2>
            <p className="text-amber-100/70 text-lg max-w-xl mx-auto">Confiez-nous votre montre ou créez la vôtre</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <ScrollReveal delay={100} direction="left">
              <div className="relative overflow-hidden rounded-2xl p-8 md:p-10 group hover:-translate-y-1 transition-all duration-300" style={{ background: 'linear-gradient(135deg, #1a0900 0%, #2d1200 100%)' }}>
                <div className="absolute inset-0 rounded-2xl ring-1 ring-amber-500/15 group-hover:ring-amber-400/30 transition-all duration-500" />
                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/8 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-amber-500/15 transition-all duration-700" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 mb-6 ring-1 ring-amber-400/15"><Icon name="wrench" className="w-6 h-6" /></div>
                  <h3 className="text-2xl font-bold text-white mb-3">Réparation, Restauration & Révision</h3>
                  <p className="text-amber-100/75 mb-6 leading-relaxed text-sm">
                    Nettoyage, lubrification, remplacement de pièces, polissage du boîtier, restauration complète.
                  </p>
                  <div className="flex gap-2 flex-wrap mb-8">
                    {['Révision', 'Remplacement pièces', 'Restauration', 'Changement pile'].map(t => (
                      <span key={t} className="px-2.5 py-1 bg-amber-500/8 text-amber-200/80 text-xs rounded-full border border-amber-500/10">{t}</span>
                    ))}
                  </div>
                  <ServiceLink href="/horlogerie/services/repair" universe="horlogerie" serviceType="repair" className="inline-block bg-amber-500 text-amber-950 px-6 py-3 rounded-xl font-bold hover:bg-amber-400 transition-all duration-300 text-sm shadow-lg shadow-amber-900/30">
                    Demander un devis →
                  </ServiceLink>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200} direction="right">
              <div className="relative overflow-hidden rounded-2xl p-8 md:p-10 group hover:-translate-y-1 transition-all duration-300" style={{ background: 'linear-gradient(135deg, #1a0900 0%, #2d1200 100%)' }}>
                <div className="absolute inset-0 rounded-2xl ring-1 ring-amber-500/15 group-hover:ring-amber-400/30 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-600/8 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl group-hover:bg-amber-600/15 transition-all duration-700" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 mb-6 ring-1 ring-amber-400/15"><Icon name="palette" className="w-6 h-6" /></div>
                  <h3 className="text-2xl font-bold text-white mb-3">Montre Personnalisée / Sur-mesure</h3>
                  <p className="text-amber-100/75 mb-6 leading-relaxed text-sm">
                    Choisissez chaque détail : cadran, aiguilles, lunette, crystal saphir, bracelet... Une pièce unique.
                  </p>
                  <div className="flex gap-2 flex-wrap mb-8">
                    {['Cadran custom', 'Aiguilles', 'Bezel', 'Crystal saphir'].map(t => (
                      <span key={t} className="px-2.5 py-1 bg-amber-500/8 text-amber-200/80 text-xs rounded-full border border-amber-500/10">{t}</span>
                    ))}
                  </div>
                  <ServiceLink href="/horlogerie/services/custom" universe="horlogerie" serviceType="custom" className="inline-block bg-amber-500 text-amber-950 px-6 py-3 rounded-xl font-bold hover:bg-amber-400 transition-all duration-300 text-sm shadow-lg shadow-amber-900/30">
                    Commander →
                  </ServiceLink>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

    </main>
  )
}
