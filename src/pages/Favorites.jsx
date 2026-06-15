import { usePlaces } from '../context/PlacesContext'
import PlaceCard from '../components/PlaceCard'
import EmptyState from '../components/EmptyState'
import { Link } from 'react-router-dom'

export default function Favorites() {
  const { allPlaces, favorites } = usePlaces()
  const favoritePlaces = allPlaces.filter((p) => favorites.includes(p.id))

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-1">
            Saved Places
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            {favoritePlaces.length} place{favoritePlaces.length !== 1 ? 's' : ''} saved
          </p>
        </div>

        {favoritePlaces.length === 0 ? (
          <EmptyState
            icon="❤️"
            title="No saved places yet"
            message="Explore the world and tap the heart on any place to save it here for later."
            action={
              <Link
                to="/"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors"
              >
                🌍 Discover Places
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoritePlaces.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
