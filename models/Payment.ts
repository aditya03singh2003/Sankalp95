import mongoose, { Schema, type Document } from 'mongoose'

export type PaymentStatus = 'pending' | 'paid' | 'overdue'
export type PaymentMethod = 'cash' | 'card' | 'upi' | 'bank' | 'cheque'

export interface IPayment extends Document {
  _id: mongoose.Types.ObjectId
  studentId: mongoose.Types.ObjectId
  amount: number
  month: string
  year: number
  status: PaymentStatus
  paymentDate?: Date
  paymentMethod?: PaymentMethod
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const PaymentSchema = new Schema<IPayment>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: [true, 'Student ID is required'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: 0,
    },
    month: {
      type: String,
      required: [true, 'Month is required'],
    },
    year: {
      type: Number,
      required: [true, 'Year is required'],
    },
    status: {
      type: String,
      enum: ['pending', 'paid', 'overdue'],
      default: 'pending',
    },
    paymentDate: Date,
    paymentMethod: {
      type: String,
      enum: ['cash', 'card', 'upi', 'bank', 'cheque'],
    },
    notes: String,
  },
  { timestamps: true }
)

// Indexes
PaymentSchema.index({ studentId: 1 })
PaymentSchema.index({ studentId: 1, month: 1, year: 1 })
PaymentSchema.index({ status: 1 })

export default mongoose.models.Payment || mongoose.model<IPayment>('Payment', PaymentSchema)
