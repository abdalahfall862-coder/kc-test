'use client'

import { ProductCard } from '@/components/features/product-card'

const featuredProducts = [
  {
    id: '1',
    name: 'Lunettes Classique',
    brand: 'Ray-Ban',
    price: 145,
    compareAtPrice: 180,
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&h=450&fit=crop',
    slug: 'lunettes-classique-1',
  },
  {
    id: '2',
    name: 'Aviateur Rétro',
    brand: 'Oakley',
    price: 210,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=450&fit=crop',
    slug: 'aviateur-retro-2',
  },
  {
    id: '3',
    name: 'Monture Carrée',
    brand: 'Gucci',
    price: 320,
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&h=450&fit=crop',
    slug: 'monture-carree-3',
  },
  {
    id: '4',
    name: 'Lunettes de Vue',
    brand: 'Tom Ford',
    price: 280,
    compareAtPrice: 350,
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&h=450&fit=crop',
    slug: 'lunettes-de-vue-4',
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold">Produits populaires</h2>
          <a href="/boutique" className="text-sm font-medium text-primary hover:underline">
            Voir tout →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  )
}
