'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const clients = [
  { id: '1', name: 'Jean Dupont', email: 'jean@exemple.com', orders: 12, spent: 1245.00, joined: '2023-05-15' },
  { id: '2', name: 'Marie Martin', email: 'marie@exemple.com', orders: 8, spent: 890.00, joined: '2023-08-22' },
  { id: '3', name: 'Pierre Bernard', email: 'pierre@exemple.com', orders: 3, spent: 450.00, joined: '2024-01-10' },
  { id: '4', name: 'Sophie Petit', email: 'sophie@exemple.com', orders: 5, spent: 720.00, joined: '2023-11-03' },
]

export function AdminClientsClient() {
  const [search, setSearch] = useState('')

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Clients</h1>
      <Input
        placeholder="Rechercher un client..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm"
      />
      <div className="border border-border rounded-lg">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Client</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Commandes</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Dépensé</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Inscription</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {clients.map(client => (
                <tr key={client.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{client.name}</p>
                      <p className="text-sm text-muted-foreground">{client.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{client.orders}</td>
                  <td className="px-6 py-4 text-sm">{client.spent.toFixed(2)} €</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(client.joined).toLocaleDateString('fr-FR')}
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
