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
import { User, Student, Class } from '@/models'

// GET /api/admin/students - List all students
export const GET = withAuth(async (req: NextRequest) => {
  const { searchParams } = new URL(req.url)
  const { page, limit, skip } = getPagination(searchParams)
  
  const classId = searchParams.get('classId')
  const search = searchParams.get('search')
  
  // Build query
  const query: Record<string, any> = {}
  if (classId) query.classId = classId
  
  // Get students with user data
  const [students, total] = await Promise.all([
    Student.find(query)
      .populate('userId', 'name email profileImage isActive')
      .populate('classId', 'name')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    Student.countDocuments(query),
  ])

  return paginatedResponse(students, total, page, limit)
}, ['admin'])

// POST /api/admin/students - Add new student
export const POST = withAuth(async (req) => {
  const body = await parseBody<{
    name: string
    email: string
    password: string
    classId?: string
    admissionNo: string
    rollNumber: number
    subjects?: string[]
    parentName: string
    parentContact: string
  }>(req)

  if (!body) {
    return errorResponse('Invalid request body')
  }

  const { name, email, password, classId, admissionNo, rollNumber, subjects, parentName, parentContact } = body

  // Validate required fields
  if (!name || !email || !password || !admissionNo || !parentName || !parentContact) {
    return errorResponse('Missing required fields')
  }

  // Check if email already exists
  const existingUser = await User.findOne({ email })
  if (existingUser) {
    return errorResponse('Email already registered')
  }

  // Check if admission number exists
  const existingStudent = await Student.findOne({ admissionNo })
  if (existingStudent) {
    return errorResponse('Admission number already exists')
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  // Create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: 'student',
  })

  // Create student profile
  const student = await Student.create({
    userId: user._id,
    classId: classId || undefined,
    admissionNo,
    rollNumber,
    subjects: subjects || [],
    parentName,
    parentContact,
  })

  return successResponse({ user: { id: user._id, name, email }, student }, 201)
}, ['admin'])
