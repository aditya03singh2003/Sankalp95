import mongoose, { Schema, type Document } from 'mongoose'

export type AttendanceStatus = 'present' | 'absent' | 'leave'

export interface IStudentAttendance extends Document {
  _id: mongoose.Types.ObjectId
  studentId: mongoose.Types.ObjectId
  date: Date
  status: AttendanceStatus
  subject?: string
  markedBy: mongoose.Types.ObjectId
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const StudentAttendanceSchema = new Schema<IStudentAttendance>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: [true, 'Student ID is required'],
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
    },
    status: {
      type: String,
      enum: ['present', 'absent', 'leave'],
      required: [true, 'Status is required'],
    },
    subject: String,
    markedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    notes: String,
  },
  { timestamps: true }
)

// Compound index for unique attendance per student per day per subject
StudentAttendanceSchema.index(
  { studentId: 1, date: 1, subject: 1 },
  { unique: true }
)

export default mongoose.models.StudentAttendance ||
  mongoose.model<IStudentAttendance>('StudentAttendance', StudentAttendanceSchema)
