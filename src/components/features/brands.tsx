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
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Nos marques</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {brands.map(brand => (
            <Link
              key={brand.slug}
              href={`/boutique?brand=${brand.slug}`}
              className="flex items-center justify-center p-6 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                width={120}
                height={60}
                className="max-h-12 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
