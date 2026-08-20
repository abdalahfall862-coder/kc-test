import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
  const isAuthenticated = !!token

  const adminPaths = ['/dashboard', '/produits', '/commandes', '/clients', '/parametres']
  const isAdminPath = adminPaths.some(path => request.nextUrl.pathname.startsWith(path))

  const protectedPaths = ['/ordres', '/ordonnances', '/adresses']
  const isProtectedPath = protectedPaths.some(path => request.nextUrl.pathname.startsWith(path))

  if (isAdminPath && !isAuthenticated) {
    return NextResponse.redirect(new URL('/connexion', request.url))
  }

  if (isAdminPath && token?.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/', request.url))
  }

  if (isProtectedPath && !isAuthenticated) {
    return NextResponse.redirect(new URL('/connexion', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/produits/:path*',
    '/commandes/:path*',
    '/clients/:path*',
    '/parametres/:path*',
    '/ordres/:path*',
    '/ordonnances/:path*',
    '/adresses/:path*',
  ],
}
