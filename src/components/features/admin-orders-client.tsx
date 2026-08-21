'use client'

import { useState, useEffect, useCallback } from 'react'
import { Input } from '@/components/ui/input'

interface Order {
  id: string
  total: number
  status: string
  createdAt: string
  user: { name: string | null; email: string }
  address: { street: string; city: string; postalCode: string } | null
  items: { id: string; quantity: number; unitPrice: number; product: { name: string } }[]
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

const allStatuses = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED']

export function AdminOrdersClient() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const fetchOrders = useCallback(() => {
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (statusFilter) params.set('status', statusFilter)
    const qs = params.toString()
    fetch(`/api/admin/orders${qs ? `?${qs}` : ''}`)
      .then(r => {
        if (!r.ok) throw new Error(`Erreur ${r.status}`)
        return r.json()
      })
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [search, statusFilter])

  useEffect(() => { fetchOrders() }, [fetchOrders])

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId)
    try {
      await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      fetchOrders()
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Commandes</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{orders.length} commande{orders.length > 1 ? 's' : ''}</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="Rechercher par ID, nom ou email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="max-w-sm bg-white"
        />
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="h-9 px-3 rounded-md border border-input bg-white text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
        >
          <option value="">Tous les statuts</option>
          {allStatuses.map(s => (
            <option key={s} value={s}>{statusLabels[s]}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Commande</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Client</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase hidden sm:table-cell">Articles</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase hidden md:table-cell">Date</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Montant</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    <td colSpan={6} className="px-5 py-4"><div className="h-4 bg-muted rounded animate-pulse" /></td>
                  </tr>
                ))
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center text-sm text-muted-foreground">
                    Aucune commande trouvee
                  </td>
                </tr>
              ) : (
                orders.map(order => (
                  <>
                    <tr
                      key={order.id}
                      className="hover:bg-muted/30 transition-colors cursor-pointer"
                      onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                    >
                      <td className="px-5 py-3.5">
                        <span className="text-sm font-mono text-muted-foreground">{order.id.slice(0, 8)}...</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-medium">{order.user.name || 'Anonyme'}</p>
                        <p className="text-xs text-muted-foreground">{order.user.email}</p>
                      </td>
                      <td className="px-5 py-3.5 hidden sm:table-cell">
                        <span className="text-sm text-muted-foreground">
                          {order.items.reduce((s, i) => s + i.quantity, 0)} article{order.items.length > 1 ? 's' : ''}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 hidden md:table-cell">
                        <span className="text-sm text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm font-medium tabular-nums">
                          {order.total.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <select
                          value={order.status}
                          onChange={e => { e.stopPropagation(); handleStatusChange(order.id, e.target.value) }}
                          disabled={updatingId === order.id}
                          onClick={e => e.stopPropagation()}
                          className={`text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1.5 rounded-full border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring/30 ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}
                        >
                          {allStatuses.map(s => (
                            <option key={s} value={s}>{statusLabels[s]}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                    {expandedId === order.id && (
                      <tr key={`${order.id}-detail`}>
                        <td colSpan={6} className="px-5 py-4 bg-muted/20">
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                              {order.address ? `${order.address.street}, ${order.address.postalCode} ${order.address.city}` : 'Pas d\'adresse'}
                            </div>
                            <div className="space-y-1">
                              {order.items.map(item => (
                                <div key={item.id} className="flex items-center justify-between text-sm">
                                  <span className="text-muted-foreground">{item.product.name} × {item.quantity}</span>
                                  <span className="tabular-nums">{(item.unitPrice * item.quantity).toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
