import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireAdmin } from '@/lib/admin'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin()
  if ('error' in admin) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  const { id } = await params

  try {
    const body = await request.json()
    const { role } = body

    if (!role || !['CUSTOMER', 'ADMIN', 'STAFF'].includes(role)) {
      return NextResponse.json({ error: 'Role invalide' }, { status: 400 })
    }

    const user = await db.user.update({
      where: { id },
      data: { role },
      select: { id: true, name: true, email: true, role: true },
    })

    return NextResponse.json(user)
  } catch (error) {
    console.error('Error updating user role:', error)
    return NextResponse.json({ error: 'Erreur lors de la mise a jour' }, { status: 500 })
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin()
  if ('error' in admin) {
    return NextResponse.json({ error: admin.error }, { status: admin.status })
  }

  const { id } = await params

  try {
    const targetUser = await db.user.findUnique({ where: { id }, select: { id: true, role: true } })
    if (!targetUser) {
      return NextResponse.json({ error: 'Utilisateur non trouve' }, { status: 404 })
    }

    if (targetUser.id === admin.user.id) {
      return NextResponse.json({ error: 'Impossible de supprimer votre propre compte' }, { status: 403 })
    }

    if (targetUser.role === 'ADMIN') {
      return NextResponse.json({ error: 'Impossible de supprimer un administrateur' }, { status: 403 })
    }

    await db.user.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting user:', error)
    return NextResponse.json({ error: 'Erreur lors de la suppression' }, { status: 500 })
  }
}
