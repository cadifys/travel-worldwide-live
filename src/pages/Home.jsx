import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'framer-motion'
import { Link } from 'react-router-dom'
import { usePlaces } from '../context/PlacesContext'
import { COUNTRIES, CATEGORIES } from '../utils/countries'
import PlaceCard from '../components/PlaceCard'
import CountryCard from '../components/CountryCard'
import SearchBar from '../components/SearchBar'
import FilterChips from '../components/FilterChips'
import AdSlot from '../components/AdSlot'
import EmptyState from '../components/EmptyState'
import { ADSENSE_CONFIG } from '../config/adsense.config'

const HERO_WORDS = ['Best Places', 'Hidden Gems', 'Greatest Adventures', 'Cultural Wonders', 'Dream Beaches']

function AnimatedCounter({ to, duration = 2 }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const controls = animate(count, to, { duration, ease: 'easeOut' })
    const unsub = rounded.on('change', (v) => setDisplay(v))
    return () => { controls.stop(); unsub() }
  }, [to, duration])

  return <span>{display}</span>
}

function HeroSection({ allPlaces, search, setSearch }) {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((i) => (i + 1) % HERO_WORDS.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #0f2027 70%, #1a0a2e 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 12s ease infinite',
      }}
    >
      {/* Animated background particles */}
      {Array.from({ length: 20 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 2 + (i % 4),
            height: 2 + (i % 4),
            left: `${5 + (i * 4.7) % 90}%`,
            top: `${10 + (i * 7.3) % 80}%`,
            background: i % 3 === 0 ? '#E8A838' : i % 3 === 1 ? '#2A9D8F' : '#E76F51',
            opacity: 0.4,
          }}
          animate={{
            y: [-15, 15, -15],
            opacity: [0.2, 0.7, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 3 + (i % 4),
            repeat: Infinity,
            delay: i * 0.3,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Globe decoration */}
      <motion.div
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.04 }}
        transition={{ duration: 2 }}
      >
        <div
          className="rounded-full border border-white"
          style={{ width: 600, height: 600, borderStyle: 'dashed' }}
        />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-5xl mb-6"
        >
          🗺️
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 leading-tight"
        >
          Discover the World's
        </motion.h1>

        {/* Animated word switcher */}
        <div className="h-16 md:h-20 lg:h-24 flex items-center justify-center mb-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIndex}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="font-display text-4xl md:text-6xl lg:text-7xl font-black gradient-text leading-tight"
            >
              {HERO_WORDS[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Plan your perfect vacation — discover top spots, get transport routes, find stays &amp; food, and estimate costs. Community-powered &amp; open source.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="max-w-xl mx-auto mb-8"
        >
          <SearchBar value={search} onChange={setSearch} placeholder="Search destinations, countries..." />
        </motion.div>

        {/* Quick action links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex items-center justify-center gap-6 text-sm"
        >
          <Link to="/map" className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors font-medium">
            <span>🗺️</span> View Map
          </Link>
          <span className="text-gray-600">·</span>
          <Link to="/add" className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors font-medium">
            <span>➕</span> Add a Place
          </Link>
          <span className="text-gray-600">·</span>
          <Link to="/trip-planner" className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors font-medium">
            <span>✈️</span> Plan a Trip
          </Link>
        </motion.div>
      </div>

      {/* Scroll down arrow */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-8 h-8 rounded-full border-2 border-white/30 flex items-center justify-center text-white/50 text-lg">
          ↓
        </div>
      </motion.div>
    </div>
  )
}

function StatsBar({ allPlaces }) {
  const stats = [
    { label: 'Places', value: allPlaces.length, icon: '📍' },
    { label: 'Countries', value: COUNTRIES.length, icon: '🌍' },
    { label: 'Categories', value: CATEGORIES.length, icon: '🏷️' },
    { label: 'Open Source', value: '♥', icon: '💚', noCount: true },
  ]
  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="py-6 px-4 text-center border-r border-gray-100 dark:border-gray-800 last:border-r-0"
            >
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="font-display text-2xl font-bold text-gray-900 dark:text-white">
                {s.noCount ? s.value : <AnimatedCounter to={s.value} />}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function HowItWorks() {
  const steps = [
    { icon: '🔍', title: 'Discover', desc: 'Browse 66+ hand-picked destinations across 15 countries with rich details.' },
    { icon: '✈️', title: 'Plan Your Route', desc: 'Get transport options, nearby railway stations, estimated times and costs.' },
    { icon: '🌍', title: 'Go & Contribute', desc: 'Travel, then add the hidden gems you discover to help the community.' },
  ]
  return (
    <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-8 shadow-sm">
      <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
        Plan Your Perfect Trip
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="text-center p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-100 dark:border-gray-700"
          >
            <motion.div
              className="text-5xl mb-4"
              whileInView={{ scale: [0, 1.2, 1] }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 + 0.2 }}
            >
              {step.icon}
            </motion.div>
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <h3 className="font-semibold text-gray-900 dark:text-white">{step.title}</h3>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  const { allPlaces } = usePlaces()
  const [search, setSearch] = useState('')
  const [selectedCountries, setSelectedCountries] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [showAllCountries, setShowAllCountries] = useState(false)
  const [visibleCount, setVisibleCount] = useState(12)

  const countriesWithCounts = COUNTRIES.map((c) => ({
    ...c,
    count: allPlaces.filter((p) => p.country === c.name).length,
  }))

  const filteredPlaces = useMemo(() => {
    return allPlaces.filter((place) => {
      const matchSearch =
        !search ||
        place.name.toLowerCase().includes(search.toLowerCase()) ||
        place.country.toLowerCase().includes(search.toLowerCase()) ||
        place.city?.toLowerCase().includes(search.toLowerCase()) ||
        place.description.toLowerCase().includes(search.toLowerCase())
      const matchCountry = selectedCountries.length === 0 || selectedCountries.includes(place.country)
      const matchCategory = selectedCategories.length === 0 || selectedCategories.includes(place.category)
      return matchSearch && matchCountry && matchCategory
    })
  }, [allPlaces, search, selectedCountries, selectedCategories])

  const hasFilters = search || selectedCountries.length > 0 || selectedCategories.length > 0
  const displayedCountries = showAllCountries ? countriesWithCounts : countriesWithCounts.slice(0, 8)
  const displayedPlaces = filteredPlaces.slice(0, visibleCount)

  const toggleCountry = (name) =>
    setSelectedCountries((p) => (p.includes(name) ? p.filter((c) => c !== name) : [...p, name]))
  const toggleCategory = (cat) =>
    setSelectedCategories((p) => (p.includes(cat) ? p.filter((c) => c !== cat) : [...p, cat]))
  const clearFilters = () => { setSelectedCountries([]); setSelectedCategories([]); setSearch('') }

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
  }
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero */}
      <HeroSection allPlaces={allPlaces} search={search} setSearch={setSearch} />

      {/* Stats bar */}
      <StatsBar allPlaces={allPlaces} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">

        {/* How it works */}
        {!hasFilters && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <HowItWorks />
          </motion.div>
        )}

        {/* Country grid */}
        {!hasFilters && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-display text-2xl font-bold text-gray-900 dark:text-white"
              >
                Browse by Country
              </motion.h2>
              <button
                onClick={() => setShowAllCountries((v) => !v)}
                className="text-sm text-primary hover:underline font-medium"
              >
                {showAllCountries ? 'Show less' : `See all ${COUNTRIES.length}`}
              </button>
            </div>
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {displayedCountries.map((country) => (
                <motion.div key={country.code} variants={cardVariants}>
                  <CountryCard
                    country={country}
                    placeCount={country.count}
                    onClick={() => toggleCountry(country.name)}
                  />
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}

        {/* Filters */}
        <section>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                Filter Places
              </h3>
              {hasFilters && (
                <button onClick={clearFilters} className="text-xs text-accent hover:underline font-medium">
                  Clear all
                </button>
              )}
            </div>
            <FilterChips options={CATEGORIES} selected={selectedCategories} onToggle={toggleCategory} label="Category" />
            <FilterChips options={COUNTRIES.map((c) => c.name)} selected={selectedCountries} onToggle={toggleCountry} label="Country" />
          </div>
        </section>

        {/* Results */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-display text-2xl font-bold text-gray-900 dark:text-white"
            >
              {hasFilters ? `${filteredPlaces.length} Results` : 'All Destinations'}
            </motion.h2>
            {hasFilters && (
              <span className="text-sm text-gray-400">of {allPlaces.length} places</span>
            )}
          </div>

          {filteredPlaces.length === 0 ? (
            <EmptyState
              icon="🔍"
              title="No places found"
              message="Try adjusting your search or filters."
              action={
                <button
                  onClick={clearFilters}
                  className="bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors"
                >
                  Clear Filters
                </button>
              }
            />
          ) : (
            <>
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
              >
                {displayedPlaces.map((place, idx) => (
                  <motion.div key={place.id} variants={cardVariants}>
                    <PlaceCard place={place} />
                    {(idx + 1) % 12 === 0 && (
                      <div className="col-span-full mt-4">
                        <AdSlot slotId={ADSENSE_CONFIG.slots.HOME_FEED} className="w-full" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>

              {/* Load more */}
              {visibleCount < filteredPlaces.length && (
                <div className="text-center mt-10">
                  <motion.button
                    onClick={() => setVisibleCount((n) => n + 12)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="bg-white dark:bg-gray-900 border-2 border-primary text-primary px-8 py-3 rounded-2xl font-semibold hover:bg-primary hover:text-white transition-all shadow-sm"
                  >
                    Load More ({filteredPlaces.length - visibleCount} remaining)
                  </motion.button>
                </div>
              )}
            </>
          )}
        </section>

        {/* Trip Planner CTA */}
        {!hasFilters && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden relative"
            style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a5f, #0f2027)' }}
          >
            {/* Animated particles */}
            {Array.from({ length: 8 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: 4, height: 4,
                  left: `${10 + i * 11}%`, top: `${20 + (i % 3) * 25}%`,
                  background: '#E8A838', opacity: 0.4,
                }}
                animate={{ y: [-10, 10, -10], opacity: [0.2, 0.8, 0.2] }}
                transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
              />
            ))}
            <div className="relative z-10 px-8 py-12 md:px-16 text-center">
              <div className="text-5xl mb-4">✈️</div>
              <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-3">
                Ready to Plan Your Trip?
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
                Build a multi-day itinerary, add places to your trip, and see estimated costs — all in one place.
              </p>
              <Link to="/trip-planner">
                <motion.div
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(232,168,56,0.4)' }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg cursor-pointer"
                >
                  Start Planning <span>→</span>
                </motion.div>
              </Link>
            </div>
          </motion.section>
        )}
      </div>
    </div>
  )
}
