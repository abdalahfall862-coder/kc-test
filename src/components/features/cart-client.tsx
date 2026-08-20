'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface CartItem {
  id: string
  name: string
  brand: string
  price: number
  quantity: number
  image: string
  slug: string
}

const initialItems: CartItem[] = [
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
  const [items, setItems] = useState<CartItem[]>(initialItems)

  const updateQuantity = (id: string, delta: number) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    )
  }

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 50 ? 0 : 4.99
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-5 border border-border rounded-full flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        </div>
        <p className="text-muted-foreground mb-5 text-sm">Votre panier est vide</p>
        <Link
          href="/boutique"
          className="inline-flex items-center justify-center px-8 py-3 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase hover:bg-gold-dark active:scale-[0.98] transition-all duration-200"
        >
          Decouvrir la collection
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
      <div className="lg:col-span-2">
        <div className="divide-y divide-border border border-border">
          {items.map((item, i) => (
            <div key={item.id} className={`flex gap-4 p-4 sm:p-5 animate-fade-in stagger-${i + 1}`}>
              <Link href={`/boutique/${item.slug}`} className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 overflow-hidden bg-muted">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] text-muted-foreground tracking-[0.15em] uppercase">{item.brand}</p>
                    <h3 className="text-sm font-medium truncate">{item.name}</h3>
                  </div>
                  <p className="text-sm font-semibold tabular-nums shrink-0">{(item.price * item.quantity).toFixed(2)} €</p>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-border">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
                      aria-label="Diminuer la quantite"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm tabular-nums">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
                      aria-label="Augmenter la quantite"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-[11px] text-muted-foreground hover:text-destructive transition-colors tracking-wide"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="border border-border p-6 sticky top-24 space-y-5">
          <h3 className="text-sm font-semibold tracking-[0.12em] uppercase">Resume</h3>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sous-total</span>
              <span className="tabular-nums">{subtotal.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Livraison</span>
              <span className="tabular-nums">{shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} €`}</span>
            </div>
            {shipping > 0 && (
              <p className="text-[11px] text-gold">
                Plus que {(50 - subtotal).toFixed(2)} € pour la livraison gratuite
              </p>
            )}
            <div className="border-t border-border pt-3 flex justify-between font-semibold">
              <span>Total</span>
              <span className="tabular-nums">{total.toFixed(2)} €</span>
            </div>
          </div>
          <Link
            href="/commande"
            className="block w-full py-3.5 bg-gold text-white text-[12px] font-semibold tracking-[0.2em] uppercase text-center hover:bg-gold-dark active:scale-[0.98] transition-all duration-200"
          >
            Proceder au paiement
          </Link>
          <Link
            href="/boutique"
            className="block w-full py-3 border border-border text-[12px] font-medium tracking-[0.15em] uppercase text-center hover:bg-muted active:scale-[0.98] transition-all duration-200"
          >
            Continuer vos achats
          </Link>
        </div>
      </div>
    </div>
  )
}
