import mongoose, { Schema, type Document } from 'mongoose'

export type AttendanceStatus = 'present' | 'absent' | 'leave'

export interface ITeacherAttendance extends Document {
  _id: mongoose.Types.ObjectId
  teacherId: mongoose.Types.ObjectId
  date: Date
  status: AttendanceStatus
  markedBy?: mongoose.Types.ObjectId
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const TeacherAttendanceSchema = new Schema<ITeacherAttendance>(
  {
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: 'Teacher',
      required: [true, 'Teacher ID is required'],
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
    markedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    notes: String,
  },
  { timestamps: true }
)

// Compound index for unique attendance per teacher per day
TeacherAttendanceSchema.index({ teacherId: 1, date: 1 }, { unique: true })

export default mongoose.models.TeacherAttendance ||
  mongoose.model<ITeacherAttendance>('TeacherAttendance', TeacherAttendanceSchema)
