import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { connectToDatabase } from '@/lib/db'
import type { UserRole } from '@/models/User'

// Standard API response helpers
export function successResponse<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status })
}

export function errorResponse(message: string, status = 400) {
  return NextResponse.json({ success: false, error: message }, { status })
}

export function unauthorizedResponse(message = 'Unauthorized') {
  return NextResponse.json({ success: false, error: message }, { status: 401 })
}

export function forbiddenResponse(message = 'Forbidden') {
  return NextResponse.json({ success: false, error: message }, { status: 403 })
}

export function notFoundResponse(message = 'Not found') {
  return NextResponse.json({ success: false, error: message }, { status: 404 })
}

// Auth helper for API routes
export async function getAuthSession() {
  return await getServerSession(authOptions)
}

// Wrapper for protected API routes
export function withAuth<T = unknown>(
  handler: (req: Request, session: any, context?: T) => Promise<NextResponse>,
  allowedRoles?: UserRole[]
) {
  return async (req: Request, context?: T) => {
    try {
      await connectToDatabase()
      
      const session = await getAuthSession()
      
      if (!session?.user) {
        return unauthorizedResponse()
      }

      if (allowedRoles && !allowedRoles.includes(session.user.role as UserRole)) {
        return forbiddenResponse('Insufficient permissions')
      }

      return await handler(req, session, context)
    } catch (error: any) {
      console.error('API Error:', error)
      return errorResponse(error.message || 'Internal server error', 500)
    }
  }
}

// Parse request body safely
export async function parseBody<T>(req: Request): Promise<T | null> {
  try {
    return await req.json()
  } catch {
    return null
  }
}

// Pagination helper
export function getPagination(searchParams: URLSearchParams) {
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
  const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '10')))
  const skip = (page - 1) * limit
  
  return { page, limit, skip }
}

// Build pagination response
export function paginatedResponse<T>(
  data: T[],
  total: number,
  page: number,
  limit: number
) {
  return successResponse({
    items: data,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total,
    },
  })
}
