'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const prescriptions = [
  {
    id: '1',
    type: 'GLASSES',
    date: '2024-01-15',
    rightEye: { sphere: -2.5, cylinder: -0.5, axis: 90 },
    leftEye: { sphere: -2.25, cylinder: -0.75, axis: 85 },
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
                  {new Date(prescription.date).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-medium mb-2">Œil droit</h4>
                <p className="text-muted-foreground">
                  Sphère: {prescription.rightEye.sphere}<br />
                  Cylindre: {prescription.rightEye.cylinder}<br />
                  Axe: {prescription.rightEye.axis}°
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Œil gauche</h4>
                <p className="text-muted-foreground">
                  Sphère: {prescription.leftEye.sphere}<br />
                  Cylindre: {prescription.leftEye.cylinder}<br />
                  Axe: {prescription.leftEye.axis}°
                </p>
              </div>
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
