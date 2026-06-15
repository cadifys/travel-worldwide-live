import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { usePlaces } from '../context/PlacesContext'
import { CATEGORIES } from '../utils/countries'
import SearchBar from '../components/SearchBar'
import EmptyState from '../components/EmptyState'

const STORAGE_KEY = 'wandermap-trip'

function loadTrip() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : { days: [[]] }
  } catch {
    return { days: [[]] }
  }
}

function saveTrip(trip) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trip))
}

function estimateCost(places) {
  const withCost = places.filter(p => p.estimatedCost?.midRange?.perDay)
  if (!withCost.length) return null
  const avg = withCost.reduce((sum, p) => {
    const match = p.estimatedCost.midRange.perDay.match(/\$(\d+)/)
    return sum + (match ? parseInt(match[1]) : 80)
  }, 0) / withCost.length
  return Math.round(avg)
}

function TripDay({ dayIndex, placeIds, allPlaces, onRemove, onAddDay, isLast, activeDay, setActiveDay }) {
  const places = placeIds.map(id => allPlaces.find(p => p.id === id)).filter(Boolean)
  const costPerDay = estimateCost(places)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border overflow-hidden transition-all ${
        activeDay === dayIndex
          ? 'border-primary shadow-lg shadow-primary/10'
          : 'border-gray-200 dark:border-gray-700'
      }`}
    >
      {/* Day header */}
      <div
        className={`flex items-center justify-between p-4 cursor-pointer transition-colors ${
          activeDay === dayIndex
            ? 'bg-primary/10 dark:bg-primary/10'
            : 'bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800'
        }`}
        onClick={() => setActiveDay(activeDay === dayIndex ? null : dayIndex)}
      >
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
            activeDay === dayIndex ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'
          }`}>
            {dayIndex + 1}
          </div>
          <div>
            <div className="font-semibold text-gray-900 dark:text-white text-sm">Day {dayIndex + 1}</div>
            <div className="text-xs text-gray-400">{places.length} place{places.length !== 1 ? 's' : ''}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {costPerDay && (
            <span className="text-xs text-green-600 dark:text-green-400 font-medium bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
              ≈${costPerDay}/day
            </span>
          )}
          <span className="text-gray-400 text-sm">{activeDay === dayIndex ? '▲' : '▼'}</span>
        </div>
      </div>

      {/* Day places */}
      <AnimatePresence>
        {activeDay === dayIndex && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="bg-white dark:bg-gray-900 p-4 space-y-2">
              {places.length === 0 ? (
                <div className="text-center py-6 text-gray-400 text-sm">
                  <div className="text-3xl mb-2">📍</div>
                  Add places from the right panel
                </div>
              ) : (
                places.map((place, i) => (
                  <motion.div
                    key={place.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 rounded-xl p-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm flex-shrink-0">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 dark:text-white text-sm truncate">{place.name}</div>
                      <div className="text-xs text-gray-400">{place.country} · {place.category}</div>
                    </div>
                    <button
                      onClick={() => onRemove(dayIndex, place.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors text-lg leading-none flex-shrink-0"
                    >
                      ×
                    </button>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function PlacePickerCard({ place, onAdd, currentDay, tripDays }) {
  const alreadyInDay = tripDays.findIndex(d => d.includes(place.id))

  return (
    <motion.div
      layout
      whileHover={{ y: -2, boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}
      className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-4 flex gap-3"
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
        style={{
          background: `linear-gradient(135deg, hsl(${place.name.charCodeAt(0) * 7}, 50%, 35%), hsl(${place.name.charCodeAt(0) * 7 + 40}, 60%, 25%))`
        }}
      >
        {place.category === 'Nature' ? '🌿' : place.category === 'Historical' ? '🏛️' : place.category === 'Beach' ? '🏖️' : place.category === 'City' ? '🌆' : place.category === 'Food' ? '🍜' : place.category === 'Adventure' ? '⛰️' : place.category === 'Cultural' ? '🎭' : '🦁'}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-gray-900 dark:text-white text-sm truncate mb-0.5">{place.name}</div>
        <div className="text-xs text-gray-400 mb-2">{place.country} · {place.category}</div>
        {alreadyInDay >= 0 ? (
          <span className="text-xs text-secondary bg-secondary/10 px-2 py-1 rounded-full">
            Day {alreadyInDay + 1}
          </span>
        ) : (
          <motion.button
            whileTap={{ scale: 0.93 }}
            onClick={() => onAdd(place.id)}
            className="text-xs bg-primary text-white px-3 py-1.5 rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            + Day {currentDay + 1}
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

export default function TripPlanner() {
  const { allPlaces } = usePlaces()
  const [trip, setTrip] = useState(loadTrip)
  const [activeDay, setActiveDay] = useState(0)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [toast, setToast] = useState(null)

  const filteredPlaces = useMemo(() => {
    return allPlaces.filter(p => {
      const matchSearch = !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.country.toLowerCase().includes(search.toLowerCase())
      const matchCat = !selectedCategory || p.category === selectedCategory
      return matchSearch && matchCat
    })
  }, [allPlaces, search, selectedCategory])

  const allTripPlaceIds = trip.days.flat()
  const allTripPlaces = allTripPlaceIds.map(id => allPlaces.find(p => p.id === id)).filter(Boolean)
  const totalCost = estimateCost(allTripPlaces)

  const updateTrip = (updater) => {
    setTrip(prev => {
      const next = updater(prev)
      saveTrip(next)
      return next
    })
  }

  const addPlace = (placeId) => {
    const targetDay = activeDay ?? 0
    updateTrip(prev => ({
      ...prev,
      days: prev.days.map((d, i) => i === targetDay ? [...d, placeId] : d),
    }))
    const place = allPlaces.find(p => p.id === placeId)
    setToast(`Added "${place?.name}" to Day ${(activeDay ?? 0) + 1}`)
    setTimeout(() => setToast(null), 2000)
  }

  const removePlace = (dayIndex, placeId) => {
    updateTrip(prev => ({
      ...prev,
      days: prev.days.map((d, i) => i === dayIndex ? d.filter(id => id !== placeId) : d),
    }))
  }

  const addDay = () => {
    updateTrip(prev => ({ ...prev, days: [...prev.days, []] }))
    setActiveDay(trip.days.length)
  }

  const clearTrip = () => {
    updateTrip(() => ({ days: [[]] }))
    setActiveDay(0)
  }

  const shareTrip = async () => {
    const encoded = btoa(JSON.stringify(trip))
    const url = `${window.location.origin}/trip-planner?trip=${encoded}`
    if (navigator.share) {
      try { await navigator.share({ title: 'My WanderMap Trip', url }) } catch {}
    } else {
      await navigator.clipboard.writeText(url)
      setToast('Trip link copied!')
      setTimeout(() => setToast(null), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-4 z-50 bg-gray-900 text-white px-4 py-3 rounded-xl text-sm font-medium shadow-lg"
          >
            ✅ {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 sm:px-6 lg:px-8 py-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="font-display text-3xl font-black text-gray-900 dark:text-white flex items-center gap-2">
                ✈️ Trip Planner
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
                Build your perfect multi-day itinerary
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              {allTripPlaceIds.length > 0 && (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={shareTrip}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-600 dark:text-gray-300 hover:border-primary transition-colors"
                >
                  🔗 Share Trip
                </motion.button>
              )}
              {allTripPlaceIds.length > 0 && (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={clearTrip}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red-200 dark:border-red-800 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                  🗑️ Clear
                </motion.button>
              )}
            </div>
          </div>

          {/* Summary bar */}
          {allTripPlaceIds.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex flex-wrap gap-4"
            >
              <div className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-xl text-sm font-medium">
                📍 {allTripPlaceIds.length} places
              </div>
              <div className="flex items-center gap-2 bg-secondary/10 text-secondary px-3 py-1.5 rounded-xl text-sm font-medium">
                📅 {trip.days.length} days
              </div>
              {totalCost && (
                <div className="flex items-center gap-2 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1.5 rounded-xl text-sm font-medium">
                  💰 ≈${totalCost}/day (mid-range)
                </div>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* LEFT: Itinerary panel */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 dark:text-white">My Itinerary</h2>
              <motion.button
                whileTap={{ scale: 0.93 }}
                onClick={addDay}
                className="text-sm text-primary font-medium hover:underline flex items-center gap-1"
              >
                + Add Day
              </motion.button>
            </div>

            {trip.days.length === 0 || (trip.days.length === 1 && trip.days[0].length === 0) ? (
              <EmptyState
                icon="🗓️"
                title="Your trip is empty"
                message="Search for places on the right and add them to your itinerary."
              />
            ) : (
              <div className="space-y-3">
                {trip.days.map((dayPlaceIds, dayIndex) => (
                  <TripDay
                    key={dayIndex}
                    dayIndex={dayIndex}
                    placeIds={dayPlaceIds}
                    allPlaces={allPlaces}
                    onRemove={removePlace}
                    isLast={dayIndex === trip.days.length - 1}
                    activeDay={activeDay}
                    setActiveDay={setActiveDay}
                  />
                ))}
              </div>
            )}

            {/* Trip tip */}
            <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800 rounded-xl p-4 text-sm text-blue-700 dark:text-blue-300">
              💡 Click a day to expand it, then add places from the right. Click a day header to set it as the active day for adding places.
            </div>
          </div>

          {/* RIGHT: Place picker */}
          <div className="lg:col-span-3">
            <div className="sticky top-20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900 dark:text-white">Discover Places</h2>
                <span className="text-xs text-gray-400">Adding to Day {(activeDay ?? 0) + 1}</span>
              </div>

              {/* Search & filter */}
              <div className="flex gap-3 mb-4">
                <div className="flex-1">
                  <SearchBar value={search} onChange={setSearch} placeholder="Search places..." />
                </div>
                <select
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-700 dark:text-gray-200 focus:outline-none focus:border-primary"
                >
                  <option value="">All</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Place grid */}
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto pr-1"
                style={{ maxHeight: 'calc(100vh - 280px)' }}
              >
                {filteredPlaces.map((place, i) => (
                  <motion.div
                    key={place.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <PlacePickerCard
                      place={place}
                      onAdd={addPlace}
                      currentDay={activeDay ?? 0}
                      tripDays={trip.days}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
