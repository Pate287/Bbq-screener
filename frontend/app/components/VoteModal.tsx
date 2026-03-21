'use client'

import { useState } from 'react'

interface VoteModalProps {
  restaurant: {
    id: number
    name: string
    city: string
  }
  onClose: () => void
  onSubmit: (email: string) => Promise<void>
}

export default function VoteModal({ restaurant, onClose, onSubmit }: VoteModalProps) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await onSubmit(email)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error submitting vote')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold mb-2">Vote for</h2>
        <p className="text-xl text-ember mb-4">{restaurant.name}</p>
        <p className="text-gray-400 text-sm mb-6">
          {restaurant.city}, TX • Vote once per month per email
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Your Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-ember"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
              disabled={loading || !email}
            >
              {loading ? 'Voting...' : 'Vote Now'}
            </button>
          </div>
        </form>

        <p className="text-xs text-gray-500 text-center mt-4">
          Your email is hashed and never stored
        </p>
      </div>
    </div>
  )
}
