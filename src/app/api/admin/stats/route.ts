import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireAdmin } from '@/lib/admin'

export async function GET() {
  const admin = await requireAdmin()
  if ('error' in admin) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  try {
    const [totalProducts, totalUsers, totalOrders, revenueResult, recentOrders, activeProducts, outOfStock] = await Promise.all([
      db.product.count(),
      db.user.count(),
      db.order.count(),
      db.order.aggregate({ _sum: { total: true }, where: { status: { not: 'CANCELLED' } } }),
      db.order.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true, email: true } }, items: true },
      }),
      db.product.count({ where: { isActive: true } }),
      db.product.count({ where: { stock: 0 } }),
    ])

    return NextResponse.json({
      totalProducts,
      totalUsers,
      totalOrders,
      totalRevenue: revenueResult._sum.total || 0,
      recentOrders,
      activeProducts,
      outOfStock,
    })
  } catch (error) {
    console.error('Error fetching admin stats:', error)
    return NextResponse.json({ error: 'Erreur lors du chargement des statistiques' }, { status: 500 })
  }
}
