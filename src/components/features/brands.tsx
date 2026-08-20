'use client'

import Image from 'next/image'
import Link from 'next/link'

const brands = [
  { name: 'Ray-Ban', slug: 'ray-ban', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Ray-Ban_logo.svg/2560px-Ray-Ban_logo.svg.png' },
  { name: 'Oakley', slug: 'oakley', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Oakley_logo.svg/2560px-Oakley_logo.svg.png' },
  { name: 'Gucci', slug: 'gucci', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Gucci_Logo.svg/2560px-Gucci_Logo.svg.png' },
  { name: 'Tom Ford', slug: 'tom-ford', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Tom_Ford_logo.svg/2560px-Tom_Ford_logo.svg.png' },
  { name: 'Prada', slug: 'prada', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Prada_Logo.svg/2560px-Prada_Logo.svg.png' },
  { name: 'Dior', slug: 'dior', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Christian_Dior_Logo.svg/2560px-Christian_Dior_Logo.svg.png' },
]

export function Brands() {
  return (
    <section className="py-16 lg:py-20 bg-muted/30">
      <div className="container mx-auto px-5 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-gold text-[11px] font-semibold tracking-[0.35em] uppercase mb-2.5">Partenaires</p>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight">Nos Maisons</h2>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {brands.map(brand => (
            <Link
              key={brand.slug}
              href={`/boutique?brand=${brand.slug}`}
              className="flex items-center justify-center p-6 sm:p-7 bg-background border border-transparent hover:border-gold/25 hover:shadow-md transition-all duration-300 ease-out group"
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                width={100}
                height={50}
                className="max-h-8 sm:max-h-9 w-auto object-contain opacity-30 grayscale group-hover:opacity-90 group-hover:grayscale-0 transition-all duration-400 ease-out"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
