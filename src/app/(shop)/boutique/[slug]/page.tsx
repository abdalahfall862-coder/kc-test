'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ProductCard } from '@/components/features/product-card'

const relatedProducts = [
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
    name: 'Monture Carree Luxe',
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

const colors = [
  { name: 'Noir', hex: '#1a1a1a' },
  { name: 'Marron', hex: '#8B4513' },
  { name: 'Bleu', hex: '#1e3a5f' },
]

const sizes = ['S', 'M', 'L']

export default function ProductDetailPage({
  params: _params,
}: {
  params: Promise<{ slug: string }>
}) {
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize, setSelectedSize] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  const handleAddToCart = () => {
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <div className="container mx-auto px-5 lg:px-8 py-8 lg:py-12">
      <nav className="text-[11px] text-muted-foreground tracking-wide mb-8">
        <Link href="/boutique" className="hover:text-foreground transition-colors">Boutique</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">Lunettes Classique</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 mb-16 lg:mb-20">
        <div className="relative aspect-square bg-muted overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&h=800&fit=crop"
            alt="Lunettes Classique"
            width={800}
            height={800}
            className="w-full h-full object-cover"
            priority
          />
        </div>

        <div className="flex flex-col justify-center lg:py-4">
          <p className="text-gold text-[11px] font-semibold tracking-[0.3em] uppercase mb-2">Ray-Ban</p>
          <h1 className="text-3xl lg:text-4xl font-light tracking-tight mb-4">Lunettes Classique</h1>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-2xl font-semibold tabular-nums">145,00 €</span>
            <span className="text-base text-muted-foreground line-through tabular-nums">180,00 €</span>
            <span className="bg-gold text-white text-[10px] font-bold px-2 py-0.5 tracking-wider uppercase">-19%</span>
          </div>

          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            Ces lunettes classiques allient elegance intemporelle et confort moderne.
            Monture en acetate de haute qualite, verres anti-reflet et protection UV.
          </p>

          <div className="space-y-5 mb-8">
            <div>
              <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-foreground mb-2.5">Couleur — {colors[selectedColor].name}</p>
              <div className="flex gap-2.5">
                {colors.map((color, i) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(i)}
                    className={`w-8 h-8 rounded-full border-[1.5px] transition-all duration-200 flex items-center justify-center ${
                      selectedColor === i
                        ? 'border-gold scale-110 ring-[3px] ring-gold/20'
                        : 'border-border hover:border-foreground/50 hover:scale-105'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: color.hex }} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-medium tracking-[0.15em] uppercase text-foreground mb-2.5">Taille</p>
              <div className="flex gap-2">
                {sizes.map((size, i) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(i)}
                    className={`w-11 h-10 flex items-center justify-center text-[12px] font-medium border transition-all duration-200 ${
                      selectedSize === i
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-border hover:border-foreground/40 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-3.5 text-[12px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 active:scale-[0.98] ${
                addedToCart
                  ? 'bg-green-600 text-white'
                  : 'bg-gold text-white hover:bg-gold-dark'
              }`}
            >
              {addedToCart ? 'Ajoute au panier ✓' : 'Ajouter au panier'}
            </button>
            <Link
              href="/boutique"
              className="px-6 py-3.5 border border-border text-[12px] font-medium tracking-[0.15em] uppercase hover:bg-muted active:scale-[0.98] transition-all duration-200 flex items-center justify-center"
            >
              Continuer
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-12 lg:pt-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-gold text-[11px] font-semibold tracking-[0.35em] uppercase mb-2">Decouvrir aussi</p>
            <h2 className="text-2xl font-light tracking-tight">Vous Aimerez Aussi</h2>
          </div>
          <Link href="/boutique" className="text-[12px] font-medium text-gold hover:text-gold-dark tracking-wide transition-colors hidden sm:block">
            Voir tout &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
          {relatedProducts.map((product, i) => (
            <div key={product.id} className={`animate-fade-in stagger-${i + 1}`}>
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
