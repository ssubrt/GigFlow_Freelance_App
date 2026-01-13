import { connectDB } from "@/lib/db"
import Bid from "@/models/Bid"
import { verifyToken } from "@/lib/auth"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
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

    // Get all bids made by the current user
    const bids = await Bid.find({ freelancerId: payload.userId })
      .populate({
        path: "gigId",
        populate: {
          path: "ownerId",
          select: "name email",
        },
      })
      .sort({ createdAt: -1 })

    // Format the response
    const appliedGigs = bids.map((bid) => ({
      bidId: bid._id,
      gig: bid.gigId,
      bidPrice: bid.price,
      bidMessage: bid.message,
      bidStatus: bid.status,
      appliedAt: bid.createdAt,
    }))

    return NextResponse.json(appliedGigs)
  } catch (error) {
    console.error("Failed to fetch applied gigs:", error)
    return NextResponse.json({ error: "Failed to fetch applied gigs" }, { status: 500 })
  }
}
