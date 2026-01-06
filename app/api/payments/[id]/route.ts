import { NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/db"
import { ObjectId } from "mongodb"

export async function GET(request, { params }) {
  try {
    console.log("Fetching payment with ID:", params.id)

    // Validate the payment ID
    let paymentId
    try {
      // Check if it's a valid ObjectId
      if (ObjectId.isValid(params.id)) {
        paymentId = new ObjectId(params.id)
      } else {
        return NextResponse.json({ error: "Invalid payment ID format" }, { status: 400 })
      }
    } catch (error) {
      console.error("Error parsing payment ID:", error)
      return NextResponse.json({ error: "Invalid payment ID" }, { status: 400 })
    }

    const db = await connectToDatabase()
    const payment = await db.collection("payments").findOne({ _id: paymentId })

    if (!payment) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 })
    }

    return NextResponse.json(payment)
  } catch (error) {
    console.error("Error fetching payment:", error)
    return NextResponse.json({ error: "Failed to fetch payment" }, { status: 500 })
  }
}

export async function PATCH(request, { params }) {
  try {
    const body = await request.json()
    console.log("Updating payment with ID:", params.id, "Data:", body)

    // Validate the payment ID
    let paymentId
    try {
      // Check if it's a valid ObjectId
      if (ObjectId.isValid(params.id)) {
        paymentId = new ObjectId(params.id)
      } else {
        return NextResponse.json({ error: "Invalid payment ID format" }, { status: 400 })
      }
    } catch (error) {
      console.error("Error parsing payment ID:", error)
      return NextResponse.json({ error: "Invalid payment ID" }, { status: 400 })
    }

    const db = await connectToDatabase()

    // Validate required fields
    if (body.status && !["paid", "pending", "overdue"].includes(body.status)) {
      return NextResponse.json({ error: "Invalid status value" }, { status: 400 })
    }

    // Prepare update data
    const updateData = {}

    if (body.status) updateData.status = body.status
    if (body.paymentMethod) updateData.paymentMethod = body.paymentMethod
    if (body.paymentDate) updateData.paymentDate = body.paymentDate
    if (body.notes) updateData.notes = body.notes
    if (body.amount !== undefined) updateData.amount = Number(body.amount)

    // Add updated timestamp
    updateData.updatedAt = new Date().toISOString()

    const result = await db.collection("payments").updateOne({ _id: paymentId }, { $set: updateData })

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 })
    }

    // Get the updated payment
    const updatedPayment = await db.collection("payments").findOne({ _id: paymentId })

    return NextResponse.json(updatedPayment)
  } catch (error) {
    console.error("Error updating payment:", error)
    return NextResponse.json({ error: "Failed to update payment" }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    console.log("Deleting payment with ID:", params.id)

    // Validate the payment ID
    let paymentId
    try {
      // Check if it's a valid ObjectId
      if (ObjectId.isValid(params.id)) {
        paymentId = new ObjectId(params.id)
      } else {
        return NextResponse.json({ error: "Invalid payment ID format" }, { status: 400 })
      }
    } catch (error) {
      console.error("Error parsing payment ID:", error)
      return NextResponse.json({ error: "Invalid payment ID" }, { status: 400 })
    }

    const db = await connectToDatabase()
    const result = await db.collection("payments").deleteOne({ _id: paymentId })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, message: "Payment deleted successfully" })
  } catch (error) {
    console.error("Error deleting payment:", error)
    return NextResponse.json({ error: "Failed to delete payment" }, { status: 500 })
  }
}
