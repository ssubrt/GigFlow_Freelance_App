import { connectDB } from "@/lib/db"
import Bid from "@/models/Bid"
import Gig from "@/models/Gig"
import { verifyToken } from "@/lib/auth"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const token = request.cookies.get("token")?.value

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const { gigId, message, price } = await request.json()

    if (!gigId || !message || !price) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const gig = await Gig.findById(gigId)
    if (!gig) {
      return NextResponse.json({ error: "Gig not found" }, { status: 404 })
    }

    // Check if user is trying to bid on their own gig
    if (gig.ownerId.toString() === payload.userId) {
      return NextResponse.json({ error: "You cannot bid on your own gig" }, { status: 403 })
    }

    const existingBid = await Bid.findOne({
      gigId,
      freelancerId: payload.userId,
    })

    if (existingBid) {
      return NextResponse.json({ error: "You already bidded on this gig" }, { status: 400 })
    }

    const bid = await Bid.create({
      gigId,
      freelancerId: payload.userId,
      message,
      price,
    })

    const populatedBid = await bid.populate("freelancerId", "name email")

    return NextResponse.json(populatedBid, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create bid" }, { status: 500 })
  }
}
