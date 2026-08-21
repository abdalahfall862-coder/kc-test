'use client'

import { useState, useEffect, useCallback } from 'react'
import { Input } from '@/components/ui/input'

interface User {
  id: string
  name: string | null
  email: string
  role: string
  createdAt: string
  image: string | null
  totalSpent: number
  _count: { orders: number }
}

const roleLabels: Record<string, string> = {
  CUSTOMER: 'Client',
  ADMIN: 'Admin',
  STAFF: 'Staff',
}

const roleColors: Record<string, string> = {
  CUSTOMER: 'bg-gray-100 text-gray-600',
  ADMIN: 'bg-gold/10 text-gold font-semibold',
  STAFF: 'bg-blue-50 text-blue-600',
}

export function AdminClientsClient() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [processingId, setProcessingId] = useState<string | null>(null)

  const fetchUsers = useCallback(() => {
    const params = search ? `?search=${encodeURIComponent(search)}` : ''
    fetch(`/api/admin/users${params}`)
      .then(r => {
        if (!r.ok) throw new Error(`Erreur ${r.status}`)
        return r.json()
      })
      .then(setUsers)
      .catch(() => setUsers([]))
      .finally(() => setLoading(false))
  }, [search])

  useEffect(() => { fetchUsers() }, [fetchUsers])

  const handleRoleChange = async (user: User, newRole: string) => {
    if (!confirm(`Changer le role de ${user.email} en ${roleLabels[newRole]} ?`)) return
    setProcessingId(user.id)
    try {
      await fetch(`/api/admin/users/${user.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole }),
      })
      fetchUsers()
    } finally {
      setProcessingId(null)
    }
  }

  const handleDelete = async (user: User) => {
    if (!confirm(`Supprimer definitivement ${user.email} ? Cette action est irreversible.`)) return
    setProcessingId(user.id)
    try {
      const res = await fetch(`/api/admin/users/${user.id}`, { method: 'DELETE' })
      const data = await res.json()
      if (!res.ok) {
        alert(data.error || 'Erreur lors de la suppression')
      }
      fetchUsers()
    } finally {
      setProcessingId(null)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Clients</h1>
        <p className="text-sm text-muted-foreground mt-0.5">{users.length} utilisateur{users.length > 1 ? 's' : ''}</p>
      </div>

      <Input
        placeholder="Rechercher par nom ou email..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="max-w-sm bg-white"
      />

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase">Client</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase hidden sm:table-cell">Role</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase hidden md:table-cell">Commandes</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase hidden md:table-cell">Depense</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-muted-foreground tracking-wider uppercase hidden lg:table-cell">Inscription</th>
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
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center text-sm text-muted-foreground">
                    Aucun utilisateur trouve
                  </td>
                </tr>
              ) : (
                users.map(user => (
                  <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-charcoal/5 flex items-center justify-center shrink-0">
                          <span className="text-xs font-semibold text-charcoal/60">
                            {(user.name || user.email).charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium leading-tight">{user.name || 'Sans nom'}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden sm:table-cell">
                      <select
                        value={user.role}
                        onChange={e => handleRoleChange(user, e.target.value)}
                        disabled={processingId === user.id}
                        className={`text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1.5 rounded-full border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring/30 ${roleColors[user.role] || 'bg-gray-100 text-gray-600'}`}
                      >
                        <option value="CUSTOMER">Client</option>
                        <option value="STAFF">Staff</option>
                        <option value="ADMIN">Admin</option>
                      </select>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="text-sm tabular-nums">{user._count.orders}</span>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="text-sm font-medium tabular-nums">{user.totalSpent.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} €</span>
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      <span className="text-sm text-muted-foreground">{new Date(user.createdAt).toLocaleDateString('fr-FR')}</span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => handleDelete(user)}
                        disabled={processingId === user.id || user.role === 'ADMIN'}
                        className="p-1.5 rounded-lg hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-600 disabled:opacity-30 disabled:cursor-not-allowed"
                        title="Supprimer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                      </button>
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
