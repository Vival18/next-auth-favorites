import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from './lib/jwt'

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value
  const { pathname } = request.nextUrl

  console.log('Middleware checking:', pathname, 'Token present:', !!token)

  // Public routes that don't require authentication
  const publicRoutes = ['/login', '/register', '/']
  const isPublicRoute = publicRoutes.includes(pathname)
  const isApiRoute = pathname.startsWith('/api/')

  // Allow API routes and public routes
  if (isApiRoute || isPublicRoute) {
    return NextResponse.next()
  }

  // For protected routes, check authentication
  if (!token) {
    console.log('No token, redirecting to login')
    return NextResponse.redirect(new URL('/login', request.url))
  }

  try {
    console.log('Token received:', token.substring(0, 20) + '...')
    const decoded = await verifyToken(token) // Add await here
    console.log('Token decoded successfully:', decoded)
    return NextResponse.next()
  } catch (error) {
    console.log('Token verification failed:', error)
    // Token is invalid
    const response = NextResponse.redirect(new URL('/login', request.url))
    response.cookies.delete('token')
    return response
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}