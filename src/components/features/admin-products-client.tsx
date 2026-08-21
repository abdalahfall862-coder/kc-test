'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface Product {
  id: string
  name: string
  slug: string
  sku: string
  price: number
  compareAtPrice: number | null
  stock: number
  isActive: boolean
  isFeatured: boolean
  category: { name: string } | null
  brand: { name: string } | null
  images: { url: string }[]
  frames: { shape: string; material: string; color: string }[]
  _count: { reviews: number; orderItems: number }
}

interface Category { id: string; name: string }
interface Brand { id: string; name: string }

const shapes = ['ROUND', 'SQUARE', 'CAT_EYE', 'RECTANGLE', 'OVAL', 'WAYFARER', 'AVIATOR', 'CLUBMASTER']
const materials = ['ACETATE', 'METAL', 'TITANIUM', 'PLASTIC', 'TR90', 'WOOD', 'STAINLESS_STEEL']
const genders = ['MEN', 'WOMEN', 'UNISEX', 'KIDS']

const emptyForm = {
  name: '', description: '', price: '', compareAtPrice: '', sku: '', stock: '0',
  categoryId: '', brandId: '', shape: '', material: '', color: '', colorCode: '', gender: '', isFeatured: false,
}

export function AdminProductsClient() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [categories, setCategories] = useState<Category[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<string | null>(null)

  const fetchProducts = useCallback(() => {
    const params = search ? `?search=${encodeURIComponent(search)}` : ''
    fetch(`/api/admin/products${params}`)
      .then(r => {
        if (!r.ok) throw new Error(`Erreur ${r.status}`)
        return r.json()
      })
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false))
  }, [search])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/categories').then(r => r.ok ? r.json() : []),
      fetch('/api/admin/brands').then(r => r.ok ? r.json() : []),
    ]).then(([cats, brs]) => {
      setCategories(cats)
      setBrands(brs)
    }).catch(() => {})
  }, [])

  const openAdd = () => {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(true)
  }

  const openEdit = (p: Product) => {
    setForm({
      name: p.name,
      description: '',
      price: String(p.price),
      compareAtPrice: p.compareAtPrice ? String(p.compareAtPrice) : '',
      sku: p.sku,
      stock: String(p.stock),
      categoryId: '',
      brandId: '',
      shape: p.frames[0]?.shape || '',
      material: p.frames[0]?.material || '',
      color: p.frames[0]?.color || '',
      colorCode: '',
      gender: '',
      isFeatured: p.isFeatured,
    })
    setEditingId(p.id)
    setShowForm(true)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      if (editingId) {
        await fetch(`/api/admin/products/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
      } else {
        await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
      }
      setShowForm(false)
      fetchProducts()
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce produit definitivement ?')) return
    setDeleting(id)
    try {
      await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
      fetchProducts()
    } finally {
      setDeleting(null)
    }
  }

  const handleToggleActive = async (p: Product) => {
    await fetch(`/api/admin/products/${p.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !p.isActive }),
    })
    fetchProducts()
  }

  const set = (key: string, val: string | boolean) => setForm(f => ({ ...f, [key]: val }))

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-light tracking-tight">Produits</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{products.length} produit{products.length > 1 ? 's' : ''}</p>
        </div>
        <Button onClick={openAdd} className="bg-charcoal hover:bg-charcoal/90 text-white text-[12px] font-semibold tracking-wider uppercase px-5">
          + Ajouter
        </Button>
      </div>

      <div className="flex gap-3">
        <Input
          placeholder="Rechercher par nom ou SKU..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="max-w-sm bg-white"
        />
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Produit</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase hidden sm:table-cell">Categorie</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Prix</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase hidden md:table-cell">Stock</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase hidden lg:table-cell">Ventes</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    <td colSpan={6} className="px-5 py-4"><div className="h-4 bg-muted rounded animate-pulse" /></td>
                  </tr>
                ))
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <p className="text-sm text-muted-foreground mb-3">Aucun produit trouve</p>
                    <Button onClick={openAdd} variant="outline" size="sm">Ajouter un produit</Button>
                  </td>
                </tr>
              ) : (
                products.map(p => (
                  <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        {p.images[0] ? (
                          <div className="w-10 h-10 rounded-lg bg-muted overflow-hidden shrink-0">
                            <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium leading-tight">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.brand?.name || '—'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden sm:table-cell">
                      <span className="text-xs text-muted-foreground">{p.category?.name || '—'}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div>
                        <span className="text-sm font-medium tabular-nums">{p.price.toFixed(2)} €</span>
                        {p.compareAtPrice && (
                          <span className="text-xs text-muted-foreground line-through ml-1.5">{p.compareAtPrice.toFixed(2)} €</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className={`text-sm tabular-nums ${p.stock === 0 ? 'text-red-600 font-medium' : p.stock < 5 ? 'text-amber-600' : 'text-muted-foreground'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      <span className="text-sm text-muted-foreground tabular-nums">{p._count.orderItems}</span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleToggleActive(p)}
                          className={`px-2 py-1 rounded text-[10px] font-semibold tracking-wider uppercase transition-colors ${
                            p.isActive ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                          }`}
                        >
                          {p.isActive ? 'Actif' : 'Inactif'}
                        </button>
                        <button
                          onClick={() => openEdit(p)}
                          className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                          title="Modifier"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          disabled={deleting === p.id}
                          className="p-1.5 rounded-lg hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-600 disabled:opacity-50"
                          title="Supprimer"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product form modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-border flex items-center justify-between rounded-t-2xl z-10">
              <h3 className="text-base font-semibold">{editingId ? 'Modifier le produit' : 'Ajouter un produit'}</h3>
              <button onClick={() => setShowForm(false)} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Nom *</label>
                <Input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Ex: Aviateur Luxe" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">SKU *</label>
                  <Input value={form.sku} onChange={e => set('sku', e.target.value)} placeholder="EX-001" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Stock</label>
                  <Input type="number" value={form.stock} onChange={e => set('stock', e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Prix *</label>
                  <Input type="number" step="0.01" value={form.price} onChange={e => set('price', e.target.value)} placeholder="0.00" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Prix barré</label>
                  <Input type="number" step="0.01" value={form.compareAtPrice} onChange={e => set('compareAtPrice', e.target.value)} placeholder="Optionnel" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Categorie *</label>
                  <select value={form.categoryId} onChange={e => set('categoryId', e.target.value)} className="w-full h-9 px-3 rounded-md border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-ring/30">
                    <option value="">Choisir...</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Marque *</label>
                  <select value={form.brandId} onChange={e => set('brandId', e.target.value)} className="w-full h-9 px-3 rounded-md border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-ring/30">
                    <option value="">Choisir...</option>
                    {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider">Details monture</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-muted-foreground mb-1">Forme</label>
                    <select value={form.shape} onChange={e => set('shape', e.target.value)} className="w-full h-9 px-3 rounded-md border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-ring/30">
                      <option value="">—</option>
                      {shapes.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-muted-foreground mb-1">Materiau</label>
                    <select value={form.material} onChange={e => set('material', e.target.value)} className="w-full h-9 px-3 rounded-md border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-ring/30">
                      <option value="">—</option>
                      {materials.map(m => <option key={m} value={m}>{m.replace('_', ' ')}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <div>
                    <label className="block text-[11px] text-muted-foreground mb-1">Couleur</label>
                    <Input value={form.color} onChange={e => set('color', e.target.value)} placeholder="Ex: Noir" />
                  </div>
                  <div>
                    <label className="block text-[11px] text-muted-foreground mb-1">Genre</label>
                    <select value={form.gender} onChange={e => set('gender', e.target.value)} className="w-full h-9 px-3 rounded-md border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-ring/30">
                      <option value="">—</option>
                      {genders.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input type="checkbox" checked={form.isFeatured} onChange={e => set('isFeatured', e.target.checked)} className="rounded border-input" />
                <span className="text-sm">Produit en vedette</span>
              </label>
            </div>
            <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-border flex justify-end gap-3 rounded-b-2xl">
              <Button variant="outline" onClick={() => setShowForm(false)} size="sm">Annuler</Button>
              <Button onClick={handleSave} disabled={saving || !form.name || !form.price || !form.sku || !form.categoryId || !form.brandId} className="bg-charcoal hover:bg-charcoal/90 text-[12px] font-semibold tracking-wider uppercase" size="sm">
                {saving ? 'Enregistrement...' : editingId ? 'Modifier' : 'Creer'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
