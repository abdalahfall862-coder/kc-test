'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const orders = [
  {
    id: 'CMD-2024-001',
    date: '2024-01-15',
    status: 'DELIVERED',
    total: 289.97,
    items: 3,
  },
  {
    id: 'CMD-2024-002',
    date: '2024-02-03',
    status: 'SHIPPED',
    total: 145.00,
    items: 1,
  },
  {
    id: 'CMD-2024-003',
    date: '2024-02-10',
    status: 'PROCESSING',
    total: 320.00,
    items: 1,
  },
]

const statusLabels: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  PENDING: { label: 'En attente', variant: 'secondary' },
  CONFIRMED: { label: 'Confirmée', variant: 'outline' },
  PROCESSING: { label: 'En préparation', variant: 'outline' },
  SHIPPED: { label: 'Expédiée', variant: 'default' },
  DELIVERED: { label: 'Livrée', variant: 'default' },
  CANCELLED: { label: 'Annulée', variant: 'destructive' },
  REFUNDED: { label: 'Remboursée', variant: 'destructive' },
}

export function OrdersClient() {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">Mes commandes</h1>
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="border border-border rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="font-semibold">{order.id}</h3>
                <p className="text-sm text-muted-foreground">
                  {new Date(order.date).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <Badge variant={statusLabels[order.status].variant}>
                {statusLabels[order.status].label}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {order.items} article{order.items > 1 ? 's' : ''}
              </span>
              <span className="font-semibold">{order.total.toFixed(2)} €</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function OrdersPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <OrdersClient />
    </div>
  )
}
