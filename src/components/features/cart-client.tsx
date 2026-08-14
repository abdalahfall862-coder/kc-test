'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const cartItems = [
  {
    id: '1',
    name: 'Lunettes Classique',
    brand: 'Ray-Ban',
    price: 145,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=300&h=300&fit=crop',
    slug: 'lunettes-classique-1',
  },
]

export function CartClient() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 50 ? 0 : 4.99
  const total = subtotal + shipping

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground mb-4">Votre panier est vide</p>
        <Link href="/boutique">
          <Button>Continuer vos achats</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        {cartItems.map(item => (
          <div key={item.id} className="flex gap-4 p-4 border border-border rounded-lg">
            <div className="relative w-24 h-24 shrink-0">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover rounded-md"
              />
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{item.brand}</p>
                  <h3 className="font-medium">{item.name}</h3>
                </div>
                <p className="font-semibold">{(item.price * item.quantity).toFixed(2)} €</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 flex items-center justify-center border border-border rounded-md hover:bg-muted transition-colors">
                    -
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button className="w-8 h-8 flex items-center justify-center border border-border rounded-md hover:bg-muted transition-colors">
                    +
                  </button>
                </div>
                <button className="text-sm text-destructive hover:underline">
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="lg:col-span-1">
        <div className="border border-border rounded-lg p-6 space-y-4 sticky top-24">
          <h3 className="font-semibold text-lg">Résumé</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sous-total</span>
              <span>{subtotal.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Livraison</span>
              <span>{shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} €`}</span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-muted-foreground">
                Plus que {(50 - subtotal).toFixed(2)} € pour la livraison gratuite
              </p>
            )}
            <div className="border-t border-border pt-2 flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>{total.toFixed(2)} €</span>
            </div>
          </div>
          <Button className="w-full" size="lg">
            Procéder au paiement
          </Button>
          <Link href="/boutique">
            <Button variant="outline" className="w-full">
              Continuer vos achats
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
