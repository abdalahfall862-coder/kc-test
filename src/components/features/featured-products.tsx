'use client'

import Link from 'next/link'
import { ProductCard } from '@/components/features/product-card'

const featuredProducts = [
  {
    id: '1',
    name: 'Aviateur Classique',
    brand: 'Ray-Ban',
    price: 145,
    compareAtPrice: 180,
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&h=800&fit=crop',
    slug: 'lunettes-classique-1',
  },
  {
    id: '2',
    name: 'Wayfarer Origin',
    brand: 'Ray-Ban',
    price: 210,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop',
    slug: 'aviateur-retro-2',
  },
  {
    id: '3',
    name: 'Monture Carree',
    brand: 'Gucci',
    price: 320,
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&h=800&fit=crop',
    slug: 'monture-carree-3',
  },
  {
    id: '4',
    name: 'Lunettes de Vue',
    brand: 'Tom Ford',
    price: 280,
    compareAtPrice: 350,
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&h=800&fit=crop',
    slug: 'lunettes-de-vue-4',
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-5 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-3">
          <div>
            <p className="text-gold text-[11px] font-semibold tracking-[0.35em] uppercase mb-2.5">Selection</p>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight">Pieces Maitresses</h2>
          </div>
          <Link
            href="/boutique"
            className="text-[12px] font-medium text-gold hover:text-gold-dark tracking-[0.12em] uppercase transition-colors duration-200 group inline-flex items-center gap-1.5"
          >
            Voir toute la collection
            <span className="group-hover:translate-x-1 transition-transform duration-200">&rarr;</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
          {featuredProducts.map((product, i) => (
            <div key={product.id} className={`animate-fade-in stagger-${i + 1}`}>
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
