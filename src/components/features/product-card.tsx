'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils/cn'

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
  const [isHovered, setIsHovered] = useState(false)
  const discount = compareAtPrice ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100) : 0

  return (
    <Link href={`/boutique/${slug}`} className="group block">
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted mb-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          src={image}
          alt={name}
          fill
          className={cn(
            'object-cover transition-transform duration-300',
            isHovered && 'scale-105'
          )}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-semibold px-2 py-1 rounded">
            -{discount}%
          </span>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">{brand}</p>
        <h3 className="font-medium group-hover:text-primary transition-colors">{name}</h3>
        <div className="flex items-center gap-2">
          <span className="font-semibold">{price.toFixed(2)} €</span>
          {compareAtPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {compareAtPrice.toFixed(2)} €
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
