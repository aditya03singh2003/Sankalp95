import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { connectToDatabase } from '@/lib/db'
import Student from '@/models/Student'
import StudentAttendance from '@/models/StudentAttendance'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectToDatabase()

    // Get student profile
    const student = await Student.findOne({ userId: session.user.id })
    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    const { searchParams } = new URL(req.url)
    const month = searchParams.get('month') // Format: 2024-01
    const subject = searchParams.get('subject')

    // Build query
    const query: any = { studentId: student._id }
    
    if (month) {
      const [year, monthNum] = month.split('-').map(Number)
      const startDate = new Date(year, monthNum - 1, 1)
      const endDate = new Date(year, monthNum, 0, 23, 59, 59)
      query.date = { $gte: startDate, $lte: endDate }
    }
    
    if (subject) {
      query.subject = subject
    }

    const attendance = await StudentAttendance.find(query)
      .sort({ date: -1 })
      .lean()

    // Calculate stats
    const total = attendance.length
    const present = attendance.filter(a => a.status === 'present').length
    const absent = attendance.filter(a => a.status === 'absent').length
    const leave = attendance.filter(a => a.status === 'leave').length
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0

    return NextResponse.json({
      success: true,
      attendance,
      stats: { total, present, absent, leave, percentage },
      student: { name: student.admissionNo, classId: student.classId },
    })
  } catch (error: any) {
    console.error('Error fetching attendance:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
