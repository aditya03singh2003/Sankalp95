import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { connectToDatabase } from '@/lib/db'
import Student from '@/models/Student'
import Marks from '@/models/Marks'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectToDatabase()

    const student = await Student.findOne({ userId: session.user.id })
    if (!student) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 })
    }

    const { searchParams } = new URL(req.url)
    const subject = searchParams.get('subject')
    const testName = searchParams.get('test')

    const query: any = { studentId: student._id }
    if (subject) query.subject = subject
    if (testName) query.testName = testName

    const marks = await Marks.find(query)
      .sort({ date: -1 })
      .lean()

    // Group by subject
    const bySubject: Record<string, any[]> = {}
    marks.forEach(m => {
      if (!bySubject[m.subject]) bySubject[m.subject] = []
      bySubject[m.subject].push(m)
    })

    // Calculate overall stats
    const totalMarks = marks.reduce((sum, m) => sum + m.marks, 0)
    const totalPossible = marks.reduce((sum, m) => sum + m.totalMarks, 0)
    const overallPercentage = totalPossible > 0 ? Math.round((totalMarks / totalPossible) * 100) : 0

    return NextResponse.json({
      success: true,
      marks,
      bySubject,
      stats: { totalMarks, totalPossible, overallPercentage, totalTests: marks.length },
    })
  } catch (error: any) {
    console.error('Error fetching marks:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
