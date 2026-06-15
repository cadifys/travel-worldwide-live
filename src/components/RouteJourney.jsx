import { useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ROUTE_SEGMENTS } from '../data/seed-route-segments'

/* ── per-mode visual config ──────────────────────────────────────────────── */
const MODE = {
  train:  { color: '#2A9D8F', icon: '🚂', label: 'Train',     animSpeed: 5,   lineType: 'rail' },
  bus:    { color: '#10b981', icon: '🚌', label: 'Bus',        animSpeed: 3.5, lineType: 'road' },
  road:   { color: '#E8A838', icon: '🚗', label: 'Drive',      animSpeed: 3,   lineType: 'road' },
  flight: { color: '#6366f1', icon: '✈️', label: 'Flight',     animSpeed: 2,   lineType: 'air'  },
  ferry:  { color: '#0ea5e9', icon: '⛴️', label: 'Ferry',      animSpeed: 6,   lineType: 'road' },
  walk:   { color: '#f59e0b', icon: '🚶', label: 'Walk',       animSpeed: 8,   lineType: 'road' },
}

const SEG_W = 210   // px width of each segment connector

/* ── animated rail line (two rails + moving sleepers) ────────────────────── */
function RailLine({ color }) {
  return (
    <div className="relative flex flex-col justify-center gap-0.5" style={{ width: SEG_W, height: 28 }}>
      {/* Top rail */}
      <div style={{ height: 3, background: color, borderRadius: 99, boxShadow: `0 0 6px ${color}66` }} />
      {/* Sleepers (moving) */}
      <div style={{ height: 8, overflow: 'hidden', position: 'relative' }}>
        <motion.div
          style={{
            position: 'absolute', top: 0, left: -30,
            width: SEG_W + 60, height: 8,
            backgroundImage: `repeating-linear-gradient(90deg, ${color}50 0px, ${color}50 4px, transparent 4px, transparent 20px)`,
          }}
          animate={{ x: [0, -24] }}
          transition={{ duration: 0.35, repeat: Infinity, ease: 'linear' }}
        />
      </div>
      {/* Bottom rail */}
      <div style={{ height: 3, background: color, borderRadius: 99, boxShadow: `0 0 6px ${color}66` }} />
    </div>
  )
}

/* ── animated road / bus / ferry line ────────────────────────────────────── */
function RoadLine({ color }) {
  return (
    <div className="relative flex items-center" style={{ width: SEG_W, height: 28 }}>
      {/* Road edges */}
      <div className="absolute inset-0" style={{ background: `${color}10`, borderRadius: 4 }} />
      <div className="absolute top-0 left-0 right-0" style={{ height: 2, background: `${color}60`, borderRadius: 99 }} />
      <div className="absolute bottom-0 left-0 right-0" style={{ height: 2, background: `${color}60`, borderRadius: 99 }} />
      {/* Center dashes */}
      <div style={{ width: '100%', height: 6, overflow: 'hidden', position: 'relative' }}>
        <motion.div
          style={{
            position: 'absolute', top: 0, left: -40,
            width: SEG_W + 80, height: 6,
            backgroundImage: `repeating-linear-gradient(90deg, ${color} 0px, ${color} 16px, transparent 16px, transparent 30px)`,
          }}
          animate={{ x: [0, -30] }}
          transition={{ duration: 0.45, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    </div>
  )
}

/* ── flight dashed arc line ──────────────────────────────────────────────── */
function AirLine({ color }) {
  return (
    <div className="relative flex items-center" style={{ width: SEG_W, height: 28 }}>
      <motion.div
        style={{
          width: '100%', height: 2,
          backgroundImage: `repeating-linear-gradient(90deg, ${color} 0px, ${color} 12px, transparent 12px, transparent 22px)`,
          filter: `drop-shadow(0 0 4px ${color})`,
        }}
        animate={{ backgroundPosition: ['0px 0', '22px 0'] }}
        transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

/* ── ferry wave line ─────────────────────────────────────────────────────── */
function FerryLine({ color }) {
  return (
    <div className="relative flex items-center" style={{ width: SEG_W, height: 28 }}>
      <motion.div
        className="w-full"
        style={{ height: 3, background: `${color}60`, borderRadius: 99 }}
        animate={{ scaleY: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

function SegmentLine({ mode, color }) {
  if (mode === 'train') return <RailLine color={color} />
  if (mode === 'flight') return <AirLine color={color} />
  if (mode === 'ferry') return <FerryLine color={color} />
  return <RoadLine color={color} />
}

/* ── vehicle icon moving along the segment ───────────────────────────────── */
function Vehicle({ mode, color, speed }) {
  const cfg = MODE[mode] || MODE.road
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ pointerEvents: 'none', zIndex: 10 }}>
      <motion.div
        className="absolute"
        style={{
          top: '50%', transform: 'translateY(-50%)',
          fontSize: 22,
          filter: `drop-shadow(0 2px 10px ${color}aa)`,
        }}
        animate={{ x: [0, SEG_W - 36] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
      >
        {cfg.icon}
      </motion.div>
    </div>
  )
}

/* ── stop circle node ────────────────────────────────────────────────────── */
function StopNode({ stop, isDestination, color, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center flex-shrink-0"
      style={{ width: 80, zIndex: 20 }}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 22 }}
    >
      {/* Dot with pulse */}
      <div className="relative flex items-center justify-center" style={{ width: 28, height: 28 }}>
        {/* Pulse ring */}
        <motion.div
          className="absolute rounded-full"
          style={{ inset: -4, background: color, opacity: 0.25 }}
          animate={{ scale: [1, 1.9, 1], opacity: [0.25, 0, 0.25] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: delay + 0.3 }}
        />
        {/* Outer ring */}
        <div
          className="absolute rounded-full"
          style={{ inset: 0, border: `2.5px solid ${color}`, background: isDestination ? color : '#0f172a', boxShadow: `0 0 14px ${color}66` }}
        />
        {/* Center dot */}
        {isDestination && <div className="w-3 h-3 rounded-full bg-white relative z-10" />}
        {!isDestination && <div className="w-2 h-2 rounded-full relative z-10" style={{ background: color }} />}
      </div>

      {/* Station name */}
      <div className="mt-2 text-center" style={{ width: 80 }}>
        <div className="text-xs font-bold text-white leading-snug" style={{ wordBreak: 'break-word' }}>
          {stop.name || stop.from}
        </div>
        {stop.fromCode && (
          <div
            className="inline-block text-xs font-mono mt-0.5 px-1.5 py-0.5 rounded font-bold"
            style={{ background: `${color}25`, color }}
          >
            {stop.fromCode}
          </div>
        )}
      </div>
    </motion.div>
  )
}

/* ── segment connector (line + vehicle + labels) ─────────────────────────── */
function SegmentConnector({ seg, delay }) {
  const cfg = MODE[seg.mode] || MODE.road
  return (
    <motion.div
      className="flex flex-col items-center flex-shrink-0"
      style={{ width: SEG_W }}
      initial={{ opacity: 0, scaleX: 0 }}
      animate={{ opacity: 1, scaleX: 1 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
    >
      {/* Line + vehicle */}
      <div className="relative" style={{ width: SEG_W, height: 28 }}>
        <SegmentLine mode={seg.mode} color={cfg.color} />
        <Vehicle mode={seg.mode} color={cfg.color} speed={cfg.animSpeed} />
      </div>

      {/* Segment info labels */}
      <div className="flex flex-col items-center mt-2 gap-0.5">
        <div
          className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
          style={{ background: `${cfg.color}25`, color: cfg.color }}
        >
          {cfg.icon} {cfg.label} · {seg.duration}
        </div>
        {seg.line && (
          <div className="text-xs text-gray-400 text-center max-w-[180px] leading-snug">
            {seg.line}
          </div>
        )}
        {seg.via && !seg.line && (
          <div className="text-xs text-gray-400">via {seg.via}</div>
        )}
        {seg.distance && (
          <div className="text-xs text-gray-500">{seg.distance}</div>
        )}
      </div>
    </motion.div>
  )
}

/* ══ main component ═══════════════════════════════════════════════════════════ */
export default function RouteJourney({ place }) {
  const data = place?.routeSegments
    ? { segments: place.routeSegments, totalDuration: place.transport?.travelTimeFromCapital }
    : ROUTE_SEGMENTS[place?.id]

  if (!data?.segments?.length) return null

  const { segments, totalDuration } = data
  const dest = { name: place.name, isDestination: true }

  // Build ordered stop list: each segment contributes its "from" stop; last adds "to" + destination
  const stops = segments.map((seg, i) => ({
    name: seg.from,
    fromCode: seg.fromCode,
    isDestination: false,
  }))
  // Final "to" stop of the last segment (which may differ from place.name)
  const lastSeg = segments[segments.length - 1]
  stops.push({ name: lastSeg.to || place.name, isDestination: true })

  // Stats
  const modes = [...new Set(segments.map(s => s.mode))]
  const totalKm = segments.reduce((acc, s) => {
    const n = parseFloat(s.distance)
    return acc + (isNaN(n) ? 0 : n)
  }, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0a1628 0%, #0f172a 50%, #091220 100%)' }}
    >
      {/* Header */}
      <div className="px-6 pt-6 pb-3 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white mb-0.5">
            Route to {place.name}
          </h2>
          <p className="text-gray-400 text-sm">Animated step-by-step journey</p>
        </div>
        <div className="flex flex-wrap gap-2 flex-shrink-0">
          {modes.map(m => {
            const cfg = MODE[m] || MODE.road
            return (
              <span
                key={m}
                className="text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ background: `${cfg.color}25`, color: cfg.color }}
              >
                {cfg.icon} {cfg.label}
              </span>
            )
          })}
        </div>
      </div>

      {/* Stats bar */}
      <div className="px-6 pb-4 flex gap-4 flex-wrap">
        {totalDuration && (
          <div className="flex items-center gap-1.5 text-sm">
            <span className="text-gray-400">⏱️</span>
            <span className="text-white font-semibold">{totalDuration}</span>
          </div>
        )}
        {totalKm > 0 && (
          <div className="flex items-center gap-1.5 text-sm">
            <span className="text-gray-400">📏</span>
            <span className="text-white font-semibold">{Math.round(totalKm)} km total</span>
          </div>
        )}
        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-gray-400">🔀</span>
          <span className="text-white font-semibold">{segments.length} {segments.length === 1 ? 'connection' : 'connections'}</span>
        </div>
      </div>

      {/* Animated route — horizontally scrollable */}
      <div
        className="overflow-x-auto scrollbar-hide"
        style={{ paddingBottom: 4 }}
      >
        <div
          className="flex items-start px-6 pb-8"
          style={{ minWidth: `${stops.length * 80 + segments.length * SEG_W + 48}px`, paddingTop: 16 }}
        >
          {stops.map((stop, i) => (
            <div key={i} className="flex items-center">
              <StopNode
                stop={stop}
                isDestination={stop.isDestination}
                color={i < segments.length ? (MODE[segments[i]?.mode] || MODE.road).color : (MODE[segments[segments.length - 1]?.mode] || MODE.road).color}
                delay={i * 0.12}
              />
              {i < segments.length && (
                <SegmentConnector
                  seg={segments[i]}
                  delay={i * 0.12 + 0.1}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Segment detail cards */}
      <div className="px-6 pb-6 space-y-2">
        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Step by step</div>
        {segments.map((seg, i) => {
          const cfg = MODE[seg.mode] || MODE.road
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3 rounded-xl px-4 py-3"
              style={{ background: `${cfg.color}12`, border: `1px solid ${cfg.color}25` }}
            >
              {/* Step number */}
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                style={{ background: cfg.color, color: '#fff' }}
              >
                {i + 1}
              </div>

              <div className="text-lg flex-shrink-0">{cfg.icon}</div>

              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white">
                  {seg.from} → {seg.to}
                </div>
                <div className="text-xs text-gray-400 flex flex-wrap gap-2 mt-0.5">
                  {seg.line && <span>{seg.line}</span>}
                  {seg.via && <span>via {seg.via}</span>}
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <div className="text-sm font-bold" style={{ color: cfg.color }}>{seg.duration}</div>
                {seg.distance && <div className="text-xs text-gray-500">{seg.distance}</div>}
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
