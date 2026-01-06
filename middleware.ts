import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

// Route configuration
const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/contact',
  '/fee-details',
  '/lectures',
  '/courses',
  '/t-shirts',
  '/login',
  '/register',
  '/forgot-password',
  '/unauthorized',
]

const PUBLIC_API_ROUTES = [
  '/api/auth',
  '/api/register',
  '/api/email',
  '/api/webhook',
  '/api/seed',
  '/api/health',
]

// Role-based route access (new structure)
const ROLE_ROUTES: Record<string, string[]> = {
  admin: ['/admin', '/api/admin', '/dashboard/admin'],
  teacher: ['/teacher', '/api/teacher', '/dashboard/teacher'],
  student: ['/student', '/api/student', '/dashboard/student'],
  parent: ['/parent', '/api/parent', '/dashboard/parent'],
}

// Shared routes accessible by multiple roles
const SHARED_ROUTES = [
  '/dashboard/profile',
  '/dashboard/schedule',
  '/dashboard/attendance',
  '/api/profile',
  '/api/schedule',
]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip static files and Next.js internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  // Check if public route
  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  )

  // Check if public API route
  const isPublicApiRoute = PUBLIC_API_ROUTES.some((route) =>
    pathname.startsWith(route)
  )

  if (isPublicRoute || isPublicApiRoute) {
    return NextResponse.next()
  }

  // Get auth token
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  })

  // Redirect to login if no token and accessing protected route
  if (!token) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const url = new URL('/login', request.url)
    url.searchParams.set('callbackUrl', encodeURI(pathname))
    return NextResponse.redirect(url)
  }

  const userRole = token.role as string

  // Handle /dashboard redirect based on role (redirect to new structure)
  if (pathname === '/dashboard') {
    const roleRedirects: Record<string, string> = {
      admin: '/admin/dashboard',
      teacher: '/teacher/dashboard',
      student: '/student/dashboard',
      parent: '/parent/dashboard',
    }
    const redirectPath = roleRedirects[userRole] || '/student/dashboard'
    return NextResponse.redirect(new URL(redirectPath, request.url))
  }

  // Also handle old dashboard routes
  if (pathname.startsWith('/dashboard/admin')) {
    return NextResponse.redirect(new URL(pathname.replace('/dashboard/admin', '/admin'), request.url))
  }
  if (pathname.startsWith('/dashboard/teacher')) {
    return NextResponse.redirect(new URL(pathname.replace('/dashboard/teacher', '/teacher'), request.url))
  }
  if (pathname.startsWith('/dashboard/student')) {
    return NextResponse.redirect(new URL(pathname.replace('/dashboard/student', '/student'), request.url))
  }

  // Check shared routes first
  const isSharedRoute = SHARED_ROUTES.some((route) =>
    pathname.startsWith(route)
  )
  if (isSharedRoute) {
    return NextResponse.next()
  }

  // Role-based access control
  const allowedRoutes = ROLE_ROUTES[userRole] || []
  const hasAccess = allowedRoutes.some((route) => pathname.startsWith(route))

  // Admin has access to all routes
  if (userRole === 'admin') {
    return NextResponse.next()
  }

  if (!hasAccess && pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/unauthorized', request.url))
  }

  if (!hasAccess && pathname.startsWith('/api/')) {
    return NextResponse.json(
      { error: 'Forbidden: Insufficient permissions' },
      { status: 403 }
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.svg$|.*\\.jpg$).*)'],
}
