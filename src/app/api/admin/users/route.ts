import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireAdmin } from '@/lib/admin'

export async function GET(request: Request) {
  const admin = await requireAdmin()
  if ('error' in admin) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''

    const users = await db.user.findMany({
      where: search ? {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
        ],
      } : undefined,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        image: true,
        _count: { select: { orders: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    const usersWithSpending = await Promise.all(
      users.map(async (user) => {
        const result = await db.order.aggregate({
          where: { userId: user.id, status: { not: 'CANCELLED' } },
          _sum: { total: true },
        })
        return { ...user, totalSpent: result._sum.total || 0 }
      })
    )

    return NextResponse.json(usersWithSpending)
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json({ error: 'Erreur lors du chargement des utilisateurs' }, { status: 500 })
  }
}
