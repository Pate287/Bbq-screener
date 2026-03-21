export default function Header() {
  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="container py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-ember">🌶️ BBQ SCREENER</h1>
            <p className="text-sm text-gray-400">Texas BBQ Rankings</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">Vote daily • Email-based</p>
            <p className="text-xs text-gray-500">1 vote per restaurant per month</p>
          </div>
        </div>
      </div>
    </header>
  )
}
