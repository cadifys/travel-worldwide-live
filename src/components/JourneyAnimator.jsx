import { useState, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import RouteAnimation3D from './RouteAnimation3D'

const MODES = [
  { id: 'air', label: 'By Air', icon: '✈️', color: '#6366f1' },
  { id: 'train', label: 'By Train', icon: '🚂', color: '#2A9D8F' },
  { id: 'road', label: 'By Road', icon: '🚗', color: '#E8A838' },
]

function SceneLoader() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-900">
      <div className="text-center">
        <div className="text-4xl mb-3 animate-spin inline-block">🌍</div>
        <p className="text-gray-400 text-sm">Loading 3D scene…</p>
      </div>
    </div>
  )
}

export default function JourneyAnimator({ place }) {
  const [activeMode, setActiveMode] = useState('road')

  const t = place?.transport || {}

  const modeInfo = {
    air: {
      details: t.nearestAirport
        ? [
            { icon: '🛬', label: 'Nearest Airport', value: `${t.nearestAirport.name} (${t.nearestAirport.code})` },
            { icon: '🕐', label: 'Travel time from airport', value: t.nearestAirport.travelTime },
          ]
        : [],
      how: t.byAir,
      book: place.bookingLinks?.flights,
      bookLabel: '✈️ Search Flights',
    },
    train: {
      details: (t.nearestRailways || []).slice(0, 2).map(r => ({
        icon: '🚉',
        label: r.name,
        value: `${r.distanceKm} km · ${r.travelTime} · ${(r.lines || []).join(', ')}`,
      })),
      how: t.byTrain,
      book: place.bookingLinks?.trains,
      bookLabel: '🚂 Book Trains',
    },
    road: {
      details: [
        { icon: '🚌', label: 'Local Transport', value: (t.localTransport || []).slice(0, 3).join(' · ') || 'Taxi / Bus / Auto' },
        t.travelTimeFromCapital && { icon: '⏱️', label: 'From capital', value: t.travelTimeFromCapital },
      ].filter(Boolean),
      how: t.byRoad,
      book: place.bookingLinks?.hotels,
      bookLabel: '📍 Get Directions',
    },
  }

  const content = modeInfo[activeMode]
  const activeColor = MODES.find(m => m.id === activeMode)?.color || '#E8A838'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-xl"
      style={{ background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 60%, #0f2027 100%)' }}
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-0">
        <h3 className="text-white font-display text-xl font-bold mb-1">
          Your Journey to {place.name}
        </h3>
        <p className="text-gray-400 text-sm mb-4">Interactive 3D route visualization</p>

        {/* Mode selector tabs */}
        <div className="flex gap-2">
          {MODES.map((mode) => (
            <motion.button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              whileTap={{ scale: 0.93 }}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: activeMode === mode.id ? mode.color : 'rgba(255,255,255,0.08)',
                color: activeMode === mode.id ? '#fff' : '#9ca3af',
                boxShadow: activeMode === mode.id ? `0 4px 20px ${mode.color}55` : 'none',
              }}
            >
              <span className="text-base">{mode.icon}</span>
              <span className="hidden sm:inline">{mode.label}</span>
              {activeMode === mode.id && (
                <motion.div
                  layoutId="mode-indicator"
                  className="absolute inset-0 rounded-xl opacity-0"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* 3D Scene */}
      <div className="mx-4 mt-4 rounded-2xl overflow-hidden" style={{ height: 280 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ width: '100%', height: '100%' }}
          >
            <Suspense fallback={<SceneLoader />}>
              <RouteAnimation3D mode={activeMode} />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Details panel */}
      <div className="px-6 py-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {/* Info chips */}
            <div className="space-y-2 mb-4">
              {content.details.map((d, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <span className="text-lg leading-none mt-0.5 flex-shrink-0">{d.icon}</span>
                  <div>
                    <span className="text-gray-400 text-xs">{d.label}: </span>
                    <span className="text-white font-medium">{d.value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* How to reach */}
            {content.how && (
              <p className="text-gray-300 text-sm leading-relaxed mb-5 border-l-2 pl-3"
                style={{ borderColor: activeColor }}>
                {content.how}
              </p>
            )}

            {/* CTA */}
            {content.book && (
              <a href={content.book} target="_blank" rel="noopener noreferrer">
                <motion.div
                  whileHover={{ scale: 1.02, boxShadow: `0 0 24px ${activeColor}66` }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
                  style={{ background: activeColor }}
                >
                  {content.bookLabel} <span>→</span>
                </motion.div>
              </a>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
