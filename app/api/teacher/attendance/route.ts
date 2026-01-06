import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { connectToDatabase } from '@/lib/db'
import Teacher from '@/models/Teacher'
import Student from '@/models/Student'
import Class from '@/models/Class'
import StudentAttendance from '@/models/StudentAttendance'

// GET - Fetch students for attendance marking
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user.role !== 'teacher' && session.user.role !== 'admin')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectToDatabase()

    const { searchParams } = new URL(req.url)
    const classId = searchParams.get('classId')
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0]
    const subject = searchParams.get('subject')

    if (!classId) {
      // Return list of classes for the teacher
      const teacher = await Teacher.findOne({ userId: session.user.id })
      const classes = await Class.find({}).lean()
      return NextResponse.json({ success: true, classes, teacher })
    }

    // Get students in the class
    const students = await Student.find({ classId })
      .populate('userId', 'name email')
      .lean()

    // Get existing attendance for the date
    const startOfDay = new Date(date)
    startOfDay.setHours(0, 0, 0, 0)
    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)

    const query: any = {
      studentId: { $in: students.map(s => s._id) },
      date: { $gte: startOfDay, $lte: endOfDay },
    }
    if (subject) query.subject = subject

    const existingAttendance = await StudentAttendance.find(query).lean()

    // Map attendance to students
    const studentsWithAttendance = students.map(student => {
      const attendance = existingAttendance.find(
        a => a.studentId.toString() === student._id.toString() && (!subject || a.subject === subject)
      )
      return {
        ...student,
        userName: (student.userId as any)?.name || 'Unknown',
        userEmail: (student.userId as any)?.email,
        attendance: attendance ? { status: attendance.status, id: attendance._id } : null,
      }
    })

    const classInfo = await Class.findById(classId).lean()

    return NextResponse.json({
      success: true,
      students: studentsWithAttendance,
      classInfo,
      date,
      subject,
    })
  } catch (error: any) {
    console.error('Error fetching attendance data:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

// POST - Mark attendance
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user.role !== 'teacher' && session.user.role !== 'admin')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectToDatabase()

    const body = await req.json()
    const { classId, date, subject, attendance } = body
    // attendance: [{ studentId, status }]

    if (!classId || !date || !subject || !attendance || !Array.isArray(attendance)) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const attendanceDate = new Date(date)
    attendanceDate.setHours(0, 0, 0, 0)

    const results = []
    for (const record of attendance) {
      const { studentId, status } = record
      
      // Upsert attendance record
      const result = await StudentAttendance.findOneAndUpdate(
        { studentId, date: attendanceDate, subject },
        {
          studentId,
          date: attendanceDate,
          subject,
          status,
          markedBy: session.user.id,
        },
        { upsert: true, new: true }
      )
      results.push(result)
    }

    return NextResponse.json({
      success: true,
      message: `Attendance marked for ${results.length} students`,
      count: results.length,
    })
  } catch (error: any) {
    console.error('Error marking attendance:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
