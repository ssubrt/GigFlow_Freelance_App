"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface AppliedGig {
  bidId: string
  gig: {
    _id: string
    title: string
    description: string
    budget: number
    status: string
    ownerId: {
      name: string
      email: string
    }
  }
  bidPrice: number
  bidMessage: string
  bidStatus: string
  appliedAt: string
}

export default function AppliedGigsPage() {
  const router = useRouter()
  const [appliedGigs, setAppliedGigs] = useState<AppliedGig[]>([])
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
    const fetchAppliedGigs = async () => {
      try {
        const res = await fetch("/api/applied-gigs")
        if (res.ok) {
          const data = await res.json()
          setAppliedGigs(data)
        }
      } catch (error) {
        console.error("Failed to fetch applied gigs:", error)
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      fetchAppliedGigs()
    }
  }, [user])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            GigFlow
          </Link>
          <div className="flex gap-4 items-center">
            <Link href="/gigs" className="text-gray-600 hover:text-indigo-600">
              Browse Gigs
            </Link>
            <Link href="/applied-gigs" className="text-indigo-600 font-semibold">
              Applied Gigs
            </Link>
            <Link href="/dashboard" className="text-gray-600 hover:text-indigo-600">
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Applied Gigs</h1>
          <p className="text-gray-600 mt-2">Track all the gigs you've applied to and their status</p>
        </div>

        {appliedGigs.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 text-lg mb-4">You haven't applied to any gigs yet</p>
            <Link
              href="/gigs"
              className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700"
            >
              Browse Available Gigs
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {appliedGigs.map((item) => (
              <div key={item.bidId} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <Link href={`/gigs/${item.gig._id}`} className="text-2xl font-bold text-indigo-600 hover:underline">
                      {item.gig.title}
                    </Link>
                    <p className="text-gray-600 mt-1">Posted by: {item.gig.ownerId.name}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500 mb-2">Gig Budget</div>
                    <div className="text-2xl font-bold text-gray-900">${item.gig.budget}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Your Bid</div>
                    <div className="text-xl font-bold text-indigo-600">${item.bidPrice}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Bid Status</div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                        item.bidStatus === "hired"
                          ? "bg-green-100 text-green-800"
                          : item.bidStatus === "rejected"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {item.bidStatus.charAt(0).toUpperCase() + item.bidStatus.slice(1)}
                    </span>
                  </div>
                </div>

                {item.bidStatus === "hired" && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                    <p className="text-green-800 font-semibold">🎉 Congratulations! You've been hired for this gig!</p>
                  </div>
                )}

                {item.bidStatus === "rejected" && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <p className="text-red-800">Unfortunately, another freelancer was selected for this gig.</p>
                  </div>
                )}

                <div className="mb-4">
                  <div className="text-sm font-semibold text-gray-600 mb-2">Your Proposal:</div>
                  <p className="text-gray-700 whitespace-pre-wrap">{item.bidMessage}</p>
                </div>

                <div className="flex justify-between items-center text-sm text-gray-500 pt-4 border-t">
                  <span>Applied on: {new Date(item.appliedAt).toLocaleDateString()}</span>
                  <span className="flex items-center gap-2">
                    Gig Status:{" "}
                    <span
                      className={`px-2 py-1 rounded ${
                        item.gig.status === "open"
                          ? "bg-green-100 text-green-800"
                          : item.gig.status === "assigned"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {item.gig.status}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
