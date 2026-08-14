'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils/cn'

const shapes = [
  { value: 'ROUND', label: 'Rond' },
  { value: 'SQUARE', label: 'Carré' },
  { value: 'CAT_EYE', label: 'Chat' },
  { value: 'RECTANGLE', label: 'Rectangle' },
  { value: 'OVAL', label: 'Ovale' },
  { value: 'AVIATOR', label: 'Aviateur' },
]

const materials = [
  { value: 'ACETATE', label: 'Acétate' },
  { value: 'METAL', label: 'Métal' },
  { value: 'TITANIUM', label: 'Titane' },
  { value: 'PLASTIC', label: 'Plastique' },
]

const colors = [
  { value: 'NOIR', label: 'Noir' },
  { value: 'MARRON', label: 'Marron' },
  { value: 'BLEU', label: 'Bleu' },
  { value: 'ROUGE', label: 'Rouge' },
  { value: 'ARGENT', label: 'Argent' },
  { value: 'OR', label: 'Or' },
]

export function ProductFilters() {
  const [selectedShape, setSelectedShape] = useState<string[]>([])
  const [selectedMaterial, setSelectedMaterial] = useState<string[]>([])
  const [selectedColor, setSelectedColor] = useState<string[]>([])

  const toggleFilter = (value: string, selected: string[], setSelected: (values: string[]) => void) => {
    if (selected.includes(value)) {
      setSelected(selected.filter(v => v !== value))
    } else {
      setSelected([...selected, value])
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-3">Forme</h3>
        <div className="space-y-2">
          {shapes.map(shape => (
            <label key={shape.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedShape.includes(shape.value)}
                onChange={() => toggleFilter(shape.value, selectedShape, setSelectedShape)}
                className="rounded border-border"
              />
              <span className="text-sm">{shape.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Matériau</h3>
        <div className="space-y-2">
          {materials.map(material => (
            <label key={material.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedMaterial.includes(material.value)}
                onChange={() => toggleFilter(material.value, selectedMaterial, setSelectedMaterial)}
                className="rounded border-border"
              />
              <span className="text-sm">{material.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Couleur</h3>
        <div className="space-y-2">
          {colors.map(color => (
            <label key={color.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedColor.includes(color.value)}
                onChange={() => toggleFilter(color.value, selectedColor, setSelectedColor)}
                className="rounded border-border"
              />
              <span className="text-sm">{color.label}</span>
            </label>
          ))}
        </div>
      </div>

      <Button variant="outline" className="w-full" onClick={() => {
        setSelectedShape([])
        setSelectedMaterial([])
        setSelectedColor([])
      }}>
        Réinitialiser les filtres
      </Button>
    </div>
  )
}
