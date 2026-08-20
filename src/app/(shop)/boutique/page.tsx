'use client'

import { useState } from 'react'
import { ProductGrid } from '@/components/features/product-grid'
import { ProductFilters } from '@/components/features/product-filters'

export default function ShopPage() {
  const [filters, setFilters] = useState({
    shape: [] as string[],
    material: [] as string[],
    color: [] as string[],
    price: [] as string[],
  })
  const [sort, setSort] = useState('popular')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [resultCount, setResultCount] = useState(8)

  const activeFilterCount = filters.shape.length + filters.material.length + filters.color.length + filters.price.length

  return (
    <>
      {/* Boutique hero banner */}
      <section className="relative bg-charcoal py-10 sm:py-14 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1920&h=400&fit=crop"
            alt="Boutique background"
            className="w-full h-full object-cover opacity-15 scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/70 to-charcoal" />
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-5 lg:px-8">
          <p className="text-gold text-[10px] sm:text-[11px] font-semibold tracking-[0.4em] uppercase mb-1.5 sm:mb-2">Collection</p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Notre Boutique</h1>
          <p className="text-white/40 text-xs sm:text-sm mt-2 max-w-md leading-relaxed">
            Explorez notre selection de lunettes des plus grandes maisons internationales.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-5 lg:px-8 py-6 sm:py-8 lg:py-10">
        {/* Mobile filter toggle bar */}
        <div className="flex items-center justify-between mb-4 lg:hidden">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 border border-border text-[11px] font-medium tracking-wide uppercase hover:bg-muted transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>
              Filtres
              {activeFilterCount > 0 && (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[8px] font-bold text-white">{activeFilterCount}</span>
              )}
            </button>
            <span className="text-xs text-muted-foreground">{resultCount} produits</span>
          </div>

          {/* Mobile sort dropdown */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="px-3 py-2 border border-border bg-background text-[11px] font-medium tracking-wide uppercase focus:outline-none focus:border-gold transition-colors"
          >
            <option value="popular">Popularite</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix decroissant</option>
            <option value="newest">Nouveautes</option>
          </select>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="lg:sticky lg:top-24">
              <ProductFilters filters={filters} onFiltersChange={setFilters} />
            </div>
          </aside>

          {/* Mobile filter panel */}
          <div className="lg:hidden">
            {/* Overlay */}
            <div
              className={`fixed inset-0 z-[80] bg-black/30 backdrop-blur-sm transition-all duration-300 ease-out ${
                mobileFiltersOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              onClick={() => setMobileFiltersOpen(false)}
            />
            {/* Panel */}
            <div
              className={`fixed top-0 left-0 z-[90] h-full w-[300px] max-w-[85vw] bg-background shadow-2xl transition-transform duration-400 ease-out ${
                mobileFiltersOpen ? 'translate-x-0' : '-translate-x-full'
              }`}
              role="dialog"
              aria-label="Filtres"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <h3 className="text-sm font-semibold tracking-[0.12em] uppercase">Filtres</h3>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-2 rounded-full hover:bg-muted transition-colors"
                    aria-label="Fermer les filtres"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                  <ProductFilters filters={filters} onFiltersChange={setFilters} />
                </div>
                <div className="p-4 border-t border-border">
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="w-full py-3 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase hover:bg-gold-dark transition-all duration-200"
                  >
                    Voir les resultats ({resultCount})
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            {/* Desktop sort + count */}
            <div className="hidden lg:flex items-center justify-between mb-6">
              <div className="flex items-baseline gap-2">
                <h1 className="text-2xl font-light tracking-tight">Collection</h1>
                <span className="text-sm text-muted-foreground tabular-nums">{resultCount} produits</span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {[
                  { value: 'popular', label: 'Popularite' },
                  { value: 'price-asc', label: 'Prix croissant' },
                  { value: 'price-desc', label: 'Prix decroissant' },
                  { value: 'newest', label: 'Nouveautes' },
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => setSort(option.value)}
                    className={`shrink-0 px-3 py-1.5 text-[11px] font-medium tracking-wide uppercase rounded-full border transition-all duration-200 ${
                      sort === option.value
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-transparent text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <ProductGrid filters={filters} sort={sort} onFilterCountChange={setResultCount} />
          </div>
        </div>
      </div>
    </>
  )
}
