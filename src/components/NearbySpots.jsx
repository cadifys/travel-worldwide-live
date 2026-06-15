import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { usePlaces } from '../context/PlacesContext'

const CATEGORY_EMOJI = {
  Nature: '🌿', Historical: '🏛️', Beach: '🏖️', City: '🌆',
  Food: '🍜', Adventure: '⛰️', Cultural: '🎭', Wildlife: '🦁',
}

function SpotCard({ place, routeSpot, index }) {
  const scrollRef = useRef(null)

  if (place) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08 }}
        whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(0,0,0,0.12)' }}
        className="flex-shrink-0 w-56 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden cursor-pointer"
      >
        {/* Image placeholder */}
        <div
          className="h-32 flex items-center justify-center text-4xl"
          style={{
            background: `linear-gradient(135deg, hsl(${index * 47 + 180}, 50%, 35%), hsl(${index * 47 + 220}, 60%, 25%))`,
          }}
        >
          {CATEGORY_EMOJI[place.category] || '📍'}
        </div>
        <div className="p-3">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{place.country}</div>
          <h4 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight mb-2 line-clamp-2">
            {place.name}
          </h4>
          <Link
            to={`/place/${place.id}`}
            className="text-xs text-primary font-medium hover:underline"
          >
            View Spot →
          </Link>
        </div>
      </motion.div>
    )
  }

  if (routeSpot) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08 }}
        className="flex-shrink-0 w-56 bg-gray-50 dark:bg-gray-800/60 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 p-4"
      >
        <div className="text-3xl mb-2">📍</div>
        <div className="text-xs text-secondary dark:text-secondary font-medium mb-1">
          {routeSpot.distanceKm} km away
        </div>
        <h4 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight mb-1">
          {routeSpot.name}
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{routeSpot.description}</p>
      </motion.div>
    )
  }

  return null
}

export default function NearbySpots({ place }) {
  const { allPlaces } = usePlaces()
  const scrollRef = useRef(null)

  const nearbyPlaces = (place?.nearbySpotIds || [])
    .map(id => allPlaces.find(p => p.id === id))
    .filter(Boolean)

  const routeSpots = (place?.routeSpots || []).filter(rs => !rs.id || !nearbyPlaces.find(p => p.id === rs.id))

  if (!nearbyPlaces.length && !routeSpots.length) return null

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 240, behavior: 'smooth' })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <span>🗺️</span> Spots Along the Route
        </h3>
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll(-1)}
            className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            ←
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => scroll(1)}
            className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            →
          </motion.button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {nearbyPlaces.map((p, i) => (
          <SpotCard key={p.id} place={p} index={i} />
        ))}
        {routeSpots.map((rs, i) => (
          <SpotCard key={`rs-${i}`} routeSpot={rs} index={nearbyPlaces.length + i} />
        ))}
      </div>
    </motion.div>
  )
}
