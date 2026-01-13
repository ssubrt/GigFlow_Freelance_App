import { connectDB } from "@/lib/db"
import Gig from "@/models/Gig"
import Bid from "@/models/Bid"
import { verifyToken } from "@/lib/auth"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params
    const gig = await Gig.findById(id).populate("ownerId", "name email")

    if (!gig) {
      return NextResponse.json({ error: "Gig not found" }, { status: 404 })
    }

    // Check if user has already bid on this gig
    const token = request.cookies.get("token")?.value
    let existingBid = null

    if (token) {
      const payload = verifyToken(token)
      if (payload) {
        existingBid = await Bid.findOne({
          gigId: id,
          freelancerId: payload.userId,
        })
      }
    }

    return NextResponse.json({
      ...gig.toObject(),
      existingBid: existingBid
        ? {
            _id: existingBid._id,
            price: existingBid.price,
            message: existingBid.message,
            status: existingBid.status,
            createdAt: existingBid.createdAt,
          }
        : null,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch gig" }, { status: 500 })
  }
}
