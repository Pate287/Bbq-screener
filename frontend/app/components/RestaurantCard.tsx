interface RestaurantCardProps {
  restaurant: {
    id: number
    name: string
    city: string
    google_rating: number
    platform_votes: number
    trending_score: number
    trending_direction: string
  }
  rank: number
  onVote: (restaurant: RestaurantCardProps['restaurant']) => void
}

export default function RestaurantCard({ restaurant, rank, onVote }: RestaurantCardProps) {
  const trendingIcon = restaurant.trending_direction === 'up' ? '📈' : '📉'
  const trendingColor = restaurant.trending_direction === 'up' ? 'text-green-500' : 'text-red-500'

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl font-bold text-ember">#{rank}</span>
            <span className={`text-2xl ${trendingColor}`}>{trendingIcon}</span>
          </div>
          <h3 className="text-lg font-bold text-white">{restaurant.name}</h3>
          <p className="text-sm text-gray-400">{restaurant.city}, TX</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div className="bg-gray-800 rounded p-3">
          <p className="text-gray-400 text-xs uppercase">Google Rating</p>
          <p className="text-xl font-bold text-yellow-500">⭐ {restaurant.google_rating.toFixed(1)}</p>
        </div>
        <div className="bg-gray-800 rounded p-3">
          <p className="text-gray-400 text-xs uppercase">Platform Votes</p>
          <p className="text-xl font-bold text-ember">🔥 {restaurant.platform_votes}</p>
        </div>
      </div>

      <div className="mb-4 bg-gray-800 rounded p-2">
        <p className="text-xs text-gray-400 uppercase mb-1">Score</p>
        <div className="w-full bg-gray-700 rounded h-2">
          <div
            className="bg-gradient-to-r from-orange-500 to-ember h-2 rounded"
            style={{ width: `${Math.min((restaurant.trending_score / 1000) * 100, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">{restaurant.trending_score.toFixed(0)} pts</p>
      </div>

      <button
        onClick={() => onVote(restaurant)}
        className="w-full btn-primary"
      >
        Vote for {restaurant.name.split(' ')[0]}
      </button>
    </div>
  )
}
