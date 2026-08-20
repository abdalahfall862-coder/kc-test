import { auth } from '@/lib/auth/options'

const ADMIN_EMAIL = 'abdalahfall862@gmail.com'

export async function requireAdmin() {
  const session = await auth()

  if (!session?.user) {
    return { error: 'Non authentifie', status: 401 } as const
  }

  if (session.user.role !== 'ADMIN' && session.user.email !== ADMIN_EMAIL) {
    return { error: 'Acces interdit', status: 403 } as const
  }

  return { user: session.user } as const
}
