'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center bg-muted">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=1920&h=1080&fit=crop"
          alt="Hero background"
          className="w-full h-full object-cover opacity-40"
        />
      </div>
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
          Trouvez vos lunettes idéales
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Découvrez notre collection exclusive de lunettes de vue et de soleil.
          Qualité premium, style unique, livraison gratuite dès 50€.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/boutique">
            <Button size="lg" className="min-w-[200px]">
              Découvrir la collection
            </Button>
          </Link>
          <Link href="/essayage-virtuel">
            <Button variant="outline" size="lg" className="min-w-[200px]">
              Essayage virtuel
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
