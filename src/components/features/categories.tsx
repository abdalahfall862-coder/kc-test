'use client'

import Link from 'next/link'
import Image from 'next/image'

const categories = [
  {
    name: 'Lunettes de vue',
    slug: 'lunettes-de-vue',
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=400&h=500&fit=crop',
    count: 124,
  },
  {
    name: 'Lunettes de soleil',
    slug: 'lunettes-de-soleil',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=500&fit=crop',
    count: 86,
  },
  {
    name: 'Lunettes enfants',
    slug: 'lunettes-enfants',
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=500&fit=crop',
    count: 45,
  },
  {
    name: 'Accessoires',
    slug: 'accessoires',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=500&fit=crop',
    count: 32,
  },
]

export function Categories() {
  return (
    <section className="py-16 lg:py-20 bg-cream">
      <div className="container mx-auto px-5 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-gold text-[11px] font-semibold tracking-[0.35em] uppercase mb-2.5">Explorer</p>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight">Nos Univers</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((category, i) => (
            <Link
              key={category.slug}
              href={`/boutique?category=${category.slug}`}
              className={`group relative aspect-[3/4] overflow-hidden bg-charcoal animate-scale-in stagger-${i + 1}`}
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <h3 className="text-white text-sm sm:text-base font-light tracking-wide mb-0.5">{category.name}</h3>
                <p className="text-white/40 text-[10px] tracking-[0.15em] uppercase">{category.count} pieces</p>
                <div className="mt-2 w-0 h-px bg-gold group-hover:w-8 transition-all duration-500 ease-out" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
