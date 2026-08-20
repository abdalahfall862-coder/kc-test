'use client'

import { useMemo, useEffect } from 'react'
import { ProductCard } from '@/components/features/product-card'

interface Product {
  id: string
  name: string
  brand: string
  price: number
  compareAtPrice?: number
  image: string
  slug: string
  shape: string
  material: string
  color: string
  category: string
}

const allProducts: Product[] = [
  {
    id: '1', name: 'Aviateur Classique', brand: 'Ray-Ban', price: 145, compareAtPrice: 180,
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&h=800&fit=crop',
    slug: 'lunettes-classique-1', shape: 'AVIATOR', material: 'METAL', color: 'NOIR', category: 'lunettes-de-soleil',
  },
  {
    id: '2', name: 'Wayfarer Origin', brand: 'Ray-Ban', price: 210,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop',
    slug: 'aviateur-retro-2', shape: 'SQUARE', material: 'ACETATE', color: 'MARRON', category: 'lunettes-de-soleil',
  },
  {
    id: '3', name: 'Monture Carree Luxe', brand: 'Gucci', price: 320,
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&h=800&fit=crop',
    slug: 'monture-carree-3', shape: 'SQUARE', material: 'ACETATE', color: 'NOIR', category: 'lunettes-de-vue',
  },
  {
    id: '4', name: 'Lunettes de Vue', brand: 'Tom Ford', price: 280, compareAtPrice: 350,
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&h=800&fit=crop',
    slug: 'lunettes-de-vue-4', shape: 'RECTANGLE', material: 'TITANIUM', color: 'ARGENT', category: 'lunettes-de-vue',
  },
  {
    id: '5', name: 'Cat Eye Noir', brand: 'Prada', price: 395, compareAtPrice: 450,
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&h=800&fit=crop',
    slug: 'cat-eye-noir-5', shape: 'CAT_EYE', material: 'ACETATE', color: 'NOIR', category: 'lunettes-de-soleil',
  },
  {
    id: '6', name: 'Sport Elite', brand: 'Oakley', price: 175,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=800&fit=crop',
    slug: 'sport-elite-6', shape: 'OVAL', material: 'PLASTIC', color: 'BLEU', category: 'lunettes-de-soleil',
  },
  {
    id: '7', name: 'Monture Metallique', brand: 'Dior', price: 420,
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&h=800&fit=crop',
    slug: 'monture-metal-7', shape: 'ROUND', material: 'METAL', color: 'OR', category: 'lunettes-de-vue',
  },
  {
    id: '8', name: 'Clubmaster Icon', brand: 'Ray-Ban', price: 165, compareAtPrice: 195,
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&h=800&fit=crop',
    slug: 'clubmaster-icon-8', shape: 'SQUARE', material: 'ACETATE', color: 'MARRON', category: 'lunettes-de-vue',
  },
]

interface ProductGridProps {
  filters: {
    shape: string[]
    material: string[]
    color: string[]
    price: string[]
  }
  sort: string
  onFilterCountChange?: (count: number) => void
}

export function ProductGrid({ filters, sort, onFilterCountChange }: ProductGridProps) {
  const filtered = useMemo(() => {
    let result = [...allProducts]

    if (filters.shape.length > 0) {
      result = result.filter(p => filters.shape.includes(p.shape))
    }
    if (filters.material.length > 0) {
      result = result.filter(p => filters.material.includes(p.material))
    }
    if (filters.color.length > 0) {
      result = result.filter(p => filters.color.includes(p.color))
    }
    if (filters.price.length > 0) {
      result = result.filter(p => {
        return filters.price.some(range => {
          if (range === '500+') return p.price >= 500
          const [min, max] = range.split('-').map(Number)
          return p.price >= min && p.price <= max
        })
      })
    }

    // Sort
    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        result.sort((a, b) => Number(b.id) - Number(a.id))
        break
    }

    return result
  }, [filters, sort])

  // Report filtered count to parent
  useEffect(() => {
    if (onFilterCountChange) {
      onFilterCountChange(filtered.length)
    }
  }, [filtered.length, onFilterCountChange])

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 sm:gap-x-5 gap-y-6 sm:gap-y-8">
      {filtered.length === 0 ? (
        <div className="col-span-full py-16 text-center">
          <div className="w-14 h-14 mx-auto mb-4 border border-border rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
          <p className="text-sm text-muted-foreground mb-1">Aucun produit trouve</p>
          <p className="text-xs text-muted-foreground/70">Essayez de modifier vos filtres</p>
        </div>
      ) : (
        filtered.map((product, i) => (
          <div key={product.id} className={`animate-fade-in stagger-${Math.min(i + 1, 8)}`}>
            <ProductCard {...product} />
          </div>
        ))
      )}
    </div>
  )
}
