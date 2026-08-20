import { Suspense } from 'react'
import { CartClient } from '@/components/features/cart-client'

export default function CartPage() {
  return (
    <>
      <section className="relative bg-charcoal py-14 lg:py-16 overflow-hidden">
        <div className="relative z-10 container mx-auto px-5 lg:px-8">
          <p className="text-gold text-[11px] font-semibold tracking-[0.4em] uppercase mb-2">Panier</p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight">Votre Selection</h1>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-8 py-8 lg:py-12">
        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <div className="w-7 h-7 border-[1.5px] border-border border-t-gold animate-spin rounded-full" />
          </div>
        }>
          <CartClient />
        </Suspense>
      </div>
    </>
  )
}
