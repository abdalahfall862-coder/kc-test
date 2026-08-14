'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const orders = [
  { id: 'CMD-2024-001', customer: 'Jean Dupont', email: 'jean@exemple.com', total: 289.97, status: 'DELIVERED', date: '2024-01-15' },
  { id: 'CMD-2024-002', customer: 'Marie Martin', email: 'marie@exemple.com', total: 145.00, status: 'SHIPPED', date: '2024-01-14' },
  { id: 'CMD-2024-003', customer: 'Pierre Bernard', email: 'pierre@exemple.com', total: 320.00, status: 'PROCESSING', date: '2024-01-14' },
  { id: 'CMD-2024-004', customer: 'Sophie Petit', email: 'sophie@exemple.com', total: 210.00, status: 'PENDING', date: '2024-01-13' },
]

export function AdminOrdersClient() {
  const [search, setSearch] = useState('')

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Commandes</h1>
      <Input
        placeholder="Rechercher une commande..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm"
      />
      <div className="border border-border rounded-lg">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Commande</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Client</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Date</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Montant</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Statut</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(order.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 text-sm">{order.total.toFixed(2)} €</td>
                  <td className="px-6 py-4">
                    <Badge variant={
                      order.status === 'DELIVERED' ? 'default' :
                      order.status === 'SHIPPED' ? 'default' :
                      order.status === 'PROCESSING' ? 'secondary' :
                      order.status === 'PENDING' ? 'outline' :
                      'destructive'
                    }>
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm">Voir</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
