import { NextRequest } from 'next/server'
import {
  withAuth,
  successResponse,
  errorResponse,
  parseBody,
} from '@/lib/api-utils'
import { Feedback, Student } from '@/models'

// GET /api/student/feedback - Get feedback for student
export const GET = withAuth(async (req: NextRequest, session) => {
  const student = await Student.findOne({ userId: session.user.id })
  if (!student) {
    return errorResponse('Student profile not found')
  }

  const feedback = await Feedback.find({ studentId: student._id })
    .populate('givenBy', 'name')
    .sort({ createdAt: -1 })

  return successResponse(feedback)
}, ['student'])

// POST /api/student/feedback - Submit feedback (student to teacher/admin)
export const POST = withAuth(async (req, session) => {
  const body = await parseBody<{
    message: string
    type?: 'general' | 'academic' | 'behavior' | 'attendance'
  }>(req)

  if (!body?.message) {
    return errorResponse('Message is required')
  }

  const student = await Student.findOne({ userId: session.user.id })
  if (!student) {
    return errorResponse('Student profile not found')
  }

  const feedback = await Feedback.create({
    studentId: student._id,
    message: body.message,
    type: body.type || 'general',
    givenBy: session.user.id,
  })

  return successResponse(feedback, 201)
}, ['student'])
