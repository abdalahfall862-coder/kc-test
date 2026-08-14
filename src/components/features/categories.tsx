'use client'

import Link from 'next/link'
import Image from 'next/image'

const categories = [
  {
    name: 'Lunettes de vue',
    slug: 'lunettes-de-vue',
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=400&h=400&fit=crop',
    count: 124,
  },
  {
    name: 'Lunettes de soleil',
    slug: 'lunettes-de-soleil',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop',
    count: 86,
  },
  {
    name: 'Lunettes enfants',
    slug: 'lunettes-enfants',
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=400&fit=crop',
    count: 45,
  },
  {
    name: 'Accessoires',
    slug: 'accessoires',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=400&fit=crop',
    count: 32,
  },
]

export function Categories() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Nos catégories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(category => (
            <Link
              key={category.slug}
              href={`/boutique?category=${category.slug}`}
              className="group relative aspect-square overflow-hidden rounded-lg bg-muted"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                <h3 className="text-xl font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-white/80">{category.count} produits</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
