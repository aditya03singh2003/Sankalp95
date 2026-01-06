import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { connectToDatabase } from '@/lib/db'
import Student from '@/models/Student'
import Payment from '@/models/Payment'

export async function GET() {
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

    const payments = await Payment.find({ studentId: student._id })
      .sort({ year: -1, month: -1 })
      .lean()

    const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
    const totalPending = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0)
    const paidCount = payments.filter(p => p.status === 'paid').length
    const pendingCount = payments.filter(p => p.status === 'pending').length

    return NextResponse.json({
      success: true,
      payments,
      stats: { totalPaid, totalPending, paidCount, pendingCount },
      feeStatus: student.feeStatus,
    })
  } catch (error: any) {
    console.error('Error fetching payments:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
