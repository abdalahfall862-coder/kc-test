'use client'

import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative h-[70vh] min-h-[480px] flex items-center justify-center bg-charcoal overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=1920&h=1080&fit=crop"
          alt="Hero background"
          className="w-full h-full object-cover opacity-30 scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <p className="text-gold text-[11px] font-semibold tracking-[0.5em] uppercase mb-5 animate-fade-in">
          Maison d&apos;optique de luxe
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-light text-white mb-5 tracking-tight leading-[0.92] animate-fade-in stagger-1">
          Fall<br />
          <span className="text-gold">&amp;</span> Frere
        </h1>
        <p className="text-base md:text-lg text-white/50 mb-10 max-w-lg mx-auto leading-relaxed animate-fade-in stagger-2">
          L&apos;excellence artisanale au service de votre vision.<br className="hidden sm:block" />
          Depuis 1987.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-in stagger-3">
          <Link
            href="/boutique"
            className="inline-flex items-center justify-center px-9 py-3.5 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase hover:bg-gold-dark active:scale-[0.98] transition-all duration-200"
          >
            Decouvrir la collection
          </Link>
          <Link
            href="/a-propos"
            className="inline-flex items-center justify-center px-9 py-3.5 border border-white/25 text-white text-[12px] font-medium tracking-[0.2em] uppercase hover:bg-white/10 active:scale-[0.98] transition-all duration-200"
          >
            Notre histoire
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 animate-gentle-float">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/30"><path d="m6 9 6 6 6-6"/></svg>
      </div>
    </section>
  )
}
