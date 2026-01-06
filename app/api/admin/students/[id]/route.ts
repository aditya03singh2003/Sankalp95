import { NextRequest } from 'next/server'
import {
  withAuth,
  successResponse,
  errorResponse,
  notFoundResponse,
  parseBody,
} from '@/lib/api-utils'
import { User, Student } from '@/models'

type Params = { params: Promise<{ id: string }> }

// GET /api/admin/students/[id] - Get single student
export const GET = withAuth(async (req: NextRequest, session, { params }: Params) => {
  const { id } = await params
  
  const student = await Student.findById(id)
    .populate('userId', 'name email profileImage isActive')
    .populate('classId', 'name')

  if (!student) {
    return notFoundResponse('Student not found')
  }

  return successResponse(student)
}, ['admin'])

// PATCH /api/admin/students/[id] - Update student
export const PATCH = withAuth(async (req: NextRequest, session, { params }: Params) => {
  const { id } = await params
  const body = await parseBody<Partial<{
    name: string
    email: string
    classId: string
    rollNumber: number
    subjects: string[]
    parentName: string
    parentContact: string
    feeStatus: string
  }>>(req)

  if (!body) {
    return errorResponse('Invalid request body')
  }

  const student = await Student.findById(id)
  if (!student) {
    return notFoundResponse('Student not found')
  }

  // Update user fields if provided
  if (body.name || body.email) {
    await User.findByIdAndUpdate(student.userId, {
      ...(body.name && { name: body.name }),
      ...(body.email && { email: body.email }),
    })
  }

  // Update student fields
  const { name, email, ...studentFields } = body
  const updatedStudent = await Student.findByIdAndUpdate(
    id,
    studentFields,
    { new: true }
  ).populate('userId', 'name email profileImage')

  return successResponse(updatedStudent)
}, ['admin'])

// DELETE /api/admin/students/[id] - Delete student
export const DELETE = withAuth(async (req: NextRequest, session, { params }: Params) => {
  const { id } = await params
  
  const student = await Student.findById(id)
  if (!student) {
    return notFoundResponse('Student not found')
  }

  // Delete student and associated user
  await Promise.all([
    Student.findByIdAndDelete(id),
    User.findByIdAndDelete(student.userId),
  ])

  return successResponse({ message: 'Student deleted successfully' })
}, ['admin'])

// Wrapper to pass params
export { GET, PATCH, DELETE }
