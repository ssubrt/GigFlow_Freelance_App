import mongoose, { Schema, type Document } from "mongoose"

export interface IBid extends Document {
  gigId: mongoose.Types.ObjectId
  freelancerId: mongoose.Types.ObjectId
  message: string
  price: number
  status: "pending" | "hired" | "rejected"
  createdAt: Date
}

const BidSchema = new Schema<IBid>({
  gigId: { type: Schema.Types.ObjectId, ref: "Gig", required: true },
  freelancerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  message: { type: String, required: true },
  price: { type: Number, required: true },
  status: { type: String, enum: ["pending", "hired", "rejected"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
})

export default mongoose.models.Bid || mongoose.model<IBid>("Bid", BidSchema)
