'use client'

import React from 'react'

interface Filters {
  shape: string[]
  material: string[]
  color: string[]
  price: string[]
}

interface ProductFiltersProps {
  filters: Filters
  onFiltersChange: (filters: Filters) => void
}

const shapes = [
  { value: 'ROUND', label: 'Rond', icon: '○' },
  { value: 'SQUARE', label: 'Carre', icon: '□' },
  { value: 'CAT_EYE', label: 'Chat', icon: '◇' },
  { value: 'RECTANGLE', label: 'Rectangle', icon: '▭' },
  { value: 'OVAL', label: 'Ovale', icon: '⬮' },
  { value: 'AVIATOR', label: 'Aviateur', icon: '▽' },
]

const materials = [
  { value: 'ACETATE', label: 'Acetate' },
  { value: 'METAL', label: 'Metal' },
  { value: 'TITANIUM', label: 'Titane' },
  { value: 'PLASTIC', label: 'Plastique' },
]

const colors = [
  { value: 'NOIR', label: 'Noir', hex: '#1a1a1a' },
  { value: 'MARRON', label: 'Marron', hex: '#8B4513' },
  { value: 'BLEU', label: 'Bleu', hex: '#1e3a5f' },
  { value: 'ROUGE', label: 'Rouge', hex: '#8B0000' },
  { value: 'ARGENT', label: 'Argent', hex: '#C0C0C0' },
  { value: 'OR', label: 'Or', hex: '#c9a96e' },
]

const priceRanges = [
  { value: '0-150', label: 'Moins de 150 €' },
  { value: '150-300', label: '150 € – 300 €' },
  { value: '300-500', label: '300 € – 500 €' },
  { value: '500+', label: 'Plus de 500 €' },
]

export function ProductFilters({ filters, onFiltersChange }: ProductFiltersProps) {
  const [openSections, setOpenSections] = React.useState<Record<string, boolean>>({
    shape: true,
    material: true,
    color: true,
    price: true,
  })

  const toggleArrayFilter = (key: keyof Filters, value: string) => {
    const current = filters[key]
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value]
    onFiltersChange({ ...filters, [key]: updated })
  }

  const activeCount = filters.shape.length + filters.material.length + filters.color.length + filters.price.length

  const clearAll = () => {
    onFiltersChange({ shape: [], material: [], color: [], price: [] })
  }

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const ChevronIcon = ({ open }: { open: boolean }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform duration-300 ease-out ${open ? 'rotate-180' : ''}`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )

  const FilterSection = ({ title, sectionKey, children }: { title: string; sectionKey: string; children: React.ReactNode }) => (
    <div className="border-b border-border">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="flex items-center justify-between w-full py-3.5 text-[13px] font-medium tracking-wide hover:text-gold transition-colors duration-200"
      >
        {title}
        <ChevronIcon open={openSections[sectionKey]} />
      </button>
      <div className="accordion-content" data-open={String(openSections[sectionKey])}>
        <div>
          <div className="pb-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  )

  const pillClass = (active: boolean) =>
    `px-3 py-1.5 text-[11px] font-medium tracking-wide border rounded-full transition-all duration-200 ${
      active
        ? 'bg-primary text-primary-foreground border-primary'
        : 'bg-transparent text-muted-foreground border-border hover:border-foreground/40 hover:text-foreground'
    }`

  return (
    <div className="space-y-0">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-[13px] font-semibold tracking-[0.12em] uppercase">Filtres</h3>
        {activeCount > 0 && (
          <button onClick={clearAll} className="text-[11px] text-gold hover:text-gold-dark transition-colors duration-200 tracking-wide">
            Tout effacer ({activeCount})
          </button>
        )}
      </div>

      {activeCount > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {[...filters.shape, ...filters.material, ...filters.color, ...filters.price].map(filter => (
            <span
              key={filter}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary/5 text-primary text-[10px] tracking-wide rounded-full"
            >
              {filter}
              <button
                onClick={() => {
                  const key = filters.shape.includes(filter) ? 'shape'
                    : filters.material.includes(filter) ? 'material'
                    : filters.color.includes(filter) ? 'color' : 'price'
                  toggleArrayFilter(key as keyof Filters, filter)
                }}
                className="ml-0.5 hover:text-gold transition-colors duration-150"
                aria-label={`Retirer ${filter}`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      <FilterSection title="Forme" sectionKey="shape">
        <div className="flex flex-wrap gap-2">
          {shapes.map(shape => (
            <button
              key={shape.value}
              onClick={() => toggleArrayFilter('shape', shape.value)}
              className={`inline-flex items-center gap-1.5 ${pillClass(filters.shape.includes(shape.value))}`}
            >
              <span className="text-[10px] leading-none">{shape.icon}</span>
              {shape.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Materiau" sectionKey="material">
        <div className="flex flex-wrap gap-2">
          {materials.map(material => (
            <button
              key={material.value}
              onClick={() => toggleArrayFilter('material', material.value)}
              className={pillClass(filters.material.includes(material.value))}
            >
              {material.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Couleur" sectionKey="color">
        <div className="flex flex-wrap gap-2.5">
          {colors.map(color => (
            <button
              key={color.value}
              onClick={() => toggleArrayFilter('color', color.value)}
              title={color.label}
              className={`w-7 h-7 rounded-full border-[1.5px] transition-all duration-200 flex items-center justify-center ${
                filters.color.includes(color.value)
                  ? 'border-gold scale-110 ring-[3px] ring-gold/20'
                  : 'border-border hover:border-foreground/50 hover:scale-105'
              }`}
            >
              <span className="w-4 h-4 rounded-full" style={{ backgroundColor: color.hex }} />
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Prix" sectionKey="price">
        <div className="flex flex-wrap gap-2">
          {priceRanges.map(range => (
            <button
              key={range.value}
              onClick={() => toggleArrayFilter('price', range.value)}
              className={pillClass(filters.price.includes(range.value))}
            >
              {range.label}
            </button>
          ))}
        </div>
      </FilterSection>
    </div>
  )
}


