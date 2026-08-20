'use client'

import Image from 'next/image'
import Link from 'next/link'

interface ProductCardProps {
  id: string
  name: string
  brand: string
  price: number
  compareAtPrice?: number
  image: string
  slug: string
}

export function ProductCard({ name, brand, price, compareAtPrice, image, slug }: ProductCardProps) {
  const discount = compareAtPrice ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) : 0

  return (
    <Link href={`/boutique/${slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-3">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Hover overlay — CSS only, no state */}
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out">
          <span className="px-7 py-2.5 bg-white text-black text-[11px] font-semibold tracking-[0.2em] uppercase translate-y-3 group-hover:translate-y-0 transition-transform duration-400 ease-out">
            Découvrir
          </span>
        </div>

        {discount > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-gold text-white text-[10px] font-bold px-2 py-0.5 tracking-wider uppercase">
            -{discount}%
          </span>
        )}
      </div>

      <div className="space-y-1">
        <p className="text-[10px] text-muted-foreground tracking-[0.18em] uppercase font-medium">{brand}</p>
        <h3 className="text-sm font-medium text-foreground/90 group-hover:text-gold transition-colors duration-200">{name}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-semibold tabular-nums">{price.toFixed(2)} €</span>
          {compareAtPrice && (
            <span className="text-xs text-muted-foreground line-through tabular-nums">
              {compareAtPrice.toFixed(2)} €
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
