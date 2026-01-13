import type { NextRequest } from "next/server"
import { verifyToken } from "./auth"

export function withAuth(handler: Function) {
  return async (request: NextRequest, context: any) => {
    const token = request.cookies.get("token")?.value

    if (!token) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      })
    }

    const payload = verifyToken(token)
    if (!payload) {
      return new Response(JSON.stringify({ error: "Invalid token" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      })
    }
    ;(request as any).userId = payload.userId
    return handler(request, context)
  }
}
