import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { ObjectId } from "mongodb"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase()
    console.log("Creating new database connection")

    // Ensure params.id is properly handled
    const id = params.id

    if (!id) {
      return NextResponse.json({ error: "Student ID is required" }, { status: 400 })
    }

    const db = (await connectToDatabase()).db
    const studentCollection = db.collection("students")

    // Try to find by MongoDB ObjectId first
    let student
    try {
      student = await studentCollection.findOne({ _id: new ObjectId(id) })
    } catch (error) {
      // If not a valid ObjectId, continue to next search
    }

    // If not found by ObjectId, try by studentId
    if (!student) {
      student = await studentCollection.findOne({ studentId: id })
    }

    // If still not found, try by user ID reference
    if (!student) {
      student = await studentCollection.findOne({ userId: id })
    }

    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }

    console.log("Found student:", student.name, "ID:", student._id)
    return NextResponse.json(student)
  } catch (error) {
    console.error("Error fetching student:", error)
    return NextResponse.json({ error: "Failed to fetch student data" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    await connectToDatabase()

    const id = params.id

    if (!id) {
      return NextResponse.json({ error: "Student ID is required" }, { status: 400 })
    }

    const db = (await connectToDatabase()).db
    const studentCollection = db.collection("students")

    // Update the student
    const result = await studentCollection.updateOne({ _id: new ObjectId(id) }, { $set: body })

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, message: "Student updated successfully" })
  } catch (error) {
    console.error("Error updating student:", error)
    return NextResponse.json({ error: "Failed to update student data" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized. Only admins can delete students." }, { status: 401 })
    }

    await connectToDatabase()
    const id = params.id

    if (!id) {
      return NextResponse.json({ error: "Student ID is required" }, { status: 400 })
    }

    // Validate that the ID is a valid ObjectId
    let objectId
    try {
      objectId = new ObjectId(id)
    } catch (error) {
      return NextResponse.json({ error: "Invalid student ID format" }, { status: 400 })
    }

    const db = (await connectToDatabase()).db
    const studentCollection = db.collection("students")

    // Also delete related records (payments, attendance, etc.)
    // This ensures we don't have orphaned records
    try {
      // Delete attendance records
      await db.collection("studentattendances").deleteMany({ studentId: id })

      // Delete payment records
      await db.collection("payments").deleteMany({ studentId: id })

      // Delete marks/grades
      await db.collection("marks").deleteMany({ studentId: id })
    } catch (error) {
      console.error("Error deleting related records:", error)
      // Continue with student deletion even if related records deletion fails
    }

    // Delete the student
    const result = await studentCollection.deleteOne({ _id: objectId })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Student not found or already deleted" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Student and related records deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting student:", error)
    return NextResponse.json(
      {
        error: "Failed to delete student",
        details: error.message,
      },
      { status: 500 },
    )
  }
}
