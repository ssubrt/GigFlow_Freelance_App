import { connectDB } from "@/lib/db"
import Gig from "@/models/Gig"
import { verifyToken } from "@/lib/auth"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    await connectDB()
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get("search")

    const query: any = { status: "open" }
    if (search) {
      query.$text = { $search: search }
    }

    const gigs = await Gig.find(query).populate("ownerId", "name email").sort({ createdAt: -1 }).limit(50)

    return NextResponse.json(gigs)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch gigs" }, { status: 500 })
  }
}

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

    const { title, description, budget } = await request.json()

    if (!title || !description || !budget) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const gig = await Gig.create({
      title,
      description,
      budget,
      ownerId: payload.userId,
    })

    const populatedGig = await gig.populate("ownerId", "name email")

    return NextResponse.json(populatedGig, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create gig" }, { status: 500 })
  }
}
