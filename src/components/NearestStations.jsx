import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ── tab config ─────────────────────────────────────────────────────────── */
const MODES = [
  { id: 'air',   icon: '✈️', label: 'By Air',   color: '#6366f1', bg: 'from-indigo-900/60 to-blue-900/40' },
  { id: 'train', icon: '🚂', label: 'By Train',  color: '#2A9D8F', bg: 'from-teal-900/60 to-green-900/40' },
  { id: 'road',  icon: '🚗', label: 'By Road',   color: '#E8A838', bg: 'from-amber-900/60 to-orange-900/40' },
]

/* ── animated floating particle ─────────────────────────────────────────── */
function Particle({ x, y, size, color, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color, opacity: 0.25 }}
      animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }}
      transition={{ duration: 3 + delay, repeat: Infinity, delay }}
    />
  )
}

/* ── airport card ───────────────────────────────────────────────────────── */
function AirportCard({ airport }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="relative rounded-2xl overflow-hidden"
      style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(59,130,246,0.15))' }}
    >
      {/* Glow pulse */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        animate={{ boxShadow: ['0 0 0px #6366f100', '0 0 40px #6366f133', '0 0 0px #6366f100'] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />

      <div className="relative p-5 flex items-center gap-5">
        {/* Plane icon with flying animation */}
        <div className="relative w-16 h-16 flex-shrink-0">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center">
            <motion.span
              className="text-3xl"
              animate={{ x: [0, 4, 0], y: [0, -3, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              ✈️
            </motion.span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-bold text-white text-base leading-tight">{airport.name}</span>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="text-xs font-black px-2.5 py-1 rounded-lg text-white"
              style={{ background: '#6366f1' }}
            >
              {airport.code}
            </motion.span>
          </div>
          <div className="flex items-center gap-4 mt-1">
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="flex items-center gap-1.5 text-sm text-indigo-200"
            >
              📍 <span className="font-semibold text-white">{airport.distanceKm} km</span> away
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              className="flex items-center gap-1.5 text-sm text-indigo-200"
            >
              ⏱️ <span className="font-semibold text-white">{airport.travelTime}</span>
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ── railway station card ────────────────────────────────────────────────── */
function StationCard({ station, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 260, damping: 24 }}
      className="relative rounded-2xl overflow-hidden group"
      style={{ background: 'linear-gradient(135deg, rgba(42,157,143,0.2), rgba(16,185,129,0.1))' }}
    >
      {/* Animated left rail line */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 rounded-full"
        style={{ background: 'linear-gradient(to bottom, #2A9D8F, #10b981)' }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
      />

      <div className="pl-5 pr-4 py-4 flex items-center gap-4">
        {/* Train icon */}
        <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center flex-shrink-0">
          <motion.span
            className="text-2xl"
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.3 }}
          >
            🚉
          </motion.span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="font-semibold text-white text-sm leading-tight">{station.name}</span>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.3, type: 'spring' }}
              className="text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap text-teal-900 flex-shrink-0"
              style={{ background: '#2A9D8F' }}
            >
              {station.distanceKm} km
            </motion.span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-teal-200 flex items-center gap-1">
              ⏱️ <span className="text-white font-medium">{station.travelTime}</span>
            </span>
            {(station.lines || []).map((line, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.1 * i + 0.3 }}
                className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                style={{ background: 'rgba(42,157,143,0.3)', color: '#5eead4', border: '1px solid rgba(42,157,143,0.4)' }}
              >
                {line}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ── road / local transport panel ─────────────────────────────────────────── */
function RoadPanel({ transport }) {
  const t = transport
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-4"
    >
      {t.travelTimeFromCapital && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 rounded-2xl px-5 py-4"
          style={{ background: 'linear-gradient(135deg, rgba(232,168,56,0.2), rgba(231,111,81,0.15))' }}
        >
          <motion.span
            className="text-2xl"
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🚗
          </motion.span>
          <div>
            <div className="text-xs text-amber-200 font-medium">Travel time from capital</div>
            <div className="font-bold text-white text-lg">{t.travelTimeFromCapital}</div>
          </div>
        </motion.div>
      )}

      {t.localTransport?.length > 0 && (
        <div>
          <div className="text-xs font-bold text-amber-300 uppercase tracking-widest mb-3 px-1">
            Local Transport Options
          </div>
          <div className="flex flex-wrap gap-2">
            {t.localTransport.map((opt, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.07, type: 'spring' }}
                whileHover={{ scale: 1.07, y: -2 }}
                className="text-sm px-4 py-2 rounded-xl font-medium cursor-default"
                style={{
                  background: 'rgba(232,168,56,0.2)',
                  color: '#fcd34d',
                  border: '1px solid rgba(232,168,56,0.3)',
                }}
              >
                {opt}
              </motion.span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}

/* ── route description text ──────────────────────────────────────────────── */
function RouteText({ text, color }) {
  if (!text) return null
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 0.35 }}
      className="rounded-xl px-4 py-3 text-sm leading-relaxed text-gray-300"
      style={{ background: 'rgba(255,255,255,0.06)', borderLeft: `3px solid ${color}` }}
    >
      {text}
    </motion.div>
  )
}

/* ── no data placeholder ─────────────────────────────────────────────────── */
function NoTransportData({ mode, noRail, noAir }) {
  const hints = {
    air:   {
      icon: '✈️',
      label: noAir ? 'No Commercial Airport Nearby' : 'Nearest Airport',
      hint:  noAir
        ? 'This destination is not served by commercial flights — see Road or Train options.'
        : 'Airport information not available for this destination yet.',
    },
    train: {
      icon: '🚂',
      label: noRail ? 'No Direct Railway Access' : 'Nearest Railway Station',
      hint:  noRail
        ? 'This destination has no railway connections — use Road or Air to reach it.'
        : 'Railway information not available for this destination yet.',
    },
    road:  {
      icon: '🚗',
      label: 'Road & Local Transport',
      hint:  'Road transport details not available for this destination yet.',
    },
  }
  const h = hints[mode] || hints.air
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-2xl px-5 py-6 flex items-center gap-5"
      style={{ background: 'rgba(255,255,255,0.04)', border: '1px dashed rgba(255,255,255,0.12)' }}
    >
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="text-4xl flex-shrink-0"
      >
        {h.icon}
      </motion.div>
      <div>
        <div className="text-white font-semibold text-sm mb-0.5">{h.label}</div>
        <div className="text-gray-400 text-xs">{h.hint}</div>
      </div>
    </motion.div>
  )
}

/* ══ main component ═══════════════════════════════════════════════════════════ */
export default function NearestStations({ place }) {
  const [activeMode, setActiveMode] = useState('air')

  const t        = place?.transport || null
  const hasAir   = !!t?.nearestAirport
  // noRailAccess: place explicitly says there are no railways (empty array but transport object exists)
  const noRailAccess = t !== null && (t.nearestRailways?.length === 0)
  const hasRail  = (t?.nearestRailways?.length || 0) > 0
  const hasRoad  = !!(t?.localTransport?.length || t?.travelTimeFromCapital || t?.byRoad)
  const hasAny   = hasAir || hasRail || hasRoad

  const activeMeta = MODES.find(m => m.id === activeMode)

  /* particles */
  const particles = [
    { x: 8,  y: 20, size: 6,  color: '#6366f1', delay: 0 },
    { x: 85, y: 15, size: 4,  color: '#2A9D8F', delay: 0.7 },
    { x: 50, y: 70, size: 8,  color: '#E8A838', delay: 1.4 },
    { x: 20, y: 80, size: 5,  color: '#6366f1', delay: 2.1 },
    { x: 72, y: 55, size: 6,  color: '#2A9D8F', delay: 0.4 },
    { x: 35, y: 40, size: 4,  color: '#E76F51', delay: 1.8 },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="rounded-3xl overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 60%, #0a1628 100%)' }}
    >
      {/* ── header with particles ── */}
      <div className="relative px-6 pt-7 pb-5 overflow-hidden">
        {particles.map((p, i) => <Particle key={i} {...p} />)}

        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-1">
            <motion.div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: `${activeMeta.color}30` }}
              animate={{ background: [`${activeMeta.color}20`, `${activeMeta.color}40`, `${activeMeta.color}20`] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🗺️
            </motion.div>
            <div>
              <h2 className="font-display text-xl font-bold text-white">How to Reach</h2>
              <p className="text-gray-400 text-xs">Nearest transport connections</p>
            </div>
          </div>
        </motion.div>

        {/* Mode tabs */}
        <div className="flex gap-2 mt-5">
          {MODES.map((mode) => {
            const available =
              mode.id === 'air'   ? hasAir :
              mode.id === 'train' ? hasRail :
              hasRoad
            return (
              <motion.button
                key={mode.id}
                onClick={() => setActiveMode(mode.id)}
                whileTap={{ scale: 0.91 }}
                className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: activeMode === mode.id ? mode.color : 'rgba(255,255,255,0.07)',
                  color: activeMode === mode.id ? '#fff' : available ? '#9ca3af' : '#4b5563',
                  boxShadow: activeMode === mode.id ? `0 4px 20px ${mode.color}55` : 'none',
                  opacity: !available ? 0.5 : 1,
                }}
              >
                <span className="text-base leading-none">{mode.icon}</span>
                <span className="hidden sm:inline">{mode.label}</span>
                {activeMode === mode.id && (
                  <motion.div
                    layoutId="ns-tab-glow"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: `${mode.color}22` }}
                  />
                )}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* ── content area ── */}
      <div className="px-6 pb-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="space-y-4"
          >
            {activeMode === 'air' ? (
              hasAir ? (
                <>
                  <AirportCard airport={t.nearestAirport} />
                  <RouteText text={t.byAir} color="#6366f1" />
                </>
              ) : (
                <NoTransportData mode="air" />
              )
            ) : activeMode === 'train' ? (
              hasRail ? (
                <>
                  <div className="space-y-3">
                    {t.nearestRailways.map((s, i) => (
                      <StationCard key={i} station={s} index={i} />
                    ))}
                  </div>
                  <RouteText text={t.byTrain} color="#2A9D8F" />
                </>
              ) : (
                <>
                  <NoTransportData mode="train" noRail={noRailAccess} />
                  {noRailAccess && t.byTrain && <RouteText text={t.byTrain} color="#2A9D8F" />}
                </>
              )
            ) : (
              hasRoad ? (
                <>
                  <RoadPanel transport={t} />
                  <RouteText text={t.byRoad} color="#E8A838" />
                </>
              ) : (
                <NoTransportData mode="road" />
              )
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
