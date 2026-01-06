import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { ObjectId } from "mongodb"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase()

    const id = params.id

    if (!id) {
      return NextResponse.json({ error: "Student ID is required" }, { status: 400 })
    }

    const db = (await connectToDatabase()).db
    const paymentCollection = db.collection("payments")
    const studentCollection = db.collection("students")

    // Find the student by ID
    const student = await studentCollection.findOne({
      $or: [{ _id: new ObjectId(id) }, { studentId: id }],
    })

    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }

    // Find all payments for this student
    const payments = await paymentCollection.find({ studentId: student._id.toString() }).sort({ date: -1 }).toArray()

    return NextResponse.json(payments)
  } catch (error) {
    console.error("Error fetching payments:", error)
    return NextResponse.json({ error: "Failed to fetch payment data" }, { status: 500 })
  }
}

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    await connectToDatabase()

    const id = params.id

    if (!id) {
      return NextResponse.json({ error: "Student ID is required" }, { status: 400 })
    }

    if (!body.amount || !body.date) {
      return NextResponse.json({ error: "Amount and date are required" }, { status: 400 })
    }

    const db = (await connectToDatabase()).db
    const paymentCollection = db.collection("payments")
    const studentCollection = db.collection("students")

    // Find the student by ID
    const student = await studentCollection.findOne({
      $or: [{ _id: new ObjectId(id) }, { studentId: id }],
    })

    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }

    // Create payment record
    const paymentRecord = {
      studentId: student._id.toString(),
      studentName: student.name,
      amount: Number.parseFloat(body.amount),
      date: new Date(body.date),
      method: body.method || "Cash",
      description: body.description || "Tuition Fee",
      status: body.status || "Paid",
      createdAt: new Date(),
    }

    const result = await paymentCollection.insertOne(paymentRecord)

    return NextResponse.json({
      success: true,
      message: "Payment recorded successfully",
      id: result.insertedId,
    })
  } catch (error) {
    console.error("Error recording payment:", error)
    return NextResponse.json({ error: "Failed to record payment" }, { status: 500 })
  }
}
