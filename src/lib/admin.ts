import { auth } from '@/lib/auth/options'

export async function requireAdmin() {
  let session
  try {
    session = await auth()
  } catch (e) {
    console.error('Auth error:', e)
    return { error: 'Erreur d\'authentification', status: 401 } as const
  }

  if (!session?.user) {
    return { error: 'Non authentifie', status: 401 } as const
  }

  if (session.user.role !== 'ADMIN') {
    return { error: 'Acces interdit', status: 403 } as const
  }

  return { user: session.user } as const
}
