import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import {
  withAuth,
  successResponse,
  errorResponse,
  parseBody,
  getPagination,
  paginatedResponse,
} from '@/lib/api-utils'
import { User, Teacher } from '@/models'

// GET /api/admin/teachers - List all teachers
export const GET = withAuth(async (req: NextRequest) => {
  const { searchParams } = new URL(req.url)
  const { page, limit, skip } = getPagination(searchParams)
  
  const isActive = searchParams.get('isActive')
  
  const query: Record<string, any> = {}
  if (isActive !== null) query.isActive = isActive === 'true'

  const [teachers, total] = await Promise.all([
    Teacher.find(query)
      .populate('userId', 'name email profileImage isActive')
      .populate('classId', 'name')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    Teacher.countDocuments(query),
  ])

  return paginatedResponse(teachers, total, page, limit)
}, ['admin'])

// POST /api/admin/teachers - Add new teacher
export const POST = withAuth(async (req) => {
  const body = await parseBody<{
    name: string
    email: string
    password: string
    employeeId: string
    contactNumber: string
    classId?: string
    subjects?: string[]
    qualification?: string
    specialization?: string
    salary?: number
  }>(req)

  if (!body) {
    return errorResponse('Invalid request body')
  }

  const { name, email, password, employeeId, contactNumber, ...rest } = body

  if (!name || !email || !password || !employeeId || !contactNumber) {
    return errorResponse('Missing required fields')
  }

  // Check existing
  const [existingUser, existingTeacher] = await Promise.all([
    User.findOne({ email }),
    Teacher.findOne({ employeeId }),
  ])

  if (existingUser) return errorResponse('Email already registered')
  if (existingTeacher) return errorResponse('Employee ID already exists')

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: 'teacher',
  })

  const teacher = await Teacher.create({
    userId: user._id,
    employeeId,
    contactNumber,
    ...rest,
  })

  return successResponse({ user: { id: user._id, name, email }, teacher }, 201)
}, ['admin'])
