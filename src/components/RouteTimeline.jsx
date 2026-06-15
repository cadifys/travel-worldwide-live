import { motion } from 'framer-motion'

const STEP_ICONS = {
  home: '🏠',
  air: '✈️',
  train: '🚉',
  bus: '🚌',
  car: '🚗',
  destination: '📍',
}

function TimelineStep({ step, index, isLast }) {
  return (
    <div className="flex gap-4">
      {/* Icon + connector */}
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15, type: 'spring', stiffness: 200 }}
          className={`w-11 h-11 rounded-full flex items-center justify-center text-xl shadow-lg flex-shrink-0 ${
            step.type === 'destination'
              ? 'bg-gradient-to-br from-accent to-red-500 shadow-accent/30'
              : step.type === 'home'
              ? 'bg-gradient-to-br from-primary to-amber-600 shadow-primary/30'
              : 'bg-gradient-to-br from-secondary to-teal-600 shadow-secondary/30'
          }`}
        >
          {STEP_ICONS[step.type] || '📍'}
        </motion.div>

        {/* Animated connector line */}
        {!isLast && (
          <motion.div
            className="w-0.5 flex-1 my-1 min-h-8"
            style={{ background: 'linear-gradient(to bottom, rgba(42,157,143,0.5), rgba(42,157,143,0.1))' }}
            initial={{ scaleY: 0, originY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 + 0.2, duration: 0.4 }}
          />
        )}
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15 + 0.1, duration: 0.4 }}
        className={`pb-5 flex-1 ${isLast ? '' : ''}`}
      >
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <span className="font-semibold text-gray-900 dark:text-white text-sm">{step.name}</span>
          {step.time && (
            <span className="text-xs bg-secondary/10 text-secondary dark:bg-secondary/20 px-2 py-0.5 rounded-full font-medium">
              ⏱ {step.time}
            </span>
          )}
          {step.transport && (
            <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full">
              via {step.transport}
            </span>
          )}
        </div>
        {step.detail && (
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{step.detail}</p>
        )}
      </motion.div>
    </div>
  )
}

export default function RouteTimeline({ place }) {
  if (!place?.transport) return null

  const t = place.transport

  // Build steps dynamically
  const steps = [
    {
      type: 'home',
      name: 'Your Home City',
      detail: 'Start your journey from anywhere in the world',
    },
    t.nearestAirport && {
      type: 'air',
      name: `${t.nearestAirport.name} (${t.nearestAirport.code})`,
      time: 'Flight varies',
      transport: 'Flight',
      detail: `Fly into the nearest international airport serving ${place.country}`,
    },
    t.nearestRailways?.[0] && {
      type: 'train',
      name: t.nearestRailways[0].name,
      time: t.nearestRailways[0].travelTime,
      transport: (t.nearestRailways[0].lines || [])[0] || 'Train',
      detail: `${t.nearestRailways[0].distanceKm} km from ${place.name} · ${(t.nearestRailways[0].lines || []).join(', ')}`,
    },
    (t.localTransport?.length > 0) && {
      type: 'car',
      name: 'Local Transport',
      transport: (t.localTransport || []).slice(0, 2).join(' / '),
      detail: `Take ${(t.localTransport || []).join(', ')} to reach your destination`,
    },
    {
      type: 'destination',
      name: place.name,
      detail: `${place.city ? place.city + ', ' : ''}${place.country} · You've arrived!`,
    },
  ].filter(Boolean)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <span>🗺️</span> Journey Steps
      </h3>
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
        {steps.map((step, i) => (
          <TimelineStep key={i} step={step} index={i} isLast={i === steps.length - 1} />
        ))}
      </div>
    </motion.div>
  )
}
