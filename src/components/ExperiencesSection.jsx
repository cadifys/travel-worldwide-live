import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getExperiencesForPlace, upvoteExperience, saveExperience } from '../utils/storage'
import { SEED_EXPERIENCES } from '../data/seed-services'

const CAT_META = {
  tip:        { icon: '💡', label: 'Tip',        color: '#E8A838' },
  hidden_gem: { icon: '💎', label: 'Hidden Gem', color: '#6366f1' },
  food:       { icon: '🍜', label: 'Food Find',  color: '#E76F51' },
  safety:     { icon: '🛡️', label: 'Safety',     color: '#10b981' },
  story:      { icon: '📖', label: 'Story',      color: '#2A9D8F' },
}

function ExperienceCard({ exp, onUpvote }) {
  const [voted, setVoted] = useState(false)
  const [count, setCount] = useState(exp.upvotes || 0)
  const meta = CAT_META[exp.category] || CAT_META.tip

  function handleUpvote() {
    if (voted) return
    setVoted(true)
    setCount(c => c + 1)
    onUpvote(exp.id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5"
    >
      <div className="flex items-start gap-3">
        {/* Category icon */}
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0 mt-0.5"
          style={{ background: `${meta.color}20` }}
        >
          {meta.icon}
        </div>

        <div className="flex-1 min-w-0">
          {/* Category + author */}
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span
              className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: `${meta.color}20`, color: meta.color }}
            >
              {meta.label}
            </span>
            <span className="text-xs text-gray-400 dark:text-gray-500">by {exp.addedBy}</span>
          </div>

          {/* Title */}
          <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-2">
            {exp.title}
          </h4>

          {/* Content */}
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            {exp.content}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
        <span className="text-xs text-gray-400">
          {new Date(exp.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
        </span>
        <motion.button
          onClick={handleUpvote}
          whileTap={{ scale: 0.85 }}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all"
          style={{
            background: voted ? '#10b98120' : 'var(--color-surface)',
            color: voted ? '#10b981' : 'var(--color-text-muted)',
            border: '1px solid',
            borderColor: voted ? '#10b981' : 'var(--color-border)',
          }}
        >
          {voted ? '✓' : '👍'} Helpful · {count}
        </motion.button>
      </div>
    </motion.div>
  )
}

function AddExperienceModal({ placeId, onClose, onAdd }) {
  const [form, setForm] = useState({ title: '', content: '', category: 'tip', addedBy: '' })
  const [saving, setSaving] = useState(false)

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function submit(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.content.trim()) return
    setSaving(true)
    const exp = {
      id: `exp-${Date.now()}`,
      placeId,
      ...form,
      addedBy: form.addedBy.trim() || 'Anonymous Traveller',
      upvotes: 0,
      createdAt: Date.now(),
    }
    saveExperience(exp)
    onAdd(exp)
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl bg-white dark:bg-gray-800 p-6 shadow-2xl"
      >
        <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
          Share Your Experience
        </h3>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">
              Category
            </label>
            <div className="flex gap-2 flex-wrap">
              {Object.entries(CAT_META).map(([k, v]) => (
                <button
                  key={k} type="button"
                  onClick={() => set('category', k)}
                  className="text-xs px-3 py-1.5 rounded-full transition-all font-medium"
                  style={{
                    background: form.category === k ? v.color : `${v.color}20`,
                    color: form.category === k ? '#fff' : v.color,
                  }}
                >
                  {v.icon} {v.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Title *</label>
            <input
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="e.g. Start hiking at midnight for sunrise"
              required
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Your experience *</label>
            <textarea
              value={form.content}
              onChange={e => set('content', e.target.value)}
              rows={4}
              placeholder="Share tips, hidden gems, or things you wish you knew before visiting…"
              required
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Your name (optional)</label>
            <input
              value={form.addedBy}
              onChange={e => set('addedBy', e.target.value)}
              placeholder="Anonymous Traveller"
              className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #E8A838, #E76F51)' }}
            >
              Share Experience
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function ExperiencesSection({ placeId }) {
  const [experiences, setExperiences] = useState([])
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const seed = SEED_EXPERIENCES.filter(e => e.placeId === placeId)
    const user = getExperiencesForPlace(placeId)
    const merged = [...seed]
    user.forEach(u => { if (!merged.find(e => e.id === u.id)) merged.push(u) })
    merged.sort((a, b) => b.upvotes - a.upvotes)
    setExperiences(merged)
  }, [placeId])

  function handleUpvote(id) {
    upvoteExperience(id)
    setExperiences(prev => prev.map(e => e.id === id ? { ...e, upvotes: e.upvotes + 1 } : e))
  }

  function handleAdd(exp) {
    setExperiences(prev => [exp, ...prev])
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-10"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
            Traveller Experiences
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Tips, hidden gems, and stories from real visitors
          </p>
        </div>
        <motion.button
          onClick={() => setShowModal(true)}
          whileTap={{ scale: 0.93 }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
          style={{ background: 'linear-gradient(135deg, #6366f1, #2A9D8F)' }}
        >
          + Share Experience
        </motion.button>
      </div>

      {experiences.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-10 text-center">
          <div className="text-4xl mb-3">✍️</div>
          <p className="text-gray-500 dark:text-gray-400 mb-4">No experiences shared yet. Be the first!</p>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{ background: '#6366f1' }}
          >
            Share yours →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <ExperienceCard exp={exp} onUpvote={handleUpvote} />
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showModal && (
          <AddExperienceModal
            placeId={placeId}
            onClose={() => setShowModal(false)}
            onAdd={handleAdd}
          />
        )}
      </AnimatePresence>
    </motion.section>
  )
}
