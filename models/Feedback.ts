import mongoose, { Schema, type Document } from 'mongoose'

export interface IFeedback extends Document {
  _id: mongoose.Types.ObjectId
  studentId: mongoose.Types.ObjectId
  message: string
  givenBy?: mongoose.Types.ObjectId
  type?: 'general' | 'academic' | 'behavior' | 'attendance'
  createdAt: Date
  updatedAt: Date
}

const FeedbackSchema = new Schema<IFeedback>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: [true, 'Student ID is required'],
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
    },
    givenBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    type: {
      type: String,
      enum: ['general', 'academic', 'behavior', 'attendance'],
      default: 'general',
    },
  },
  { timestamps: true }
)

FeedbackSchema.index({ studentId: 1 })

export default mongoose.models.Feedback || mongoose.model<IFeedback>('Feedback', FeedbackSchema)
