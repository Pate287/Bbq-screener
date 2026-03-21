'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import Header from './components/Header'
import RestaurantCard from './components/RestaurantCard'
import VoteModal from './components/VoteModal'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

interface Restaurant {
  id: number
  name: string
  city: string
  google_rating: number
  platform_votes: number
  trending_score: number
  trending_direction: string
}

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null)
  const [showVoteModal, setShowVoteModal] = useState(false)

  useEffect(() => {
    fetchRestaurants()
    const interval = setInterval(fetchRestaurants, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchRestaurants = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/restaurants`)
      setRestaurants(response.data.data)
    } catch (error) {
      console.error('Error fetching restaurants:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVote = (restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant)
    setShowVoteModal(true)
  }

  const handleVoteSubmit = async (email: string) => {
    if (!selectedRestaurant) return

    try {
      await axios.post(`${API_URL}/api/vote`, {
        restaurant_id: selectedRestaurant.id,
        email,
      })

      // Refresh rankings
      await fetchRestaurants()
      setShowVoteModal(false)
    } catch (error: any) {
      alert(error.response?.data?.error || 'Error submitting vote')
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header />
      
      <main className="container py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">🔥 Top 25 Texas BBQ</h1>
          <p className="text-gray-400">Vote with your email to rank the best BBQ in Texas</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-xl text-gray-400">Loading restaurants...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((restaurant, index) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                rank={index + 1}
                onVote={handleVote}
              />
            ))}
          </div>
        )}
      </main>

      {showVoteModal && selectedRestaurant && (
        <VoteModal
          restaurant={selectedRestaurant}
          onClose={() => setShowVoteModal(false)}
          onSubmit={handleVoteSubmit}
        />
      )}
    </div>
  )
}
