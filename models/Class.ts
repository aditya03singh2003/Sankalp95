import mongoose, { Schema, type Document } from 'mongoose'

export interface IClass extends Document {
  _id: mongoose.Types.ObjectId
  name: string
  section: string
  description?: string
  schedule?: Record<string, unknown>
  teacherId?: mongoose.Types.ObjectId
  subjects: string[]
  maxStudents: number
  academicYear: string
  createdAt: Date
  updatedAt: Date
}

const ClassSchema = new Schema<IClass>(
  {
    name: {
      type: String,
      required: [true, 'Class name is required'],
      trim: true,
    },
    section: {
      type: String,
      required: [true, 'Section is required'],
      trim: true,
      uppercase: true,
    },
    description: {
      type: String,
      default: '',
    },
    schedule: {
      type: Schema.Types.Mixed,
      default: {},
    },
    teacherId: {
      type: Schema.Types.ObjectId,
      ref: 'Teacher',
    },
    subjects: {
      type: [String],
      default: [],
    },
    maxStudents: {
      type: Number,
      default: 40,
    },
    academicYear: {
      type: String,
      default: '2024-25',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
)

// Virtual to get students in this class
ClassSchema.virtual('students', {
  ref: 'Student',
  localField: '_id',
  foreignField: 'classId',
})

// Virtual to get teacher assigned to this class
ClassSchema.virtual('teacher', {
  ref: 'Teacher',
  localField: '_id',
  foreignField: 'classId',
  justOne: true,
})

ClassSchema.index({ name: 1, section: 1 }, { unique: true })

export default mongoose.models.Class || mongoose.model<IClass>('Class', ClassSchema)
