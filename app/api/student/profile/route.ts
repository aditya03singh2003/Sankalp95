import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { connectToDatabase } from '@/lib/db'
import User from '@/models/User'
import Student from '@/models/Student'
import Class from '@/models/Class'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectToDatabase()

    const user = await User.findById(session.user.id).select('-password').lean()
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const student = await Student.findOne({ userId: session.user.id }).lean()
    if (!student) {
      return NextResponse.json({ error: 'Student profile not found' }, { status: 404 })
    }

    let classInfo = null
    if (student.classId) {
      classInfo = await Class.findById(student.classId).lean()
    }

    return NextResponse.json({
      success: true,
      profile: {
        ...user,
        ...student,
        class: classInfo ? `${classInfo.name} - ${classInfo.section}` : 'Not Assigned',
        className: classInfo?.name,
        section: classInfo?.section,
      },
    })
  } catch (error: any) {
    console.error('Error fetching profile:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
