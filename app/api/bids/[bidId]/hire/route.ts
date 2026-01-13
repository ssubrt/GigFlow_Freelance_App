import { connectDB } from "@/lib/db"
import Bid from "@/models/Bid"
import Gig from "@/models/Gig"
import { verifyToken } from "@/lib/auth"
import { type NextRequest, NextResponse } from "next/server"
import mongoose from "mongoose"

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ bidId: string }> }) {
  const session = await mongoose.startSession()
  session.startTransaction()

  try {
    await connectDB()
    const { bidId } = await params
    const token = request.cookies.get("token")?.value

    if (!token) {
      await session.abortTransaction()
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payload = verifyToken(token)
    if (!payload) {
      await session.abortTransaction()
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const bid = await Bid.findById(bidId).session(session)
    if (!bid) {
      await session.abortTransaction()
      return NextResponse.json({ error: "Bid not found" }, { status: 404 })
    }

    const gig = await Gig.findById(bid.gigId).session(session)
    if (!gig) {
      await session.abortTransaction()
      return NextResponse.json({ error: "Gig not found" }, { status: 404 })
    }

    if (gig.ownerId.toString() !== payload.userId) {
      await session.abortTransaction()
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    if (gig.status === "assigned") {
      await session.abortTransaction()
      return NextResponse.json({ error: "This gig is already assigned" }, { status: 400 })
    }

    bid.status = "hired"
    await bid.save({ session })

    gig.status = "assigned"
    await gig.save({ session })

    await Bid.updateMany({ gigId: bid.gigId, _id: { $ne: bid._id } }, { status: "rejected" }, { session })

    await session.commitTransaction()

    const updatedBid = await Bid.findById(bidId).populate("freelancerId", "name email")

    return NextResponse.json(updatedBid)
  } catch (error) {
    await session.abortTransaction()
    return NextResponse.json({ error: "Failed to hire freelancer" }, { status: 500 })
  } finally {
    await session.endSession()
  }
}
