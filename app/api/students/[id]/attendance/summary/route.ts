import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase()

    const id = params.id

    if (!id) {
      return NextResponse.json({ error: "Student ID is required" }, { status: 400 })
    }

    const db = (await connectToDatabase()).db
    const attendanceCollection = db.collection("studentAttendance")

    // Count present, absent, and leave records
    const presentCount = await attendanceCollection.countDocuments({
      studentId: id,
      status: "present",
    })

    const absentCount = await attendanceCollection.countDocuments({
      studentId: id,
      status: "absent",
    })

    const leaveCount = await attendanceCollection.countDocuments({
      studentId: id,
      status: "leave",
    })

    const totalCount = presentCount + absentCount + leaveCount

    // Calculate attendance percentage
    const presentPercentage = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0

    // Get recent attendance records
    const recentRecords = await attendanceCollection.find({ studentId: id }).sort({ date: -1 }).limit(5).toArray()

    return NextResponse.json({
      presentCount,
      absentCount,
      leaveCount,
      totalCount,
      presentPercentage,
      recentRecords,
    })
  } catch (error) {
    console.error("Error fetching attendance summary:", error)
    return NextResponse.json({ error: "Failed to fetch attendance summary" }, { status: 500 })
  }
}
