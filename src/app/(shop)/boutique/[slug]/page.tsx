import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/features/product-card'

const products = [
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
]

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="aspect-square bg-muted rounded-lg overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&h=800&fit=crop"
            alt="Lunettes Classique"
            width={800}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <div className="mb-4">
            <span className="text-sm text-muted-foreground">Ray-Ban</span>
            <h1 className="text-3xl font-bold mt-1">Lunettes Classique</h1>
          </div>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold">145 €</span>
            <span className="text-xl text-muted-foreground line-through">180 €</span>
            <span className="bg-destructive text-destructive-foreground text-sm font-semibold px-2 py-1 rounded">
              -19%
            </span>
          </div>
          <p className="text-muted-foreground mb-8">
            Ces lunettes classiques allient élégance intemporelle et confort moderne.
            Monture en acétate de haute qualité, verres anti-reflet et protection UV.
          </p>
          <div className="space-y-4 mb-8">
            <div>
              <h3 className="font-semibold mb-2">Couleur</h3>
              <div className="flex gap-2">
                <button className="w-8 h-8 rounded-full bg-black border-2 border-primary" />
                <button className="w-8 h-8 rounded-full bg-amber-700 border-2 border-transparent hover:border-primary transition-colors" />
                <button className="w-8 h-8 rounded-full bg-blue-900 border-2 border-transparent hover:border-primary transition-colors" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Taille</h3>
              <div className="flex gap-2">
                <button className="px-4 py-2 border border-border rounded-md hover:border-primary transition-colors">S</button>
                <button className="px-4 py-2 border border-primary rounded-md">M</button>
                <button className="px-4 py-2 border border-border rounded-md hover:border-primary transition-colors">L</button>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <Button size="lg" className="flex-1">
              Ajouter au panier
            </Button>
            <Button variant="outline" size="lg">
              Essayer virtuellement
            </Button>
          </div>
        </div>
      </div>
      <div className="border-t border-border pt-16">
        <h2 className="text-2xl font-bold mb-8">Vous aimerez aussi</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  )
}
