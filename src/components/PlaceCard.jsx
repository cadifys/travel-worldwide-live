import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { usePlaces } from '../context/PlacesContext'

const CATEGORY_COLORS = {
  Nature: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  Historical: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  Beach: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  City: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  Food: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  Adventure: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  Cultural: 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300',
  Wildlife: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
}

const GRADIENT_PLACEHOLDERS = [
  'from-primary/30 to-secondary/30',
  'from-secondary/30 to-accent/30',
  'from-accent/30 to-primary/30',
  'from-purple-200 to-blue-200',
  'from-green-200 to-teal-200',
]

export default function PlaceCard({ place }) {
  const navigate = useNavigate()
  const { favorites, toggleFavorite } = usePlaces()
  const isFav = favorites.includes(place.id)
  const gradientIndex = place.id.charCodeAt(place.id.length - 1) % GRADIENT_PLACEHOLDERS.length
  const gradient = GRADIENT_PLACEHOLDERS[gradientIndex]
  const categoryColor = CATEGORY_COLORS[place.category] || 'bg-gray-100 text-gray-700'

  const handleFavorite = (e) => {
    e.stopPropagation()
    toggleFavorite(place.id)
  }

  return (
    <motion.div
      onClick={() => navigate(`/place/${place.id}`)}
      whileHover={{ y: -4, boxShadow: '0 16px 32px rgba(0,0,0,0.12)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm cursor-pointer group"
    >
      {/* Image */}
      <div className={`relative h-48 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
        {place.images && place.images.length > 0 ? (
          <img
            src={place.images[0]}
            alt={place.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <span className="text-4xl opacity-40">
            {place.category === 'Nature' ? '🌿' :
             place.category === 'Historical' ? '🏛️' :
             place.category === 'Beach' ? '🏖️' :
             place.category === 'City' ? '🏙️' :
             place.category === 'Food' ? '🍜' :
             place.category === 'Adventure' ? '🧗' :
             place.category === 'Cultural' ? '🎭' :
             place.category === 'Wildlife' ? '🦁' : '📍'}
          </span>
        )}
        {/* Category badge */}
        <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColor}`}>
          {place.category}
        </span>
        {/* Favorite button */}
        <motion.button
          onClick={handleFavorite}
          whileTap={{ scale: 1.4 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white dark:hover:bg-gray-900 transition-colors"
        >
          <span className={`text-base ${isFav ? 'text-red-500' : 'text-gray-400'}`}>
            {isFav ? '❤️' : '🤍'}
          </span>
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-base leading-tight mb-1 font-display line-clamp-1">
          {place.name}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-1">
          <span>📍</span>
          {[place.city, place.country].filter(Boolean).join(', ')}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed">
          {place.description}
        </p>
        {place.bestTimeToVisit && (
          <p className="mt-2 text-xs text-secondary dark:text-secondary font-medium flex items-center gap-1">
            <span>🗓️</span> Best: {place.bestTimeToVisit}
          </p>
        )}
      </div>
    </motion.div>
  )
}
