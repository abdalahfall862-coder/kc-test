'use client'

import { Button } from '@/components/ui/button'

const stats = [
  { label: 'Commandes', value: '1,234', change: '+12%', trend: 'up' as const },
  { label: 'Revenu', value: '45,230 €', change: '+8%', trend: 'up' as const },
  { label: 'Clients', value: '892', change: '+24%', trend: 'up' as const },
  { label: 'Taux de conversion', value: '3.2%', change: '-0.5%', trend: 'down' as const },
]

const recentOrders = [
  { id: 'CMD-2024-001', customer: 'Jean Dupont', total: 289.97, status: 'DELIVERED', date: '2024-01-15' },
  { id: 'CMD-2024-002', customer: 'Marie Martin', total: 145.00, status: 'SHIPPED', date: '2024-01-14' },
  { id: 'CMD-2024-003', customer: 'Pierre Bernard', total: 320.00, status: 'PROCESSING', date: '2024-01-14' },
  { id: 'CMD-2024-004', customer: 'Sophie Petit', total: 210.00, status: 'PENDING', date: '2024-01-13' },
]

export function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Tableau de bord</h1>
        <p className="text-muted-foreground">Vue d'ensemble de votre boutique</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(stat => (
          <div key={stat.label} className="border border-border rounded-lg p-6">
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-2xl font-bold mb-2">{stat.value}</p>
            <span className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {stat.change}
            </span>
            <span className="text-sm text-muted-foreground ml-1">vs mois dernier</span>
          </div>
        ))}
      </div>
      <div className="border border-border rounded-lg">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-semibold">Commandes récentes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Commande</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Client</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Date</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Montant</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Statut</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentOrders.map(order => (
                <tr key={order.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                  <td className="px-6 py-4 text-sm">{order.customer}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(order.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 text-sm">{order.total.toFixed(2)} €</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                      order.status === 'SHIPPED' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'PROCESSING' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm">Voir</Button>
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
