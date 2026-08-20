import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'A propos',
  description: 'Decouvrez l\'histoire de Fall et Frere, maison d\'optique de luxe depuis 1987.',
}

export default function AProposPage() {
  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=1920&h=400&fit=crop"
            alt="La Maison"
            className="w-full h-full object-cover opacity-15 scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/70 to-charcoal" />
        </div>
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">La Maison</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Notre Histoire</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-12 lg:py-16 max-w-3xl">
        <div className="prose-custom space-y-8">
          <section className="animate-fade-in">
            <p className="text-gold text-[11px] font-semibold tracking-[0.35em] uppercase mb-2">1987</p>
            <h2 className="text-2xl font-light tracking-tight mb-4">Les debuts</h2>
            <p className="text-muted-foreground leading-relaxed">
              C est en 1987 que la famille Fall ouvre les portes de sa premiere boutique d optique
              au coeur de Paris. Animés par la passion de l\'excellence artisanale et le souci du
              detail, les freres Fall posent les fondations d une maison qui allait devenir
              une reference dans le monde de l\'optique de luxe.
            </p>
          </section>

          <section className="animate-fade-in stagger-1">
            <p className="text-gold text-[11px] font-semibold tracking-[0.35em] uppercase mb-2">Savoir-faire</p>
            <h2 className="text-2xl font-light tracking-tight mb-4">L\'artisanat au service de la vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              Chaque monture qui sort de nos ateliers est le fruit d\'un savoir-faire transmis de
              generation en generation. Nous selectionnons les meilleurs materiaux — acetate
              japonais, titane beta, or 18 carats — pour des pieces qui allient durabilite
              et esthetique.
            </p>
          </section>

          <section className="animate-fade-in stagger-2">
            <p className="text-gold text-[11px] font-semibold tracking-[0.35em] uppercase mb-2">Aujourd\'hui</p>
            <h2 className="text-2xl font-light tracking-tight mb-4">Une vision pour l\'avenir</h2>
            <p className="text-muted-foreground leading-relaxed">
              Aujourd\'hui, Fall et Frere continue d\'innover tout en respectant ses valeurs
              fondatrices. De la selection des maisons partenaires a l\'installation de vos verres,
              chaque etape est gouvernee par l\'excellence. Notre equipe de maitres opticiens
              vous accompagne avec passion pour trouver la lunette qui vous ressemble.
            </p>
          </section>

          <div className="pt-8 border-t border-border flex flex-col sm:flex-row gap-4">
            <Link
              href="/boutique"
              className="inline-flex items-center justify-center px-8 py-3 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase hover:bg-gold-dark active:scale-[0.98] transition-all duration-200"
            >
              Decouvrir la collection
            </Link>
            <Link
              href="/aide/contact"
              className="inline-flex items-center justify-center px-8 py-3 border border-border text-[12px] font-medium tracking-[0.15em] uppercase hover:bg-muted active:scale-[0.98] transition-all duration-200"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
