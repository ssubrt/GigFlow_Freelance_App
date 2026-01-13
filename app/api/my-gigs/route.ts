import { connectDB } from "@/lib/db"
import Gig from "@/models/Gig"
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

    const gigs = await Gig.find({ ownerId: payload.userId }).populate("ownerId", "name email").sort({ createdAt: -1 })

    return NextResponse.json(gigs)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch gigs" }, { status: 500 })
  }
}
