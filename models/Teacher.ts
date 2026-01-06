import mongoose, { Schema, type Document } from 'mongoose'

export interface ITeacher extends Document {
  _id: mongoose.Types.ObjectId
  userId: mongoose.Types.ObjectId
  classId?: mongoose.Types.ObjectId
  employeeId: string
  contactNumber: string
  address?: string
  qualification?: string
  specialization?: string
  experience?: string
  dateOfBirth?: Date
  gender?: string
  joiningDate?: Date
  salary?: number
  subjects: string[]
  isActive: boolean
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const TeacherSchema = new Schema<ITeacher>(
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
    employeeId: {
      type: String,
      required: [true, 'Employee ID is required'],
      unique: true,
    },
    contactNumber: {
      type: String,
      required: [true, 'Contact number is required'],
    },
    address: String,
    qualification: String,
    specialization: String,
    experience: String,
    dateOfBirth: Date,
    gender: String,
    joiningDate: Date,
    salary: Number,
    subjects: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    notes: String,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
)

// Virtual to get user details
TeacherSchema.virtual('user', {
  ref: 'User',
  localField: 'userId',
  foreignField: '_id',
  justOne: true,
})

// Virtual to get assigned class
TeacherSchema.virtual('assignedClass', {
  ref: 'Class',
  localField: 'classId',
  foreignField: '_id',
  justOne: true,
})

// Index for classId (userId and employeeId already indexed via unique: true)
TeacherSchema.index({ classId: 1 })

export default mongoose.models.Teacher || mongoose.model<ITeacher>('Teacher', TeacherSchema)
