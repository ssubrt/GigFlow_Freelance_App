"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Gig {
  _id: string
  title: string
  description: string
  budget: number
  ownerId: { name: string; email: string }
  status: string
  createdAt: string
}

export default function GigsPage() {
  const router = useRouter()
  const [gigs, setGigs] = useState<Gig[]>([])
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me")
        if (!res.ok) {
          router.push("/auth/login")
          return
        }
        const data = await res.json()
        setUser(data.user)
      } catch (error) {
        router.push("/auth/login")
      }
    }

    checkAuth()
  }, [router])

  useEffect(() => {
    const fetchGigs = async () => {
      try {
        setLoading(true)
        const query = search ? `?search=${encodeURIComponent(search)}` : ""
        const res = await fetch(`/api/gigs${query}`)
        if (res.ok) {
          const data = await res.json()
          setGigs(data)
        }
      } catch (error) {
        console.error("Failed to fetch gigs:", error)
      } finally {
        setLoading(false)
      }
    }

    const timer = setTimeout(fetchGigs, 300)
    return () => clearTimeout(timer)
  }, [search])

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            GigFlow
          </Link>
          <div className="flex gap-4 items-center">
            <span className="text-gray-700">{user?.name}</span>
            <Link href="/applied-gigs" className="text-indigo-600 font-semibold hover:underline">
              Applied Gigs
            </Link>
            <Link href="/dashboard" className="text-indigo-600 font-semibold hover:underline">
              My Gigs
            </Link>
            <button
              onClick={async () => {
                await fetch("/api/auth/logout", { method: "POST" })
                router.push("/")
              }}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search gigs by title or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {loading ? (
          <div className="text-center text-gray-600">Loading gigs...</div>
        ) : gigs.length === 0 ? (
          <div className="text-center text-gray-600 py-12">No gigs found. Check back soon!</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gigs.map((gig) => (
              <Link
                key={gig._id}
                href={`/gigs/${gig._id}`}
                className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 cursor-pointer"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">{gig.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{gig.description}</p>
                <div className="flex justify-between items-center">
                  <div className="text-indigo-600 font-bold text-lg">${gig.budget}</div>
                  <div className="text-sm text-gray-500">{gig.ownerId.name}</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
