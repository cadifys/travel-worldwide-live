import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getServices, getExperiences, getRoutes } from '../utils/storage'
import { SEED_SERVICES, SEED_EXPERIENCES, SEED_ROUTES } from '../data/seed-services'
import ServiceCard from '../components/ServiceCard'

const TAB_META = [
  { id: 'services',    label: 'Services',     icon: '🏡', desc: 'Homestays, restaurants, guides & activities' },
  { id: 'experiences', label: 'Experiences',  icon: '💡', desc: 'Tips, hidden gems & traveller stories' },
  { id: 'routes',      label: 'Routes',       icon: '🗺️', desc: 'How to travel between places' },
]

const TYPE_COLORS = {
  homestay: '#E8A838', restaurant: '#E76F51', guide: '#2A9D8F',
  activity: '#6366f1', transport: '#10b981', shop: '#f59e0b', wellness: '#ec4899',
}
const CAT_COLORS = {
  tip: '#E8A838', hidden_gem: '#6366f1', food: '#E76F51', safety: '#10b981', story: '#2A9D8F',
}
const TRANSPORT_ICONS = { train: '🚂', flight: '✈️', bus: '🚌', car: '🚗', ferry: '⛴️', walk: '🚶' }

function StatCard({ value, label, icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
    >
      <div className="text-3xl mb-2">{icon}</div>
      <div className="font-display text-2xl font-bold text-gray-900 dark:text-white">{value}</div>
      <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
    </motion.div>
  )
}

function ExperienceListCard({ exp }) {
  const catColor = CAT_COLORS[exp.category] || '#E8A838'
  const catLabels = { tip: '💡 Tip', hidden_gem: '💎 Hidden Gem', food: '🍜 Food Find', safety: '🛡️ Safety', story: '📖 Story' }
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: `${catColor}20` }}>
          {catLabels[exp.category]?.split(' ')[0] || '💡'}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: `${catColor}20`, color: catColor }}>
              {catLabels[exp.category] || 'Tip'}
            </span>
            <span className="text-xs text-gray-400">by {exp.addedBy}</span>
          </div>
          <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-1">{exp.title}</h4>
          <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">{exp.content}</p>
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
            <span>👍 {exp.upvotes}</span>
            <span>📍 {exp.placeId?.replace('seed-', '').replace(/-\d+$/, '').toUpperCase()}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function RouteListCard({ route }) {
  const icon = TRANSPORT_ICONS[route.transport] || '🚌'
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{icon}</span>
        <div className="flex-1 text-sm font-semibold text-gray-900 dark:text-white">
          {route.fromName} → {route.toName}
        </div>
      </div>
      <div className="flex gap-3 text-xs text-gray-500 dark:text-gray-400 mb-2">
        <span>⏱️ {route.duration}</span>
        {route.distance && <span>📏 {route.distance}</span>}
        {route.cost && <span>💰 {route.cost}</span>}
        <span>👍 {route.upvotes}</span>
      </div>
      <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">{route.description}</p>
    </motion.div>
  )
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
}

export default function Community() {
  const [tab, setTab] = useState('services')
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')

  const [allServices, setAllServices] = useState([])
  const [allExperiences, setAllExperiences] = useState([])
  const [allRoutes, setAllRoutes] = useState([])

  useEffect(() => {
    const userSvcs = getServices()
    const merged = [...SEED_SERVICES]
    userSvcs.forEach(u => { if (!merged.find(s => s.id === u.id)) merged.push(u) })
    merged.sort((a, b) => b.upvotes - a.upvotes)
    setAllServices(merged)

    const userExps = getExperiences()
    const mergedExp = [...SEED_EXPERIENCES]
    userExps.forEach(u => { if (!mergedExp.find(e => e.id === u.id)) mergedExp.push(u) })
    mergedExp.sort((a, b) => b.upvotes - a.upvotes)
    setAllExperiences(mergedExp)

    const userRoutes = getRoutes()
    const mergedRoutes = [...SEED_ROUTES]
    userRoutes.forEach(u => { if (!mergedRoutes.find(r => r.id === u.id)) mergedRoutes.push(u) })
    mergedRoutes.sort((a, b) => b.upvotes - a.upvotes)
    setAllRoutes(mergedRoutes)
  }, [])

  const serviceTypes = ['all', ...new Set(allServices.map(s => s.type))]

  const filteredServices = allServices.filter(s => {
    const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase())
    const matchType = typeFilter === 'all' || s.type === typeFilter
    return matchSearch && matchType
  })

  const filteredExps = allExperiences.filter(e =>
    !search || e.title.toLowerCase().includes(search.toLowerCase()) || e.content.toLowerCase().includes(search.toLowerCase())
  )

  const filteredRoutes = allRoutes.filter(r =>
    !search || r.fromName.toLowerCase().includes(search.toLowerCase()) || r.toName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Hero */}
      <div className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f2027 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(16)].map((_, i) => (
            <motion.div key={i}
              animate={{ y: [0, -30, 0], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 3 + (i % 5), repeat: Infinity, delay: i * 0.3 }}
              className="absolute rounded-full"
              style={{
                width: 4 + (i % 6) * 3,
                height: 4 + (i % 6) * 3,
                background: ['#E8A838', '#2A9D8F', '#E76F51', '#6366f1'][i % 4],
                left: `${(i * 6.25) % 100}%`,
                top: `${20 + (i * 17) % 60}%`,
                opacity: 0.4,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-4xl mx-auto px-4 py-16 text-center">
          <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Community Hub
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Real travellers, local hosts, and destination experts sharing what guidebooks can't tell you.
          </motion.p>

          {/* Stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="grid grid-cols-3 gap-4 max-w-sm mx-auto mb-8">
            {[
              { v: allServices.length, l: 'Services', i: '🏡' },
              { v: allExperiences.length, l: 'Experiences', i: '💡' },
              { v: allRoutes.length, l: 'Routes', i: '🗺️' },
            ].map(s => (
              <div key={s.l} className="text-center glass rounded-2xl py-3">
                <div className="text-2xl">{s.i}</div>
                <div className="font-bold text-white text-xl">{s.v}</div>
                <div className="text-gray-400 text-xs">{s.l}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="flex gap-3 justify-center flex-wrap">
            <Link to="/add"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white glass">
              + Add a Place
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Tab navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
          {TAB_META.map(t => (
            <motion.button key={t.id} onClick={() => setTab(t.id)} whileTap={{ scale: 0.93 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold flex-shrink-0 transition-all"
              style={{
                background: tab === t.id ? 'var(--color-primary)' : 'var(--color-surface)',
                color: tab === t.id ? '#fff' : 'var(--color-text-muted)',
                border: `1px solid ${tab === t.id ? 'transparent' : 'var(--color-border)'}`,
              }}>
              {t.icon} {t.label}
              <span className="ml-1 text-xs opacity-70">
                ({t.id === 'services' ? allServices.length : t.id === 'experiences' ? allExperiences.length : allRoutes.length})
              </span>
            </motion.button>
          ))}
        </div>

        {/* Search + filters */}
        <div className="flex gap-3 mb-6 flex-wrap">
          <div className="flex-1 min-w-64 relative">
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={`Search ${tab}…`}
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 pl-9 pr-4 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          </div>

          {tab === 'services' && (
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {serviceTypes.map(type => (
                <button key={type} onClick={() => setTypeFilter(type)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all capitalize"
                  style={{
                    background: typeFilter === type ? TYPE_COLORS[type] || 'var(--color-primary)' : 'var(--color-surface)',
                    color: typeFilter === type ? '#fff' : 'var(--color-text-muted)',
                    border: `1px solid ${typeFilter === type ? 'transparent' : 'var(--color-border)'}`,
                  }}
                >
                  {type === 'all' ? '🌟 All' : type}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {tab === 'services' && (
            <motion.div key="svc" variants={containerVariants} initial="hidden" animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredServices.length === 0 ? (
                <div className="col-span-full text-center py-16 text-gray-500 dark:text-gray-400">
                  <div className="text-4xl mb-3">🏕️</div>
                  <p>No services found for this filter.</p>
                </div>
              ) : filteredServices.map(svc => (
                <ServiceCard key={svc.id} service={svc} />
              ))}
            </motion.div>
          )}

          {tab === 'experiences' && (
            <motion.div key="exp" variants={containerVariants} initial="hidden" animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredExps.length === 0 ? (
                <div className="col-span-full text-center py-16 text-gray-500 dark:text-gray-400">
                  <div className="text-4xl mb-3">✍️</div>
                  <p>No experiences found. Visit a place and share yours!</p>
                </div>
              ) : filteredExps.map(exp => (
                <ExperienceListCard key={exp.id} exp={exp} />
              ))}
            </motion.div>
          )}

          {tab === 'routes' && (
            <motion.div key="rts" variants={containerVariants} initial="hidden" animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRoutes.length === 0 ? (
                <div className="col-span-full text-center py-16 text-gray-500 dark:text-gray-400">
                  <div className="text-4xl mb-3">🗺️</div>
                  <p>No routes found. Visit a place and add the first route!</p>
                </div>
              ) : filteredRoutes.map(route => (
                <RouteListCard key={route.id} route={route} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Open source banner */}
      <div className="max-w-4xl mx-auto px-4 mt-8">
        <div className="rounded-3xl p-8 text-center"
          style={{ background: 'linear-gradient(135deg, #E8A83820, #2A9D8F20)', border: '1px solid var(--color-border)' }}>
          <div className="text-3xl mb-3">🌍</div>
          <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-2">
            This is Open Source
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 max-w-xl mx-auto">
            WanderMap is built on community knowledge. Developers can add more places, services, and routes directly to the codebase. Travellers can contribute their experiences right here.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gray-900 dark:bg-gray-700 text-white">
              ⭐ Star on GitHub
            </a>
            <Link to="/add"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
              style={{ background: 'var(--color-primary)' }}>
              + Add a Place →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
