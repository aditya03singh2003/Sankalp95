import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import StudentAttendance from "@/models/StudentAttendance"

export async function GET(request, { params }) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const month = searchParams.get("month")

    await connectToDatabase()

    const studentId = params.id

    if (!studentId) {
      return NextResponse.json({ error: "Student ID is required" }, { status: 400 })
    }

    // Build the query
    const query = { studentId: studentId }

    // If month is specified, filter by that month
    if (month) {
      const [year, monthNum] = month.split("-").map(Number)
      const startDate = new Date(year, monthNum - 1, 1) // Month is 0-indexed in JS Date
      const endDate = new Date(year, monthNum, 0) // Last day of the month

      query.date = {
        $gte: startDate,
        $lte: endDate,
      }
    }

    const attendanceRecords = await StudentAttendance.find(query).sort({ date: -1 })

    return NextResponse.json({
      success: true,
      records: attendanceRecords,
    })
  } catch (error) {
    console.error("Error fetching student attendance:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch attendance records",
        details: error.message,
      },
      { status: 500 },
    )
  }
}
