import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import Teacher from "@/models/Teacher"
import Student from "@/models/Student"
import Schedule from "@/models/Schedule"

export async function GET(request, { params }) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const teacherId = params.id

    // Verify the teacher exists and the requesting user has permission
    if (session.user.role !== "admin" && session.user.id !== teacherId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    await connectToDatabase()

    // Find the teacher to get their assigned classes and subjects
    const teacher = await Teacher.findById(teacherId)

    if (!teacher) {
      return NextResponse.json({ error: "Teacher not found" }, { status: 404 })
    }

    // Get all schedules for this teacher to find which classes they teach
    const schedules = await Schedule.find({ teacherId: teacherId })

    // Extract unique class names from the schedules
    const teacherClasses = [...new Set(schedules.map((schedule) => schedule.class))]

    // Find all students in these classes
    const students = await Student.find({ class: { $in: teacherClasses } })
      .select("_id name email class rollNumber studentId subjects parentName parentContact")
      .sort({ name: 1 })

    return NextResponse.json(students)
  } catch (error) {
    console.error("Error fetching teacher's students:", error)
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 })
  }
}
