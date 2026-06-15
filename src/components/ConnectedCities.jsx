import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getRoutesForPlace } from '../utils/storage'
import { SEED_ROUTES } from '../data/seed-services'

const TRANSPORT_META = {
  train:  { icon: '🚂', color: '#2A9D8F', label: 'Train' },
  flight: { icon: '✈️', color: '#6366f1', label: 'Flight' },
  bus:    { icon: '🚌', color: '#E8A838', label: 'Bus' },
  car:    { icon: '🚗', color: '#E76F51', label: 'Car/Drive' },
  ferry:  { icon: '⛴️', color: '#0ea5e9', label: 'Ferry' },
  walk:   { icon: '🚶', color: '#10b981', label: 'Walk/Hike' },
}

function RouteCard({ route }) {
  const tm = TRANSPORT_META[route.transport] || TRANSPORT_META.car
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ y: -3, boxShadow: `0 12px 40px ${tm.color}22` }}
      className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5"
    >
      {/* From → To header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="text-center">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">From</div>
          <div className="font-semibold text-sm text-gray-900 dark:text-white">{route.fromName}</div>
        </div>

        <div className="flex-1 flex flex-col items-center">
          <div
            className="text-xs font-semibold px-2.5 py-1 rounded-full mb-1"
            style={{ background: `${tm.color}20`, color: tm.color }}
          >
            {tm.icon} {tm.label}
          </div>
          <div className="flex items-center w-full gap-1">
            <div className="flex-1 h-px" style={{ background: tm.color, opacity: 0.4 }} />
            <div className="text-xs text-gray-400">{route.duration}</div>
            <div className="flex-1 h-px" style={{ background: tm.color, opacity: 0.4 }} />
          </div>
        </div>

        <div className="text-center">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">To</div>
          <div className="font-semibold text-sm text-gray-900 dark:text-white">{route.toName}</div>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex gap-4 mb-3 text-xs text-gray-500 dark:text-gray-400">
        <span>📏 {route.distance}</span>
        <span>💰 {route.cost}</span>
        <span>👍 {route.upvotes}</span>
      </div>

      {/* Transport detail */}
      <p className="text-xs text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 rounded-xl px-3 py-2 mb-3">
        🎯 {route.transportDetail}
      </p>

      {/* Description */}
      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
        {route.description}
      </p>

      {/* Connected cities */}
      {route.connectedCities?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {route.connectedCities.map(city => (
            <span
              key={city}
              className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
            >
              📍 {city}
            </span>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-400 mt-3">Added by {route.addedBy}</p>
    </motion.div>
  )
}

export default function ConnectedCities({ placeId }) {
  const [routes, setRoutes] = useState([])

  useEffect(() => {
    const seed = SEED_ROUTES.filter(r => r.fromPlaceId === placeId || r.toPlaceId === placeId)
    const user = getRoutesForPlace(placeId)
    const merged = [...seed]
    user.forEach(u => { if (!merged.find(r => r.id === u.id)) merged.push(u) })
    merged.sort((a, b) => b.upvotes - a.upvotes)
    setRoutes(merged)
  }, [placeId])

  if (routes.length === 0) return null

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-10"
    >
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
          Connected Routes
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          How to get here and where to go next
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {routes.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <RouteCard route={r} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
