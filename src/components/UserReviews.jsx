import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getReviewsForPlace, saveReview, upvoteReview } from '../utils/storage'
import { SEED_REVIEWS } from '../data/seed-services'
import { saveImage, getImage } from '../utils/db'
import compressImage from 'browser-image-compression'

/* ── rating dimensions ──────────────────────────────────────────────────── */
const DIMS = [
  { key: 'overall',       label: 'Overall',       icon: '⭐' },
  { key: 'scenery',       label: 'Scenery',        icon: '🏔️' },
  { key: 'food',          label: 'Food',           icon: '🍜' },
  { key: 'transport',     label: 'Transport',      icon: '🚂' },
  { key: 'accommodation', label: 'Stay',           icon: '🏡' },
]

const ALL_TAGS = [
  'Must Visit', 'Photography Spot', 'Bucket List', 'Family Friendly',
  'Budget Friendly', 'Luxury', 'Romantic', 'Adventure', 'Historical',
  'Famous Food', 'Off-the-beaten-path', 'Sunrise Essential', 'Nighttime Experience',
  'Book in Advance', 'Crowded in Peak', 'Physical Challenge',
]

/* ── star display ───────────────────────────────────────────────────────── */
function Stars({ value, max = 5, size = 'sm', interactive = false, onChange }) {
  const [hover, setHover] = useState(0)
  const display = interactive ? hover || value : value
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => {
        const filled = i < display
        return (
          <motion.span
            key={i}
            className={`${size === 'lg' ? 'text-2xl' : size === 'md' ? 'text-lg' : 'text-sm'} cursor-${interactive ? 'pointer' : 'default'} select-none`}
            style={{ color: filled ? '#E8A838' : '#374151', filter: filled ? 'drop-shadow(0 0 4px #E8A83888)' : 'none' }}
            whileHover={interactive ? { scale: 1.3 } : {}}
            whileTap={interactive ? { scale: 0.9 } : {}}
            onClick={interactive ? () => onChange?.(i + 1) : undefined}
            onMouseEnter={interactive ? () => setHover(i + 1) : undefined}
            onMouseLeave={interactive ? () => setHover(0) : undefined}
          >
            ★
          </motion.span>
        )
      })}
    </div>
  )
}

/* ── aggregate bar for one dimension ───────────────────────────────────── */
function RatingBar({ label, icon, value, count }) {
  const pct = (value / 5) * 100
  const color = value >= 4.5 ? '#10b981' : value >= 3.5 ? '#2A9D8F' : value >= 2.5 ? '#E8A838' : '#E76F51'
  return (
    <div className="flex items-center gap-3">
      <span className="text-base flex-shrink-0">{icon}</span>
      <span className="text-xs text-gray-400 w-20 flex-shrink-0">{label}</span>
      <div className="flex-1 h-2 rounded-full bg-gray-800 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      <span className="text-xs font-bold text-white w-8 flex-shrink-0">{value.toFixed(1)}</span>
    </div>
  )
}

/* ── single review card ─────────────────────────────────────────────────── */
function ReviewCard({ review, onHelpful }) {
  const [voted, setVoted] = useState(false)
  const [helpCount, setHelpCount] = useState(review.helpful || 0)
  const [photos, setPhotos] = useState([])
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    if (review.photoIds?.length) {
      Promise.all(review.photoIds.map(id => getImage(id))).then(imgs => setPhotos(imgs.filter(Boolean)))
    }
  }, [review.photoIds])

  function markHelpful() {
    if (voted) return
    setVoted(true)
    setHelpCount(c => c + 1)
    onHelpful(review.id)
  }

  const overall = review.ratings?.overall || 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-gray-700/60 bg-gray-900/60 p-5"
    >
      {/* Author + date + overall */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 text-white"
            style={{ background: `hsl(${review.author.charCodeAt(0) * 5 % 360}, 60%, 45%)` }}
          >
            {review.author[0].toUpperCase()}
          </div>
          <div>
            <div className="font-semibold text-sm text-white">{review.author}</div>
            <div className="text-xs text-gray-500">{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Stars value={overall} />
          <span className="text-xs font-bold text-amber-400">{overall}.0</span>
        </div>
      </div>

      {/* Review text */}
      <p className="text-sm text-gray-300 leading-relaxed mb-4">{review.text}</p>

      {/* Rating breakdown (compact) */}
      {review.ratings && (
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mb-4">
          {DIMS.filter(d => d.key !== 'overall').map(d => (
            <div key={d.key} className="flex items-center gap-2">
              <span className="text-xs">{d.icon}</span>
              <span className="text-xs text-gray-500 w-16">{d.label}</span>
              <Stars value={review.ratings[d.key] || 0} size="xs" />
            </div>
          ))}
        </div>
      )}

      {/* Tags */}
      {review.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {review.tags.map(tag => (
            <span
              key={tag}
              className="text-xs px-2.5 py-0.5 rounded-full font-medium"
              style={{ background: '#E8A83820', color: '#E8A838', border: '1px solid #E8A83830' }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Photos */}
      {photos.length > 0 && (
        <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-hide">
          {photos.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Photo ${i + 1}`}
              onClick={() => setLightbox(src)}
              className="h-20 w-28 object-cover rounded-xl flex-shrink-0 cursor-pointer hover:scale-105 transition-transform"
            />
          ))}
        </div>
      )}

      {/* Helpful */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-800">
        <span className="text-xs text-gray-500">{helpCount} found this helpful</span>
        <motion.button
          onClick={markHelpful}
          whileTap={{ scale: 0.85 }}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all"
          style={{
            background: voted ? '#10b98120' : 'transparent',
            color: voted ? '#10b981' : '#6b7280',
            border: `1px solid ${voted ? '#10b981' : '#374151'}`,
          }}
        >
          {voted ? '✓ Helpful' : '👍 Helpful'}
        </motion.button>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.9)' }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              src={lightbox}
              initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.85 }}
              className="max-w-full max-h-full rounded-2xl object-contain"
              onClick={e => e.stopPropagation()}
            />
            <button className="absolute top-4 right-4 text-white text-2xl" onClick={() => setLightbox(null)}>✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ── add review modal ───────────────────────────────────────────────────── */
function AddReviewModal({ placeId, onClose, onAdd }) {
  const fileRef = useRef(null)
  const [form, setForm] = useState({
    author: '',
    ratings: { overall: 0, scenery: 0, food: 0, transport: 0, accommodation: 0 },
    text: '',
    tags: [],
  })
  const [photos, setPhotos] = useState([])  // { file, preview, id }
  const [uploading, setUploading] = useState(false)
  const [step, setStep] = useState(0)  // 0=rate, 1=write, 2=photos

  function setRating(key, val) {
    setForm(f => ({ ...f, ratings: { ...f.ratings, [key]: val } }))
  }
  function toggleTag(tag) {
    setForm(f => ({
      ...f,
      tags: f.tags.includes(tag) ? f.tags.filter(t => t !== tag) : [...f.tags, tag],
    }))
  }

  async function handlePhotos(e) {
    const files = Array.from(e.target.files || []).slice(0, 5)
    const results = []
    for (const file of files) {
      try {
        const compressed = await compressImage(file, { maxSizeMB: 0.5, maxWidthOrHeight: 1200, useWebWorker: true })
        const reader = new FileReader()
        const dataUrl = await new Promise(res => { reader.onload = e => res(e.target.result); reader.readAsDataURL(compressed) })
        const id = `photo-rev-${Date.now()}-${Math.random().toString(36).slice(2)}`
        await saveImage(id, dataUrl)
        results.push({ preview: dataUrl, id })
      } catch {}
    }
    setPhotos(prev => [...prev, ...results].slice(0, 5))
  }

  async function submit() {
    if (!form.ratings.overall) return
    setUploading(true)
    const review = {
      id: `rev-${Date.now()}`,
      placeId,
      author: form.author.trim() || 'Anonymous Traveller',
      date: new Date().toISOString().slice(0, 10),
      ratings: form.ratings,
      text: form.text.trim(),
      tags: form.tags,
      photoIds: photos.map(p => p.id),
      helpful: 0,
    }
    saveReview(review)
    onAdd({ ...review, photos: photos.map(p => p.preview) })
    onClose()
  }

  const steps = ['Rate', 'Write', 'Photos']

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-gray-900 border border-gray-700 p-6 max-h-[90vh] overflow-y-auto"
      >
        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-6">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                style={{
                  background: i <= step ? '#E8A838' : '#374151',
                  color: i <= step ? '#000' : '#6b7280',
                }}
              >
                {i < step ? '✓' : i + 1}
              </div>
              <span className={`text-xs font-medium ${i === step ? 'text-white' : 'text-gray-500'}`}>{s}</span>
              {i < steps.length - 1 && <div className="w-6 h-px" style={{ background: i < step ? '#E8A838' : '#374151' }} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* STEP 0 — Rate */}
          {step === 0 && (
            <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
              <h3 className="font-display text-xl font-bold text-white mb-5">How was your visit?</h3>
              <div className="space-y-5">
                {DIMS.map(d => (
                  <div key={d.key} className="flex items-center gap-4">
                    <span className="text-xl w-8 flex-shrink-0">{d.icon}</span>
                    <span className="text-sm text-gray-300 w-28 flex-shrink-0">{d.label}</span>
                    <Stars value={form.ratings[d.key]} size="lg" interactive onChange={v => setRating(d.key, v)} />
                    {form.ratings[d.key] > 0 && (
                      <span className="text-sm font-bold text-amber-400 ml-1">{form.ratings[d.key]}.0</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 1 — Write */}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
              <h3 className="font-display text-xl font-bold text-white">Tell others about it</h3>

              <div>
                <label className="text-sm font-medium text-gray-400 block mb-2">Your experience</label>
                <textarea
                  value={form.text}
                  onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
                  rows={4}
                  placeholder="What did you love? Any tips? What surprised you?"
                  className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-400 block mb-2">Tags (select all that apply)</label>
                <div className="flex flex-wrap gap-2">
                  {ALL_TAGS.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className="text-xs px-3 py-1.5 rounded-full transition-all font-medium border"
                      style={{
                        background: form.tags.includes(tag) ? '#E8A838' : 'transparent',
                        color: form.tags.includes(tag) ? '#000' : '#9ca3af',
                        borderColor: form.tags.includes(tag) ? '#E8A838' : '#374151',
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-400 block mb-1">Your name (optional)</label>
                <input
                  value={form.author}
                  onChange={e => setForm(f => ({ ...f, author: e.target.value }))}
                  placeholder="Anonymous Traveller"
                  className="w-full rounded-xl border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 2 — Photos */}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
              <h3 className="font-display text-xl font-bold text-white">Add your photos</h3>
              <p className="text-sm text-gray-400">Share up to 5 photos from your visit</p>

              <input ref={fileRef} type="file" multiple accept="image/*" onChange={handlePhotos} className="hidden" />

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => fileRef.current?.click()}
                className="w-full py-6 rounded-2xl border-2 border-dashed border-gray-700 flex flex-col items-center gap-2 hover:border-primary transition-colors"
              >
                <span className="text-3xl">📷</span>
                <span className="text-sm text-gray-400">Click to add photos</span>
                <span className="text-xs text-gray-600">Max 5 photos · Auto-compressed</span>
              </motion.button>

              {photos.length > 0 && (
                <div className="flex gap-3 flex-wrap">
                  {photos.map((p, i) => (
                    <div key={i} className="relative">
                      <img src={p.preview} alt="" className="w-20 h-20 object-cover rounded-xl" />
                      <button
                        onClick={() => setPhotos(prev => prev.filter((_, j) => j !== i))}
                        className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <button
              onClick={() => setStep(s => s - 1)}
              className="px-5 py-3 rounded-xl border border-gray-700 text-sm font-medium text-gray-300"
            >
              ← Back
            </button>
          )}
          <motion.button
            onClick={step === 2 ? submit : () => setStep(s => s + 1)}
            whileTap={{ scale: 0.95 }}
            disabled={step === 0 && !form.ratings.overall}
            className="flex-1 px-5 py-3 rounded-xl text-sm font-bold text-white disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg, #E8A838, #E76F51)' }}
          >
            {step === 2 ? (uploading ? 'Submitting…' : '🎉 Post Review') : 'Continue →'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ══ main component ═══════════════════════════════════════════════════════════ */
export default function UserReviews({ placeId }) {
  const [reviews, setReviews] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [sort, setSort] = useState('helpful')

  useEffect(() => {
    const seed = SEED_REVIEWS.filter(r => r.placeId === placeId)
    const user = getReviewsForPlace(placeId)
    const merged = [...seed]
    user.forEach(u => { if (!merged.find(r => r.id === u.id)) merged.push(u) })
    setReviews(merged)
  }, [placeId])

  const sorted = [...reviews].sort((a, b) =>
    sort === 'helpful' ? (b.helpful || 0) - (a.helpful || 0) : new Date(b.date) - new Date(a.date)
  )

  // Aggregate ratings
  const avg = key => {
    const vals = reviews.map(r => r.ratings?.[key] || 0).filter(v => v > 0)
    return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0
  }

  const overallAvg = avg('overall')

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-10 rounded-3xl overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0f172a, #111827)' }}
    >
      {/* Header */}
      <div className="px-6 pt-7 pb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white mb-1">Visitor Reviews</h2>
          {reviews.length > 0 && (
            <div className="flex items-center gap-2">
              <Stars value={Math.round(overallAvg)} size="md" />
              <span className="text-lg font-bold text-amber-400">{overallAvg.toFixed(1)}</span>
              <span className="text-sm text-gray-400">({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})</span>
            </div>
          )}
        </div>
        <motion.button
          onClick={() => setShowModal(true)}
          whileTap={{ scale: 0.93 }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #E8A838, #E76F51)' }}
        >
          ✍️ Write Review
        </motion.button>
      </div>

      {reviews.length > 0 && (
        <div className="px-6 pb-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Rating bars */}
          <div className="space-y-3">
            {DIMS.map(d => (
              <RatingBar key={d.key} {...d} value={avg(d.key)} count={reviews.length} />
            ))}
          </div>

          {/* Tag cloud */}
          <div>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Travellers say</div>
            <div className="flex flex-wrap gap-2">
              {(() => {
                const tagCounts = {}
                reviews.forEach(r => r.tags?.forEach(t => { tagCounts[t] = (tagCounts[t] || 0) + 1 }))
                return Object.entries(tagCounts)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 12)
                  .map(([tag, count]) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full font-medium"
                      style={{
                        background: `rgba(232,168,56,${Math.min(0.1 + count * 0.08, 0.4)})`,
                        color: '#E8A838',
                        border: '1px solid rgba(232,168,56,0.25)',
                      }}
                    >
                      {tag} ·{count}
                    </span>
                  ))
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Sort */}
      {reviews.length > 1 && (
        <div className="px-6 pb-4 flex gap-2">
          {['helpful', 'newest'].map(s => (
            <button
              key={s}
              onClick={() => setSort(s)}
              className="text-xs px-3 py-1.5 rounded-full font-medium transition-all capitalize"
              style={{
                background: sort === s ? '#E8A838' : '#374151',
                color: sort === s ? '#000' : '#9ca3af',
              }}
            >
              {s === 'helpful' ? '👍 Most Helpful' : '🕐 Newest'}
            </button>
          ))}
        </div>
      )}

      {/* Review cards */}
      <div className="px-6 pb-7 space-y-4">
        {sorted.length === 0 ? (
          <div className="text-center py-10">
            <div className="text-4xl mb-3">✍️</div>
            <p className="text-gray-400 text-sm mb-4">No reviews yet — be the first!</p>
            <button
              onClick={() => setShowModal(true)}
              className="px-5 py-2.5 rounded-xl text-sm font-bold text-white"
              style={{ background: '#E8A838' }}
            >
              Write a Review →
            </button>
          </div>
        ) : (
          sorted.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <ReviewCard
                review={r}
                onHelpful={id => {
                  upvoteReview(id)
                  setReviews(prev => prev.map(rv => rv.id === id ? { ...rv, helpful: (rv.helpful || 0) + 1 } : rv))
                }}
              />
            </motion.div>
          ))
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <AddReviewModal
            placeId={placeId}
            onClose={() => setShowModal(false)}
            onAdd={r => setReviews(prev => [r, ...prev])}
          />
        )}
      </AnimatePresence>
    </motion.section>
  )
}
