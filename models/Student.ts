import mongoose, { Schema, type Document } from 'mongoose'

export type FeeStatus = 'paid' | 'unpaid' | 'partial'

export interface IStudent extends Document {
  _id: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  classId?: mongoose.Types.ObjectId
  admissionNo: string
  rollNumber: number
  subjects: string[]
  parentName: string
  parentContact: string
  feeStatus: FeeStatus
  createdAt: Date
  updatedAt: Date
}

const StudentSchema = new Schema<IStudent>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    classId: {
      type: Schema.Types.ObjectId,
      ref: 'Class',
    },
    admissionNo: {
      type: String,
      required: [true, 'Admission number is required'],
      unique: true,
    },
    rollNumber: {
      type: Number,
      required: [true, 'Roll number is required'],
    },
    subjects: {
      type: [String],
      default: [],
    },
    parentName: {
      type: String,
      required: [true, 'Parent name is required'],
    },
    parentContact: {
      type: String,
      required: [true, 'Parent contact is required'],
    },
    feeStatus: {
      type: String,
      enum: ['paid', 'unpaid', 'partial'],
      default: 'unpaid',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
)

// Virtual to get user details
StudentSchema.virtual('user', {
  ref: 'User',
  localField: 'userId',
  foreignField: '_id',
  justOne: true,
})

// Virtual to get class details
StudentSchema.virtual('class', {
  ref: 'Class',
  localField: 'classId',
  foreignField: '_id',
  justOne: true,
})

// Index for classId (userId and admissionNo already indexed via unique: true)
StudentSchema.index({ classId: 1 })

export default mongoose.models.Student || mongoose.model<IStudent>('Student', StudentSchema)
