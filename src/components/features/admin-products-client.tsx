'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const products = [
  {
    id: '1',
    name: 'Lunettes Classique',
    brand: 'Ray-Ban',
    category: 'Lunettes de vue',
    price: 145.00,
    stock: 24,
    status: 'ACTIVE',
  },
  {
    id: '2',
    name: 'Aviateur Rétro',
    brand: 'Oakley',
    category: 'Lunettes de soleil',
    price: 210.00,
    stock: 12,
    status: 'ACTIVE',
  },
  {
    id: '3',
    name: 'Monture Carrée',
    brand: 'Gucci',
    category: 'Lunettes de vue',
    price: 320.00,
    stock: 0,
    status: 'OUT_OF_STOCK',
  },
]

export function AdminProductsClient() {
  const [isLoading, setIsLoading] = useState(false)
  const [search, setSearch] = useState('')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Produits</h1>
        <Button>Ajouter un produit</Button>
      </div>
      <div className="flex gap-4">
        <Input
          placeholder="Rechercher un produit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
      </div>
      <div className="border border-border rounded-lg">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Produit</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Catégorie</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Prix</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Stock</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Statut</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{product.category}</td>
                  <td className="px-6 py-4 text-sm">{product.price.toFixed(2)} €</td>
                  <td className="px-6 py-4 text-sm">{product.stock}</td>
                  <td className="px-6 py-4">
                    <Badge variant={product.status === 'ACTIVE' ? 'default' : 'destructive'}>
                      {product.status === 'ACTIVE' ? 'Actif' : 'Rupture'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm">Modifier</Button>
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
