import { NextRequest } from 'next/server'
import {
  withAuth,
  successResponse,
  errorResponse,
  parseBody,
} from '@/lib/api-utils'
import { TeacherAttendance } from '@/models'

// POST /api/admin/attendance/teacher - Mark teacher attendance
export const POST = withAuth(async (req, session) => {
  const body = await parseBody<{
    teacherId: string
    date: string
    status: 'present' | 'absent' | 'leave'
    notes?: string
  }>(req)

  if (!body) {
    return errorResponse('Invalid request body')
  }

  const { teacherId, date, status, notes } = body

  if (!teacherId || !date || !status) {
    return errorResponse('Missing required fields')
  }

  const attendanceDate = new Date(date)
  attendanceDate.setHours(0, 0, 0, 0)

  // Upsert attendance record
  const attendance = await TeacherAttendance.findOneAndUpdate(
    { teacherId, date: attendanceDate },
    {
      teacherId,
      date: attendanceDate,
      status,
      notes,
      markedBy: session.user.id,
    },
    { upsert: true, new: true }
  )

  return successResponse(attendance)
}, ['admin'])

// GET /api/admin/attendance/teacher - Get teacher attendance
export const GET = withAuth(async (req: NextRequest) => {
  const { searchParams } = new URL(req.url)
  const teacherId = searchParams.get('teacherId')
  const startDate = searchParams.get('startDate')
  const endDate = searchParams.get('endDate')

  const query: Record<string, any> = {}
  
  if (teacherId) query.teacherId = teacherId
  
  if (startDate || endDate) {
    query.date = {}
    if (startDate) query.date.$gte = new Date(startDate)
    if (endDate) query.date.$lte = new Date(endDate)
  }

  const attendance = await TeacherAttendance.find(query)
    .populate('teacherId')
    .sort({ date: -1 })

  return successResponse(attendance)
}, ['admin'])
