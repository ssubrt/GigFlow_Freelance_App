import { connectDB } from "@/lib/db"
import Bid from "@/models/Bid"
import Gig from "@/models/Gig"
import { verifyToken } from "@/lib/auth"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params
    const token = request.cookies.get("token")?.value

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const gig = await Gig.findById(id)
    if (!gig) {
      return NextResponse.json({ error: "Gig not found" }, { status: 404 })
    }

    if (gig.ownerId.toString() !== payload.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const bids = await Bid.find({ gigId: id }).populate("freelancerId", "name email")

    return NextResponse.json(bids)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch bids" }, { status: 500 })
  }
}
