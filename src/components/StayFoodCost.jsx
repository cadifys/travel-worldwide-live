import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TABS = [
  { id: 'stay', label: 'Stay', icon: '🏨' },
  { id: 'food', label: 'Food', icon: '🍽️' },
  { id: 'cost', label: 'Cost', icon: '💰' },
]

const STAY_COLORS = {
  Budget: { bg: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-200 dark:border-green-800', badge: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300', icon: '🏕️' },
  'Mid-range': { bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-200 dark:border-blue-800', badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300', icon: '🏩' },
  Luxury: { bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-800', badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300', icon: '🏰' },
}

function StayTab({ stay }) {
  if (!stay?.length) return <EmptyInfo text="Stay options haven't been added yet." />
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stay.map((option, i) => {
        const colors = STAY_COLORS[option.type] || STAY_COLORS.Budget
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className={`rounded-xl border p-4 ${colors.bg} ${colors.border} flex flex-col gap-3`}
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl">{colors.icon}</span>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${colors.badge}`}>
                {option.type}
              </span>
            </div>
            <div>
              <div className="font-bold text-gray-900 dark:text-white text-lg">{option.pricePerNight}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">per night</div>
            </div>
            <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-1">
              {(option.options || []).map((o, j) => (
                <li key={j} className="flex items-start gap-1">
                  <span className="text-gray-400 mt-0.5">•</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
            {option.bookingLink && (
              <a
                href={option.bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto text-xs font-medium text-primary hover:underline flex items-center gap-1"
              >
                Search on Booking.com ↗
              </a>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}

function FoodTab({ food }) {
  if (!food?.length) return <EmptyInfo text="Food recommendations haven't been added yet." />
  return (
    <div className="space-y-3">
      {food.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="flex items-start gap-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700"
        >
          <div className="text-2xl flex-shrink-0">
            {item.type === 'Street food' ? '🥡' : item.type === 'Local dish' ? '🍛' : '🍽️'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="font-semibold text-gray-900 dark:text-white text-sm">{item.name}</span>
              <span className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full">
                {item.type}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{item.description}</p>
            <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">
              ≈ {item.avgCost}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function AnimatedBar({ label, percent, color, delay }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
        <span>{label}</span>
        <span className="font-medium">{percent}%</span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

function CostTab({ estimatedCost }) {
  if (!estimatedCost) return <EmptyInfo text="Cost estimates haven't been added yet." />
  const ec = estimatedCost
  return (
    <div className="space-y-5">
      {/* Budget tiers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { tier: 'Budget', data: ec.budget, emoji: '🎒', color: 'from-green-500 to-emerald-600' },
          { tier: 'Mid-range', data: ec.midRange, emoji: '✈️', color: 'from-blue-500 to-indigo-600' },
          { tier: 'Luxury', data: ec.luxury, emoji: '💎', color: 'from-amber-500 to-orange-500' },
        ].map(({ tier, data, emoji, color }, i) => data && (
          <motion.div
            key={tier}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700"
          >
            <div className="text-xl mb-2">{emoji}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide mb-1">{tier}</div>
            <div className={`text-lg font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
              {data.perDay}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">per day</div>
            {data.notes && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{data.notes}</p>}
          </motion.div>
        ))}
      </div>

      {/* Cost breakdown bars */}
      <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700 space-y-3">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Typical Budget Breakdown</h4>
        <AnimatedBar label="🏨 Accommodation" percent={40} color="linear-gradient(90deg, #2A9D8F, #1d6f64)" delay={0.1} />
        <AnimatedBar label="🍽️ Food" percent={25} color="linear-gradient(90deg, #E8A838, #d4882a)" delay={0.2} />
        <AnimatedBar label="🚌 Transport" percent={20} color="linear-gradient(90deg, #E76F51, #c84c2e)" delay={0.3} />
        <AnimatedBar label="🎭 Activities" percent={15} color="linear-gradient(90deg, #6366f1, #4f46e5)" delay={0.4} />
      </div>

      {/* Highlights */}
      <div className="flex flex-wrap gap-3">
        {ec.entryFee && (
          <div className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-2 rounded-xl text-sm font-medium">
            🎟️ Entry: {ec.entryFee}
          </div>
        )}
        {ec.totalTripEstimate && (
          <div className="flex items-center gap-2 bg-secondary/10 text-secondary px-3 py-2 rounded-xl text-sm font-medium">
            🗓️ {ec.totalTripEstimate}
          </div>
        )}
      </div>
    </div>
  )
}

function EmptyInfo({ text }) {
  return (
    <div className="py-8 text-center">
      <div className="text-3xl mb-2">✏️</div>
      <p className="text-gray-500 dark:text-gray-400 text-sm">{text}</p>
      <a href="/add" className="text-primary text-sm underline mt-1 inline-block">Add info →</a>
    </div>
  )
}

export default function StayFoodCost({ place }) {
  const [activeTab, setActiveTab] = useState('stay')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm"
    >
      {/* Tabs */}
      <div className="flex border-b border-gray-100 dark:border-gray-800">
        {TABS.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileTap={{ scale: 0.97 }}
            className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-colors relative ${
              activeTab === tab.id
                ? 'text-primary bg-primary/5'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                layoutId="stay-tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Content */}
      <div className="p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'stay' && <StayTab stay={place?.stay} />}
            {activeTab === 'food' && <FoodTab food={place?.food} />}
            {activeTab === 'cost' && <CostTab estimatedCost={place?.estimatedCost} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
