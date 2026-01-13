"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"

interface Gig {
  _id: string
  title: string
  description: string
  budget: number
  ownerId: { _id: string; name: string; email: string }
  status: string
  createdAt: string
  existingBid?: {
    _id: string
    price: number
    message: string
    status: string
    createdAt: string
  } | null
}

export default function GigDetailPage() {
  const router = useRouter()
  const params = useParams()
  const gigId = params.id as string

  const [gig, setGig] = useState<Gig | null>(null)
  const [user, setUser] = useState<any>(null)
  const [message, setMessage] = useState("")
  const [price, setPrice] = useState("")
  const [loading, setLoading] = useState(true)
  const [bidding, setBidding] = useState(false)
  const [error, setError] = useState("")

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
    const fetchGig = async () => {
      try {
        const res = await fetch(`/api/gigs/${gigId}`)
        if (res.ok) {
          const data = await res.json()
          setGig(data)
        }
      } catch (error) {
        console.error("Failed to fetch gig:", error)
      } finally {
        setLoading(false)
      }
    }

    if (gigId) {
      fetchGig()
    }
  }, [gigId])

  const handleBid = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setBidding(true)

    try {
      const res = await fetch("/api/bids", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gigId,
          message,
          price: Number.parseFloat(price),
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || "Failed to place bid")
        return
      }

      setMessage("")
      setPrice("")
      alert("Bid placed successfully!")
      router.push("/dashboard")
    } catch (err) {
      setError("An error occurred")
    } finally {
      setBidding(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading...</div>
      </div>
    )
  }

  if (!gig) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Gig not found</div>
      </div>
    )
  }

  const isOwner = user?._id === gig.ownerId._id || user?.id === gig.ownerId._id

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-indigo-600">
            GigFlow
          </Link>
          <div className="flex gap-4 items-center">
            <Link href="/gigs" className="text-indigo-600 font-semibold hover:underline">
              Back to Gigs
            </Link>
            <Link href="/applied-gigs" className="text-indigo-600 font-semibold hover:underline">
              Applied Gigs
            </Link>
            <Link href="/dashboard" className="text-indigo-600 font-semibold hover:underline">
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{gig.title}</h1>
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-gray-600">Posted by {gig.ownerId.name}</p>
              <p className="text-sm text-gray-500">{new Date(gig.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="text-4xl font-bold text-indigo-600">${gig.budget}</div>
          </div>

          <div className="prose max-w-none">
            <p className="text-gray-700 whitespace-pre-wrap">{gig.description}</p>
          </div>

          <div className="mt-6 pt-6 border-t">
            <span className="inline-block bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full font-semibold">
              Status: {gig.status}
            </span>
          </div>
        </div>

        {!isOwner && gig.status === "open" && (
          <div className="bg-white rounded-lg shadow p-8">
            {gig.existingBid ? (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Bid</h2>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="mb-4">
                    <span className="text-sm font-semibold text-gray-600">Bid Status:</span>
                    <span
                      className={`ml-2 px-3 py-1 rounded-full text-sm font-semibold ${
                        gig.existingBid.status === "hired"
                          ? "bg-green-100 text-green-800"
                          : gig.existingBid.status === "rejected"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {gig.existingBid.status.charAt(0).toUpperCase() + gig.existingBid.status.slice(1)}
                    </span>
                  </div>
                  <div className="mb-4">
                    <span className="text-sm font-semibold text-gray-600">Your Bid Price:</span>
                    <span className="ml-2 text-2xl font-bold text-indigo-600">${gig.existingBid.price}</span>
                  </div>
                  <div className="mb-4">
                    <span className="text-sm font-semibold text-gray-600">Your Message:</span>
                    <p className="mt-2 text-gray-700 whitespace-pre-wrap">{gig.existingBid.message}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">
                      Applied on: {new Date(gig.existingBid.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {gig.existingBid.status === "hired" && (
                    <div className="mt-4 bg-green-100 border border-green-200 p-4 rounded-lg">
                      <p className="text-green-800 font-semibold">🎉 Congratulations! You have been hired for this gig!</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Place a Bid</h2>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">{error}</div>
                )}

                <form onSubmit={handleBid} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Your Bid Price</label>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="Enter your bid price"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      required
                      step="0.01"
                      min="0"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Your Message</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell the client why you're the best fit for this job..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 h-32"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={bidding}
                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400"
                  >
                    {bidding ? "Placing Bid..." : "Place Bid"}
                  </button>
                </form>
              </div>
            )}
          </div>
        )}

        {isOwner && (
          <div className="bg-white rounded-lg shadow p-8">
            <div className="bg-indigo-50 border border-indigo-200 p-6 rounded-lg text-center">
              <p className="text-indigo-800 font-semibold">This is your gig. You can view bids in your dashboard.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
