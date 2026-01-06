import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { connectToDatabase } from '@/lib/db'
import Teacher from '@/models/Teacher'
import Student from '@/models/Student'
import Class from '@/models/Class'
import StudentAttendance from '@/models/StudentAttendance'
import Marks from '@/models/Marks'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user.role !== 'teacher' && session.user.role !== 'admin')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectToDatabase()

    const { searchParams } = new URL(req.url)
    const classId = searchParams.get('classId')

    // Get all classes (or filter by teacher's assigned classes)
    const classes = await Class.find({}).lean()

    if (!classId) {
      return NextResponse.json({ success: true, classes })
    }

    // Get students in the class with their stats
    const students = await Student.find({ classId })
      .populate('userId', 'name email profileImage')
      .lean()

    // Get attendance and marks stats for each student
    const studentsWithStats = await Promise.all(
      students.map(async (student) => {
        // Attendance stats (last 30 days)
        const thirtyDaysAgo = new Date()
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
        
        const attendanceRecords = await StudentAttendance.find({
          studentId: student._id,
          date: { $gte: thirtyDaysAgo },
        }).lean()

        const totalAttendance = attendanceRecords.length
        const presentCount = attendanceRecords.filter(a => a.status === 'present').length
        const attendancePercentage = totalAttendance > 0 ? Math.round((presentCount / totalAttendance) * 100) : 0

        // Marks stats
        const marksRecords = await Marks.find({ studentId: student._id }).lean()
        const totalMarks = marksRecords.reduce((sum, m) => sum + m.marks, 0)
        const totalPossible = marksRecords.reduce((sum, m) => sum + m.totalMarks, 0)
        const marksPercentage = totalPossible > 0 ? Math.round((totalMarks / totalPossible) * 100) : 0

        return {
          ...student,
          userName: (student.userId as any)?.name || 'Unknown',
          userEmail: (student.userId as any)?.email,
          stats: {
            attendancePercentage,
            marksPercentage,
            totalTests: marksRecords.length,
          },
        }
      })
    )

    const classInfo = await Class.findById(classId).lean()

    return NextResponse.json({
      success: true,
      students: studentsWithStats,
      classInfo,
      classes,
    })
  } catch (error: any) {
    console.error('Error fetching students:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
