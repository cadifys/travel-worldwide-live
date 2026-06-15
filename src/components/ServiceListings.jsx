import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getServicesForPlace } from '../utils/storage'
import { SEED_SERVICES } from '../data/seed-services'
import ServiceCard from './ServiceCard'

const TYPES = [
  { id: 'all',        label: 'All',        icon: '🌟' },
  { id: 'homestay',   label: 'Homestays',  icon: '🏡' },
  { id: 'restaurant', label: 'Food',       icon: '🍽️' },
  { id: 'guide',      label: 'Guides',     icon: '🧭' },
  { id: 'activity',   label: 'Activities', icon: '🏄' },
  { id: 'transport',  label: 'Transport',  icon: '🚌' },
]

export default function ServiceListings({ placeId }) {
  const [filter, setFilter] = useState('all')
  const [services, setServices] = useState([])
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const seedForPlace = SEED_SERVICES.filter(s => s.placeId === placeId)
    const userAdded = getServicesForPlace(placeId)
    const merged = [...seedForPlace]
    userAdded.forEach(u => {
      if (!merged.find(s => s.id === u.id)) merged.push(u)
    })
    merged.sort((a, b) => b.upvotes - a.upvotes)
    setServices(merged)
  }, [placeId])

  const filtered = filter === 'all' ? services : services.filter(s => s.type === filter)
  const visible = expanded ? filtered : filtered.slice(0, 4)

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-10"
    >
      {/* Section header */}
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
          Local Services
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Homestays, restaurants, guides &amp; activities near this destination
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-6">
        {TYPES.map(t => (
          <motion.button
            key={t.id}
            onClick={() => setFilter(t.id)}
            whileTap={{ scale: 0.93 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium flex-shrink-0 transition-all"
            style={{
              background: filter === t.id ? 'var(--color-primary)' : 'var(--color-surface)',
              color: filter === t.id ? '#fff' : 'var(--color-text-muted)',
              borderWidth: 1,
              borderColor: filter === t.id ? 'transparent' : 'var(--color-border)',
            }}
          >
            {t.icon} {t.label}
          </motion.button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-8 text-center">
          <div className="text-4xl mb-3">🏕️</div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            No {filter === 'all' ? '' : filter + ' '}services listed for this destination yet.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence>
              {visible.map((svc, i) => (
                <motion.div
                  key={svc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <ServiceCard service={svc} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length > 4 && (
            <div className="mt-5 text-center">
              <motion.button
                onClick={() => setExpanded(e => !e)}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary transition-colors"
              >
                {expanded ? 'Show less ▲' : `Show all ${filtered.length} services ▼`}
              </motion.button>
            </div>
          )}
        </>
      )}
    </motion.section>
  )
}
