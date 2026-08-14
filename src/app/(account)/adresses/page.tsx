'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

const addresses = [
  {
    id: '1',
    street: '123 Rue de la Paix',
    city: 'Paris',
    postalCode: '75002',
    country: 'France',
    isDefault: true,
  },
  {
    id: '2',
    street: '456 Avenue des Champs-Élysées',
    city: 'Paris',
    postalCode: '75008',
    country: 'France',
    isDefault: false,
  },
]

export function AddressesClient() {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Mes adresses</h1>
        <Button>Ajouter une adresse</Button>
      </div>
      <div className="space-y-4">
        {addresses.map(address => (
          <div key={address.id} className="border border-border rounded-lg p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium">
                  {address.street}
                </p>
                <p className="text-muted-foreground">
                  {address.postalCode} {address.city}
                </p>
                <p className="text-muted-foreground">{address.country}</p>
                {address.isDefault && (
                  <span className="inline-block mt-2 text-xs bg-muted px-2 py-1 rounded">
                    Adresse par défaut
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Modifier
                </Button>
                {!address.isDefault && (
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                    Supprimer
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function AddressesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <AddressesClient />
    </div>
  )
}
