import { Suspense } from 'react'
import { CartClient } from '@/components/features/cart-client'
import { Loading } from '@/components/ui/loading'

export default function CartPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Votre panier</h1>
      <Suspense fallback={<Loading />}>
        <CartClient />
      </Suspense>
    </div>
  )
}
