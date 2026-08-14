'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const prescriptions = [
  {
    id: '1',
    type: 'GLASSES',
    createdAt: '2024-01-15',
    eyePrescriptions: [
      { sphere: -2.5, cylinder: -0.5, axis: 90, side: 'RIGHT' },
      { sphere: -2.25, cylinder: -0.75, axis: 85, side: 'LEFT' },
    ],
  },
]

export function PrescriptionsClient() {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    type: 'GLASSES',
    rightSphere: '',
    rightCylinder: '',
    rightAxis: '',
    leftSphere: '',
    leftCylinder: '',
    leftAxis: '',
    pupillaryDistance: '',
    notes: '',
  })

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Mes ordonnances</h1>
        <Button>Ajouter une ordonnance</Button>
      </div>
      <div className="space-y-6">
        {prescriptions.map(prescription => (
          <div key={prescription.id} className="border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold">
                  {prescription.type === 'GLASSES' ? 'Ordonnance lunettes' : 'Ordonnance lentilles'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {new Date(prescription.createdAt).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 text-sm">
              {prescription.eyePrescriptions.map(eye => (
                <div key={eye.side}>
                  <h4 className="font-medium mb-2">
                    {eye.side === 'RIGHT' ? 'Œil droit' : 'Œil gauche'}
                  </h4>
                  <p className="text-muted-foreground">
                    Sphère: {eye.sphere}<br />
                    Cylindre: {eye.cylinder ?? '-'}<br />
                    Axe: {eye.axis ?? '-'}°
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function PrescriptionsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <PrescriptionsClient />
    </div>
  )
}
