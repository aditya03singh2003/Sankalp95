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

    // Verify the requesting user has permission
    if (session.user.role !== "admin" && session.user.id !== teacherId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    await connectToDatabase()

    const teacher = await Teacher.findById(teacherId)

    if (!teacher) {
      return NextResponse.json({ error: "Teacher not found" }, { status: 404 })
    }

    // Get all schedules for this teacher to find which classes they teach
    const schedules = await Schedule.find({ teacherId: teacherId })

    // Extract unique class names from the schedules
    const teacherClasses = [...new Set(schedules.map((schedule) => schedule.class))]

    // Count students in these classes
    const studentCount = await Student.countDocuments({ class: { $in: teacherClasses } })

    return NextResponse.json({
      teacher,
      studentCount,
      classes: teacherClasses,
    })
  } catch (error) {
    console.error("Error fetching teacher:", error)
    return NextResponse.json({ error: "Failed to fetch teacher" }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const teacherId = params.id

    // Only admin or the teacher themselves can update
    if (session.user.role !== "admin" && session.user.id !== teacherId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const data = await request.json()

    await connectToDatabase()

    // Find the teacher
    const teacher = await Teacher.findById(teacherId)

    if (!teacher) {
      return NextResponse.json({ error: "Teacher not found" }, { status: 404 })
    }

    // Update fields
    Object.keys(data).forEach((key) => {
      if (key !== "_id" && key !== "password") {
        teacher[key] = data[key]
      }
    })

    // Save the updated teacher
    await teacher.save()

    return NextResponse.json({ message: "Teacher updated successfully", teacher })
  } catch (error) {
    console.error("Error updating teacher:", error)
    return NextResponse.json({ error: "Failed to update teacher" }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const teacherId = params.id

    await connectToDatabase()

    // Find and delete the teacher
    const result = await Teacher.findByIdAndDelete(teacherId)

    if (!result) {
      return NextResponse.json({ error: "Teacher not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Teacher deleted successfully" })
  } catch (error) {
    console.error("Error deleting teacher:", error)
    return NextResponse.json({ error: "Failed to delete teacher" }, { status: 500 })
  }
}
