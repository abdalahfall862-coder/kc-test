'use client'

import { useState, useEffect } from 'react'

interface Stats {
  totalProducts: number
  totalUsers: number
  totalOrders: number
  totalRevenue: number
  activeProducts: number
  outOfStock: number
  recentOrders: {
    id: string
    total: number
    status: string
    createdAt: string
    user: { name: string | null; email: string }
    items: { quantity: number }[]
  }[]
}

const statusLabels: Record<string, string> = {
  PENDING: 'En attente',
  CONFIRMED: 'Confirme',
  PROCESSING: 'En cours',
  SHIPPED: 'Expédie',
  DELIVERED: 'Livree',
  CANCELLED: 'Annulee',
  REFUNDED: 'Remboursee',
}

const statusColors: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-700 border border-amber-200',
  CONFIRMED: 'bg-blue-50 text-blue-700 border border-blue-200',
  PROCESSING: 'bg-violet-50 text-violet-700 border border-violet-200',
  SHIPPED: 'bg-sky-50 text-sky-700 border border-sky-200',
  DELIVERED: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  CANCELLED: 'bg-red-50 text-red-700 border border-red-200',
  REFUNDED: 'bg-gray-50 text-gray-600 border border-gray-200',
}

export function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(r => {
        if (!r.ok) throw new Error(`Erreur ${r.status}`)
        return r.json()
      })
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-border p-5 animate-pulse">
              <div className="h-3 w-20 bg-muted rounded mb-3" />
              <div className="h-7 w-28 bg-muted rounded" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!stats) return null

  const cards = [
    { label: 'Revenu total', value: `${stats.totalRevenue.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €`, icon: '€' },
    { label: 'Commandes', value: stats.totalOrders.toString(), icon: '#' },
    { label: 'Clients', value: stats.totalUsers.toString(), icon: '@' },
    { label: 'Produits actifs', value: stats.activeProducts.toString(), icon: '●' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Tableau de bord</h1>
        <p className="text-sm text-muted-foreground mt-1">Vue d&apos;ensemble de votre boutique</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(card => (
          <div key={card.label} className="bg-white rounded-xl border border-border p-5 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-muted-foreground tracking-wide uppercase">{card.label}</p>
              <span className="text-gold text-sm">{card.icon}</span>
            </div>
            <p className="text-2xl font-semibold tracking-tight">{card.value}</p>
          </div>
        ))}
      </div>

      {stats.outOfStock > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
          <span className="text-amber-600 text-lg">!</span>
          <p className="text-sm text-amber-800">
            <strong>{stats.outOfStock} produit{stats.outOfStock > 1 ? 's' : ''}</strong> en rupture de stock
          </p>
        </div>
      )}

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="text-sm font-semibold tracking-wide uppercase">Commandes recentes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Commande</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Client</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Articles</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Date</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Montant</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {stats.recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-muted-foreground">
                    Aucune commande pour le moment
                  </td>
                </tr>
              ) : (
                stats.recentOrders.map(order => (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-3.5 text-sm font-mono text-muted-foreground">{order.id.slice(0, 8)}...</td>
                    <td className="px-5 py-3.5">
                      <p className="text-sm font-medium">{order.user.name || 'Anonyme'}</p>
                      <p className="text-xs text-muted-foreground">{order.user.email}</p>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-muted-foreground">
                      {order.items.reduce((s, i) => s + i.quantity, 0)} article{order.items.length > 1 ? 's' : ''}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-medium tabular-nums">
                      {order.total.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase ${statusColors[order.status] || 'bg-gray-50 text-gray-600'}`}>
                        {statusLabels[order.status] || order.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
