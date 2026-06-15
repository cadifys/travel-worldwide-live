import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { saveService } from '../utils/storage'

const SERVICE_TYPES = [
  { id: 'homestay',   icon: '🏡', label: 'Homestay / B&B',      desc: 'Private rooms or whole home with local hosting' },
  { id: 'restaurant', icon: '🍽️', label: 'Restaurant / Café',   desc: 'Local eateries, cafés, or street food stalls' },
  { id: 'guide',      icon: '🧭', label: 'Tour Guide',           desc: 'Guided tours, trekking, or cultural experiences' },
  { id: 'activity',   icon: '🏄', label: 'Activity / Adventure', desc: 'Sports, workshops, cooking classes, etc.' },
  { id: 'transport',  icon: '🚌', label: 'Transport',            desc: 'Private taxis, shuttles, or vehicle hire' },
  { id: 'shop',       icon: '🛍️', label: 'Shop / Market',        desc: 'Handicrafts, souvenirs, local produce' },
  { id: 'wellness',   icon: '🧘', label: 'Wellness / Spa',       desc: 'Yoga retreats, spas, massage, ayurveda' },
]

const AMENITY_SUGGESTIONS = {
  homestay:   ['Breakfast included', 'WiFi', 'Air conditioning', 'Kitchen access', 'Parking', 'Airport pickup', 'Laundry', 'Pet friendly', 'Mountain view', 'Sea view'],
  restaurant: ['Vegetarian options', 'Vegan options', 'English menu', 'Outdoor seating', 'Reservations', 'Live music', 'Family friendly', 'Delivery', 'BYOB'],
  guide:      ['English speaking', 'Skip-the-line', 'Private tour', 'Group tour', 'Photography tips', 'Safety equipment', 'Insurance included', 'Pickup service'],
  activity:   ['All levels welcome', 'Equipment included', 'English speaking', 'Family friendly', 'Max group size', 'Insurance', 'Photos/video'],
  transport:  ['AC', 'WiFi on board', 'Luggage storage', 'Child seat', 'Wheelchair accessible', 'Fixed price', 'App booking'],
  shop:       ['Fixed price', 'Custom orders', 'International shipping', 'Gift wrapping', 'Credit cards'],
  wellness:   ['Appointment needed', 'Walk-ins welcome', 'English speaking', 'Private room', 'Couples sessions', 'Traditional methods'],
}

const STEPS = ['Type', 'Details', 'Pricing', 'Contact', 'Review']

function StepIndicator({ current }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {STEPS.map((label, i) => (
        <div key={i} className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300"
            style={{
              background: i <= current ? 'var(--color-primary)' : 'var(--color-surface)',
              color: i <= current ? '#fff' : 'var(--color-text-muted)',
              border: `2px solid ${i <= current ? 'var(--color-primary)' : 'var(--color-border)'}`,
            }}
          >
            {i < current ? '✓' : i + 1}
          </div>
          <span className={`text-xs font-medium hidden sm:block ${i === current ? 'text-primary' : 'text-gray-400'}`}>
            {label}
          </span>
          {i < STEPS.length - 1 && (
            <div
              className="flex-1 h-px w-6 sm:w-12 transition-all"
              style={{ background: i < current ? 'var(--color-primary)' : 'var(--color-border)' }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default function AddService() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const prefilledPlace = searchParams.get('place') || ''

  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    type: '',
    name: '',
    description: '',
    placeId: prefilledPlace,
    placeName: '',
    priceRange: '',
    amenities: [],
    contact: { phone: '', whatsapp: '', email: '', website: '' },
    address: '',
    addedBy: '',
    verifiedOwner: false,
  })
  const [submitted, setSubmitted] = useState(false)

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }
  function setContact(k, v) { setForm(f => ({ ...f, contact: { ...f.contact, [k]: v } })) }
  function toggleAmenity(a) {
    setForm(f => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter(x => x !== a) : [...f.amenities, a],
    }))
  }

  function next() { setStep(s => Math.min(s + 1, STEPS.length - 1)) }
  function back() { setStep(s => Math.max(s - 1, 0)) }

  function submit() {
    const service = {
      ...form,
      id: `svc-${Date.now()}`,
      upvotes: 0,
      images: [],
      createdAt: Date.now(),
    }
    saveService(service)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: 2, duration: 0.4 }}
            className="text-6xl mb-6"
          >
            🎉
          </motion.div>
          <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-3">
            Service Listed!
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            Thank you for contributing to WanderMap. Your listing is now live and helping travellers discover {form.name}.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate(form.placeId ? `/place/${form.placeId}` : '/')}
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white"
              style={{ background: 'var(--color-primary)' }}
            >
              View Place →
            </button>
            <button
              onClick={() => { setSubmitted(false); setStep(0); setForm(f => ({ ...f, name: '', description: '' })) }}
              className="px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Add Another
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  const amenitySuggestions = AMENITY_SUGGESTIONS[form.type] || []

  return (
    <div className="min-h-screen pt-20 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            List Your Service
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Help travellers discover your homestay, restaurant, guided tour, or activity.
          </p>
        </motion.div>

        <StepIndicator current={step} />

        <AnimatePresence mode="wait">
          {/* STEP 0 — Choose type */}
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
              <h2 className="font-semibold text-lg text-gray-900 dark:text-white mb-4">What are you offering?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICE_TYPES.map(t => (
                  <motion.button
                    key={t.id}
                    onClick={() => { set('type', t.id); next() }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="text-left p-4 rounded-2xl border-2 transition-all"
                    style={{
                      borderColor: form.type === t.id ? 'var(--color-primary)' : 'var(--color-border)',
                      background: form.type === t.id ? 'var(--color-primary)10' : 'var(--color-surface)',
                    }}
                  >
                    <div className="text-2xl mb-2">{t.icon}</div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.label}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t.desc}</div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 1 — Details */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="space-y-5">
              <h2 className="font-semibold text-lg text-gray-900 dark:text-white">Tell us about your service</h2>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Business / Service Name *</label>
                <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Yamamoto Fuji Guesthouse" required
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Place / Destination (ID or name) *</label>
                <input value={form.placeName} onChange={e => set('placeName', e.target.value)} placeholder="e.g. Mount Fuji, Japan"
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary" />
                {prefilledPlace && (
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">✓ Pre-filled from place page: {prefilledPlace}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Description *</label>
                <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={4}
                  placeholder="Describe what makes your service special. Include experience, language skills, unique features…" required
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Address / Meeting point</label>
                <input value={form.address} onChange={e => set('address', e.target.value)} placeholder="Full address or meeting location"
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>

              {/* Amenities */}
              {amenitySuggestions.length > 0 && (
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-2">Amenities / Features</label>
                  <div className="flex flex-wrap gap-2">
                    {amenitySuggestions.map(a => (
                      <button key={a} type="button" onClick={() => toggleAmenity(a)}
                        className="text-xs px-3 py-1.5 rounded-full transition-all font-medium border"
                        style={{
                          background: form.amenities.includes(a) ? 'var(--color-primary)' : 'transparent',
                          color: form.amenities.includes(a) ? '#fff' : 'var(--color-text-muted)',
                          borderColor: form.amenities.includes(a) ? 'var(--color-primary)' : 'var(--color-border)',
                        }}
                      >{a}</button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* STEP 2 — Pricing */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="space-y-5">
              <h2 className="font-semibold text-lg text-gray-900 dark:text-white">Pricing</h2>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Price range *</label>
                <input value={form.priceRange} onChange={e => set('priceRange', e.target.value)}
                  placeholder="e.g. ¥6,000–¥9,000/night (~$40–60) or $25/person"
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary" />
                <p className="text-xs text-gray-400 mt-1">Include currency and period (per night, per person, per tour). Add USD equivalent if in local currency.</p>
              </div>
              <div className="rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4">
                <p className="text-sm text-amber-800 dark:text-amber-200 font-medium mb-1">💡 Pricing tips</p>
                <ul className="text-xs text-amber-700 dark:text-amber-300 space-y-1">
                  <li>• Be transparent — hidden fees turn travellers away</li>
                  <li>• Include what's in the price (meals, gear, transport)</li>
                  <li>• Show both local currency and USD equivalent</li>
                </ul>
              </div>
            </motion.div>
          )}

          {/* STEP 3 — Contact */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="space-y-5">
              <h2 className="font-semibold text-lg text-gray-900 dark:text-white">Contact Information</h2>

              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Phone number</label>
                <input value={form.contact.phone} onChange={e => setContact('phone', e.target.value)} placeholder="+81 544 27 1234"
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">WhatsApp number</label>
                <input value={form.contact.whatsapp} onChange={e => setContact('whatsapp', e.target.value)} placeholder="+81 80 1234 5678 (with country code)"
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Email</label>
                <input type="email" value={form.contact.email} onChange={e => setContact('email', e.target.value)} placeholder="you@example.com"
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Website (optional)</label>
                <input type="url" value={form.contact.website} onChange={e => setContact('website', e.target.value)} placeholder="https://yourwebsite.com"
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1">Your name (as shown on listing)</label>
                <input value={form.addedBy} onChange={e => set('addedBy', e.target.value)} placeholder="Your name or business name"
                  className="w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-4 py-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.verifiedOwner} onChange={e => set('verifiedOwner', e.target.checked)}
                  className="w-4 h-4 rounded accent-primary" />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  I am the owner/operator of this service (shows verified badge)
                </span>
              </label>
            </motion.div>
          )}

          {/* STEP 4 — Review */}
          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="space-y-4">
              <h2 className="font-semibold text-lg text-gray-900 dark:text-white">Review &amp; Submit</h2>

              <div className="rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="bg-gray-50 dark:bg-gray-800 p-4 flex items-center gap-3">
                  <span className="text-2xl">{SERVICE_TYPES.find(t => t.id === form.type)?.icon}</span>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white">{form.name || '—'}</div>
                    <div className="text-xs text-gray-500">{SERVICE_TYPES.find(t => t.id === form.type)?.label} · {form.placeName || form.placeId || '—'}</div>
                  </div>
                  {form.verifiedOwner && (
                    <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">✓ Verified</span>
                  )}
                </div>
                <div className="p-4 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <p><strong>Price:</strong> {form.priceRange || '—'}</p>
                  <p><strong>Description:</strong> {form.description || '—'}</p>
                  {form.address && <p><strong>Address:</strong> {form.address}</p>}
                  {form.amenities.length > 0 && (
                    <p><strong>Amenities:</strong> {form.amenities.join(', ')}</p>
                  )}
                  {(form.contact.phone || form.contact.email) && (
                    <p><strong>Contact:</strong> {[form.contact.phone, form.contact.email].filter(Boolean).join(' · ')}</p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  📌 Your listing will be saved locally and visible to anyone who visits WanderMap from this browser. In the open-source version, all data is stored in localStorage.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation buttons */}
        <div className="flex gap-3 mt-8">
          {step > 0 && (
            <motion.button onClick={back} whileTap={{ scale: 0.95 }}
              className="px-5 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-300">
              ← Back
            </motion.button>
          )}
          <motion.button
            onClick={step === STEPS.length - 1 ? submit : next}
            whileTap={{ scale: 0.95 }}
            disabled={step === 1 && !form.name.trim()}
            className="flex-1 px-5 py-3 rounded-xl text-sm font-semibold text-white disabled:opacity-50"
            style={{ background: 'linear-gradient(135deg, #E8A838, #E76F51)' }}
          >
            {step === STEPS.length - 1 ? '🎉 Submit Listing' : 'Continue →'}
          </motion.button>
        </div>
      </div>
    </div>
  )
}
