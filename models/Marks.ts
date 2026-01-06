import mongoose, { Schema, type Document } from 'mongoose'

export interface IMarks extends Document {
  _id: mongoose.Types.ObjectId
  studentId: mongoose.Types.ObjectId
  subject: string
  testName: string
  marks: number
  totalMarks: number
  assignedBy: mongoose.Types.ObjectId
  date?: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const MarksSchema = new Schema<IMarks>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: [true, 'Student ID is required'],
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
    },
    testName: {
      type: String,
      required: [true, 'Test name is required'],
    },
    marks: {
      type: Number,
      required: [true, 'Marks are required'],
      min: 0,
    },
    totalMarks: {
      type: Number,
      required: [true, 'Total marks are required'],
      min: 1,
    },
    assignedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    notes: String,
  },
  { timestamps: true }
)

// Indexes
MarksSchema.index({ studentId: 1 })
MarksSchema.index({ studentId: 1, subject: 1, testName: 1 })

export default mongoose.models.Marks || mongoose.model<IMarks>('Marks', MarksSchema)
