'use client'

import { ProductCard } from '@/components/features/product-card'
import { Button } from '@/components/ui/button'

interface Product {
  id: string
  name: string
  brand: string
  price: number
  compareAtPrice?: number
  image: string
  slug: string
}

const products: Product[] = [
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

export function ProductGrid() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Notre Collection</h1>
        <select className="rounded-md border border-border bg-background px-3 py-2 text-sm">
          <option value="popular">Popularité</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
          <option value="newest">Plus récents</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
      <div className="mt-12 text-center">
        <Button variant="outline" size="lg">
          Charger plus de produits
        </Button>
      </div>
    </div>
  )
}
