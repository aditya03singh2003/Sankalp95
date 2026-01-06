import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { connectToDatabase } from '@/lib/db'
import Marks from '@/models/Marks'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user.role !== 'teacher' && session.user.role !== 'admin')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectToDatabase()

    const body = await req.json()
    const { classId, subject, testName, totalMarks, marks } = body
    // marks: [{ studentId, marks }]

    if (!subject || !testName || !totalMarks || !marks || !Array.isArray(marks)) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const results = []
    for (const record of marks) {
      const { studentId, marks: studentMarks } = record
      
      // Upsert marks record
      const result = await Marks.findOneAndUpdate(
        { studentId, subject, testName },
        {
          studentId,
          subject,
          testName,
          marks: studentMarks,
          totalMarks,
          assignedBy: session.user.id,
          date: new Date(),
        },
        { upsert: true, new: true }
      )
      results.push(result)
    }

    return NextResponse.json({
      success: true,
      message: `Marks saved for ${results.length} students`,
      count: results.length,
    })
  } catch (error: any) {
    console.error('Error saving marks:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user.role !== 'teacher' && session.user.role !== 'admin')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectToDatabase()

    const { searchParams } = new URL(req.url)
    const classId = searchParams.get('classId')
    const subject = searchParams.get('subject')
    const testName = searchParams.get('testName')

    const query: any = {}
    if (subject) query.subject = subject
    if (testName) query.testName = testName

    const marks = await Marks.find(query)
      .populate('studentId', 'rollNumber admissionNo')
      .sort({ date: -1 })
      .lean()

    return NextResponse.json({ success: true, marks })
  } catch (error: any) {
    console.error('Error fetching marks:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
