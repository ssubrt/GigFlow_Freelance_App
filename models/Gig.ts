import mongoose, { Schema, type Document } from "mongoose"

export interface IGig extends Document {
  title: string
  description: string
  budget: number
  ownerId: mongoose.Types.ObjectId
  status: "open" | "assigned"
  createdAt: Date
}

const GigSchema = new Schema<IGig>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  budget: { type: Number, required: true },
  ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["open", "assigned"], default: "open" },
  createdAt: { type: Date, default: Date.now },
})

GigSchema.index({ title: "text", description: "text" })

export default mongoose.models.Gig || mongoose.model<IGig>("Gig", GigSchema)
