"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Gig {
  _id: string
  title: string
  description: string
  budget: number
  status: string
  createdAt: string
}

interface Bid {
  _id: string
  gigId: string
  message: string
  price: number
  status: string
  freelancerId: { name: string; email: string }
  createdAt: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [myGigs, setMyGigs] = useState<Gig[]>([])
  const [selectedGig, setSelectedGig] = useState<Gig | null>(null)
  const [bids, setBids] = useState<Bid[]>([])
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [hireLoa, setHireLoad] = useState(false)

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
    if (!user) return

    const fetchGigs = async () => {
      try {
        const res = await fetch("/api/my-gigs")
        if (res.ok) {
          const data = await res.json()
          setMyGigs(data)
        }
      } catch (error) {
        console.error("Failed to fetch gigs:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGigs()
  }, [user])

  const handleSelectGig = async (gig: Gig) => {
    setSelectedGig(gig)
    try {
      const res = await fetch(`/api/gigs/${gig._id}/bids`)
      if (res.ok) {
        const data = await res.json()
        setBids(data)
      }
    } catch (error) {
      console.error("Failed to fetch bids:", error)
    }
  }

  const handleHire = async (bidId: string) => {
    if (!confirm("Are you sure you want to hire this freelancer?")) return

    setHireLoad(true)
    try {
      const res = await fetch(`/api/bids/${bidId}/hire`, {
        method: "PATCH",
      })

      if (res.ok) {
        alert("Freelancer hired successfully!")
        if (selectedGig) {
          handleSelectGig(selectedGig)
        }
      } else {
        const data = await res.json()
        alert(data.error || "Failed to hire freelancer")
      }
    } catch (error) {
      alert("An error occurred")
    } finally {
      setHireLoad(false)
    }
  }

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
            <span className="text-gray-700">{user?.name}</span>
            <Link href="/gigs" className="text-indigo-600 font-semibold hover:underline">
              Browse Gigs
            </Link>
            <Link href="/applied-gigs" className="text-indigo-600 font-semibold hover:underline">
              Applied Gigs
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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
          <Link
            href="/post-gig"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-semibold"
          >
            Post New Gig
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">My Gigs</h2>
              <div className="space-y-2">
                {myGigs.length === 0 ? (
                  <p className="text-gray-600">No gigs posted yet</p>
                ) : (
                  myGigs.map((gig) => (
                    <button
                      key={gig._id}
                      onClick={() => handleSelectGig(gig)}
                      className={`w-full text-left p-3 rounded transition ${
                        selectedGig?._id === gig._id
                          ? "bg-indigo-100 text-indigo-900"
                          : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                      }`}
                    >
                      <div className="font-semibold text-sm">{gig.title}</div>
                      <div className="text-xs text-gray-600 mt-1">Status: {gig.status}</div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            {selectedGig ? (
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedGig.title}</h2>
                <p className="text-gray-600 mb-4">{selectedGig.description}</p>
                <div className="mb-6 pb-6 border-b">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Budget:</span>
                    <span className="font-bold text-lg text-indigo-600">${selectedGig.budget}</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-gray-700">Status:</span>
                    <span className="font-bold">{selectedGig.status}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4">Bids ({bids.length})</h3>

                {bids.length === 0 ? (
                  <p className="text-gray-600">No bids yet</p>
                ) : (
                  <div className="space-y-4">
                    {bids.map((bid) => (
                      <div key={bid._id} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-bold text-gray-900">{bid.freelancerId.name}</h4>
                            <p className="text-sm text-gray-600">{bid.freelancerId.email}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-indigo-600">${bid.price}</div>
                            <span
                              className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-2 ${
                                bid.status === "hired"
                                  ? "bg-green-100 text-green-800"
                                  : bid.status === "rejected"
                                    ? "bg-red-100 text-red-800"
                                    : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {bid.status}
                            </span>
                          </div>
                        </div>

                        <p className="text-gray-700 mb-4">{bid.message}</p>

                        {bid.status === "pending" && selectedGig.status === "open" && (
                          <button
                            onClick={() => handleHire(bid._id)}
                            disabled={hireLoa}
                            className="w-full bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700 disabled:bg-gray-400"
                          >
                            {hireLoa ? "Hiring..." : "Hire This Freelancer"}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-6 text-center text-gray-600">Select a gig to see bids</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
