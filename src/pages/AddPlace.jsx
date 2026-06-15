import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import imageCompression from 'browser-image-compression'
import { motion, AnimatePresence } from 'framer-motion'
import { usePlaces } from '../context/PlacesContext'
import { saveImage } from '../utils/db'
import { COUNTRIES, CATEGORIES } from '../utils/countries'

// Fix Leaflet icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow })

function LocationPicker({ onPick, position }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng)
    },
  })
  return position ? <Marker position={position} /> : null
}

function Toast({ message, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed top-20 right-4 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2"
    >
      ✅ {message}
      <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100">✕</button>
    </motion.div>
  )
}

const STEPS = ['Basic Info', 'Location', 'Photos']

const emptyForm = {
  name: '',
  country: '',
  city: '',
  category: '',
  description: '',
  bestTimeToVisit: '',
  lat: '',
  lng: '',
}

export default function AddPlace() {
  const { addLocalPlace } = usePlaces()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(emptyForm)
  const [position, setPosition] = useState(null)
  const [images, setImages] = useState([]) // [{id, preview}]
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)
  const fileInputRef = useRef(null)

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  const validateStep0 = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.country) e.country = 'Country is required'
    if (!form.category) e.category = 'Category is required'
    if (!form.description.trim()) e.description = 'Description is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep1 = () => {
    const e = {}
    if (!form.lat || !form.lng) e.location = 'Please select a location on the map'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (step === 0 && !validateStep0()) return
    if (step === 1 && !validateStep1()) return
    setErrors({})
    setStep((s) => s + 1)
  }

  const handlePick = (lat, lng) => {
    setPosition([lat, lng])
    set('lat', lat.toFixed(6))
    set('lng', lng.toFixed(6))
  }

  const handleFiles = async (files) => {
    const toAdd = Array.from(files).slice(0, 5 - images.length)
    for (const file of toAdd) {
      try {
        const compressed = await imageCompression(file, {
          maxSizeMB: 0.5,
          maxWidthOrHeight: 1920,
          useWebWorker: true,
        })
        await new Promise((resolve) => {
          const reader = new FileReader()
          reader.onload = (e) => {
            const dataUrl = e.target.result
            const id = `img-${Date.now()}-${Math.random().toString(36).slice(2)}`
            setImages((prev) => [...prev, { id, preview: dataUrl }])
            resolve()
          }
          reader.readAsDataURL(compressed)
        })
      } catch (err) {
        console.error('Image compression failed', err)
      }
    }
  }

  const removeImage = (id) => setImages((prev) => prev.filter((i) => i.id !== id))

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      // Save images to IndexedDB
      for (const img of images) {
        await saveImage(img.id, img.preview)
      }

      const id = `local-${Date.now()}`
      const place = {
        id,
        name: form.name.trim(),
        country: form.country,
        city: form.city.trim(),
        category: form.category,
        description: form.description.trim(),
        bestTimeToVisit: form.bestTimeToVisit.trim(),
        lat: parseFloat(form.lat),
        lng: parseFloat(form.lng),
        images: images.map((i) => i.id),
        addedBy: 'User',
        isSeeded: false,
        createdAt: Date.now(),
      }
      addLocalPlace(place)
      setToast('Place added successfully!')
      setTimeout(() => navigate(`/place/${id}`), 1500)
    } catch (err) {
      console.error(err)
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all'
  const labelClass = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5'
  const errorClass = 'text-xs text-red-500 mt-1'

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10">
      <AnimatePresence>
        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      </AnimatePresence>

      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Add a Place
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Share a destination you love with the community
          </p>
        </div>

        {/* Local-only banner */}
        <div className="mb-6 bg-secondary/10 dark:bg-secondary/5 border border-secondary/30 rounded-xl p-4 text-sm text-secondary">
          <strong>ℹ️ Local-only (Phase 1):</strong> Your place will be saved in your browser.
          In Phase 2, you'll be able to sync it to the community database via Supabase.
        </div>

        {/* Progress */}
        <div className="flex items-center mb-8">
          {STEPS.map((label, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors ${
                    i < step
                      ? 'bg-primary border-primary text-white'
                      : i === step
                      ? 'bg-white dark:bg-gray-800 border-primary text-primary'
                      : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400'
                  }`}
                >
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-xs mt-1 font-medium ${i === step ? 'text-primary' : 'text-gray-400'}`}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 mt-[-18px] transition-colors ${i < step ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step panels */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm p-6 md:p-8">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                <div>
                  <label className={labelClass}>Place Name *</label>
                  <input className={inputClass} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. Santorini Caldera" />
                  {errors.name && <p className={errorClass}>{errors.name}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Country *</label>
                    <select className={inputClass} value={form.country} onChange={(e) => set('country', e.target.value)}>
                      <option value="">Select country</option>
                      {COUNTRIES.map((c) => (
                        <option key={c.code} value={c.name}>{c.flag} {c.name}</option>
                      ))}
                    </select>
                    {errors.country && <p className={errorClass}>{errors.country}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>City / Region</label>
                    <input className={inputClass} value={form.city} onChange={(e) => set('city', e.target.value)} placeholder="Optional" />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Category *</label>
                  <select className={inputClass} value={form.category} onChange={(e) => set('category', e.target.value)}>
                    <option value="">Select category</option>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.category && <p className={errorClass}>{errors.category}</p>}
                </div>
                <div>
                  <label className={labelClass}>Description *</label>
                  <textarea
                    className={`${inputClass} min-h-[100px] resize-none`}
                    value={form.description}
                    onChange={(e) => set('description', e.target.value)}
                    placeholder="Describe what makes this place special (2-3 sentences)..."
                    rows={4}
                  />
                  {errors.description && <p className={errorClass}>{errors.description}</p>}
                </div>
                <div>
                  <label className={labelClass}>Best Time to Visit</label>
                  <input className={inputClass} value={form.bestTimeToVisit} onChange={(e) => set('bestTimeToVisit', e.target.value)} placeholder="e.g. April–June" />
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Click on the map to drop a pin at the exact location.
                </p>
                <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 h-72">
                  <MapContainer center={[20, 0]} zoom={2} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <LocationPicker onPick={handlePick} position={position} />
                  </MapContainer>
                </div>
                {errors.location && <p className={errorClass}>{errors.location}</p>}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Latitude</label>
                    <input
                      className={inputClass}
                      value={form.lat}
                      onChange={(e) => {
                        set('lat', e.target.value)
                        const lat = parseFloat(e.target.value)
                        if (!isNaN(lat) && form.lng) setPosition([lat, parseFloat(form.lng)])
                      }}
                      placeholder="e.g. 35.6762"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Longitude</label>
                    <input
                      className={inputClass}
                      value={form.lng}
                      onChange={(e) => {
                        set('lng', e.target.value)
                        const lng = parseFloat(e.target.value)
                        if (!isNaN(lng) && form.lat) setPosition([parseFloat(form.lat), lng])
                      }}
                      placeholder="e.g. 139.6503"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Add up to 5 photos. Each will be compressed to ≤500KB automatically.
                </p>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files) }}
                  className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                    images.length >= 5
                      ? 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/30 cursor-not-allowed'
                      : 'border-primary/40 hover:border-primary bg-primary/5 hover:bg-primary/10'
                  }`}
                >
                  <div className="text-3xl mb-2">📷</div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                    {images.length >= 5 ? 'Maximum 5 photos reached' : 'Click or drag photos here'}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG, WebP up to 10MB each</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFiles(e.target.files)}
                    disabled={images.length >= 5}
                  />
                </div>

                {images.length > 0 && (
                  <div className="grid grid-cols-3 gap-3">
                    {images.map((img) => (
                      <div key={img.id} className="relative rounded-xl overflow-hidden aspect-square bg-gray-100 dark:bg-gray-800">
                        <img src={img.preview} alt="" className="w-full h-full object-cover" />
                        <button
                          onClick={() => removeImage(img.id)}
                          className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white text-xs flex items-center justify-center hover:bg-black/80 transition-colors"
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

          {/* Navigation buttons */}
          <div className={`flex mt-8 ${step > 0 ? 'justify-between' : 'justify-end'}`}>
            {step > 0 && (
              <button
                onClick={() => setStep((s) => s - 1)}
                className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                ← Back
              </button>
            )}
            {step < 2 ? (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-primary text-white font-medium text-sm hover:bg-primary/90 transition-colors"
              >
                Next →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-6 py-2.5 rounded-xl bg-primary text-white font-medium text-sm hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center gap-2"
              >
                {submitting ? '⏳ Saving...' : '✅ Submit Place'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
