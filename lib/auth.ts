import jwt from "jsonwebtoken"
import type { IUser } from "@/models/User"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

export function generateToken(user: IUser) {
  return jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET, { expiresIn: "7d" })
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; email: string }
  } catch (error) {
    return null
  }
}
