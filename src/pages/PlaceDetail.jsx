import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { motion, AnimatePresence } from 'framer-motion'
import { usePlaces } from '../context/PlacesContext'
import { getImage } from '../utils/db'
import ImageGallery from '../components/ImageGallery'
import AdSlot from '../components/AdSlot'
import JourneyAnimator from '../components/JourneyAnimator'
import RouteTimeline from '../components/RouteTimeline'
import StayFoodCost from '../components/StayFoodCost'
import NearbySpots from '../components/NearbySpots'
import ContactBooking from '../components/ContactBooking'
import NearestStations from '../components/NearestStations'
import ServiceListings from '../components/ServiceListings'
import ExperiencesSection from '../components/ExperiencesSection'
import ConnectedCities from '../components/ConnectedCities'
import RouteJourney from '../components/RouteJourney'
import UserReviews from '../components/UserReviews'
import { getCategoryIcon } from '../components/MapPin'
import { ADSENSE_CONFIG } from '../config/adsense.config'

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow })

const CATEGORY_COLORS = {
  Nature: { chip: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300', glow: 'from-green-500/20' },
  Historical: { chip: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300', glow: 'from-amber-500/20' },
  Beach: { chip: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300', glow: 'from-blue-500/20' },
  City: { chip: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300', glow: 'from-purple-500/20' },
  Food: { chip: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300', glow: 'from-orange-500/20' },
  Adventure: { chip: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300', glow: 'from-red-500/20' },
  Cultural: { chip: 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300', glow: 'from-pink-500/20' },
  Wildlife: { chip: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300', glow: 'from-yellow-500/20' },
}

function Toast({ message, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [onClose])
  return (
    <motion.div
      initial={{ opacity: 0, y: -30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.9 }}
      className="fixed top-20 right-4 z-[200] bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-5 py-3 rounded-2xl shadow-2xl text-sm font-medium flex items-center gap-2"
    >
      <span>✅</span> {message}
    </motion.div>
  )
}

const pageVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function PlaceDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getPlaceById, favorites, toggleFavorite } = usePlaces()
  const [resolvedImages, setResolvedImages] = useState([])
  const [toast, setToast] = useState(null)

  const place = getPlaceById(id)
  const isFav = place && favorites.includes(place.id)
  const catStyle = CATEGORY_COLORS[place?.category] || { chip: 'bg-gray-100 text-gray-700', glow: 'from-gray-500/10' }

  useEffect(() => {
    if (!place) return
    async function loadImages() {
      if (!place.images?.length) { setResolvedImages([]); return }
      const resolved = await Promise.all(
        place.images.map(async (imgId) => {
          if (imgId.startsWith('data:') || imgId.startsWith('http')) return imgId
          return await getImage(imgId)
        })
      )
      setResolvedImages(resolved.filter(Boolean))
    }
    loadImages()
  }, [place])

  if (!place) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="text-6xl mb-2">🗺️</div>
        <p className="text-gray-500 dark:text-gray-400">Place not found.</p>
        <button onClick={() => navigate('/')} className="text-primary hover:underline font-medium">
          ← Back to Discover
        </button>
      </div>
    )
  }

  const handleFavorite = () => {
    toggleFavorite(place.id)
    setToast(isFav ? 'Removed from saved' : 'Added to saved! ❤️')
  }

  const handleShare = async () => {
    const url = window.location.href
    if (navigator.share) {
      try { await navigator.share({ title: place.name, url }) } catch {}
    } else {
      await navigator.clipboard.writeText(url)
      setToast('Link copied!')
    }
  }

  return (
    <motion.div
      className="min-h-screen bg-gray-50 dark:bg-gray-950"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      <AnimatePresence>
        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      </AnimatePresence>

      {/* Hero — full-width image with overlay */}
      <motion.div variants={itemVariants} className="relative">
        <div className="relative overflow-hidden" style={{ maxHeight: 480 }}>
          {resolvedImages.length > 0 ? (
            <img
              src={resolvedImages[0]}
              alt={place.name}
              className="w-full object-cover"
              style={{ maxHeight: 480 }}
            />
          ) : (
            <div
              className="w-full flex items-center justify-center text-8xl"
              style={{
                height: 360,
                background: `linear-gradient(135deg, hsl(200,50%,25%), hsl(240,40%,15%))`,
              }}
            >
              📍
            </div>
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Overlaid title */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${catStyle.chip}`}>
                  {place.category}
                </span>
                {!place.isSeeded && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary/80 text-white">
                    Local-only
                  </span>
                )}
              </div>
              <h1 className="font-display text-3xl md:text-5xl font-black text-white mb-2 drop-shadow-lg">
                {place.name}
              </h1>
              <p className="text-white/80 text-lg flex items-center gap-2">
                <span>📍</span>
                {[place.city, place.country].filter(Boolean).join(', ')}
              </p>
            </motion.div>
          </div>

          {/* Action buttons (top right) */}
          <div className="absolute top-4 right-4 flex gap-2">
            <motion.button
              onClick={handleFavorite}
              whileTap={{ scale: 1.3 }}
              className={`w-11 h-11 rounded-full flex items-center justify-center text-xl shadow-lg backdrop-blur-sm transition-all ${
                isFav ? 'bg-red-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              {isFav ? '❤️' : '🤍'}
            </motion.button>
            <motion.button
              onClick={handleShare}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center text-lg shadow-lg hover:bg-white/30"
            >
              🔗
            </motion.button>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Link to="/" className="hover:text-primary transition-colors">Discover</Link>
            <span>›</span>
            <span className="text-gray-900 dark:text-white font-medium">{place.country}</span>
            <span>›</span>
            <span className="text-gray-400 truncate">{place.name}</span>
          </nav>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 pb-16">

        {/* Quick stats bar */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-3"
        >
          {place.bestTimeToVisit && (
            <div className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl px-4 py-2.5 text-sm shadow-sm">
              <span>🗓️</span>
              <span className="text-gray-500 dark:text-gray-400">Best time:</span>
              <span className="font-semibold text-gray-900 dark:text-white">{place.bestTimeToVisit}</span>
            </div>
          )}
          {place.estimatedCost?.entryFee && (
            <div className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl px-4 py-2.5 text-sm shadow-sm">
              <span>🎟️</span>
              <span className="text-gray-500 dark:text-gray-400">Entry:</span>
              <span className="font-semibold text-gray-900 dark:text-white">{place.estimatedCost.entryFee}</span>
            </div>
          )}
          {place.transport?.travelTimeFromCapital && (
            <div className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl px-4 py-2.5 text-sm shadow-sm">
              <span>⏱️</span>
              <span className="text-gray-500 dark:text-gray-400">From capital:</span>
              <span className="font-semibold text-gray-900 dark:text-white">{place.transport.travelTimeFromCapital}</span>
            </div>
          )}
          {place.estimatedCost?.budget && (
            <div className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl px-4 py-2.5 text-sm shadow-sm">
              <span>💰</span>
              <span className="text-gray-500 dark:text-gray-400">Budget/day:</span>
              <span className="font-semibold text-green-600 dark:text-green-400">{place.estimatedCost.budget.perDay}</span>
            </div>
          )}
        </motion.div>

        {/* Description */}
        <motion.div variants={itemVariants} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
          <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-3">About this Place</h2>
          <p className="text-gray-700 dark:text-gray-200 leading-relaxed text-base">
            {place.description}
          </p>
          {place.addedBy && (
            <div className="mt-4 text-xs text-gray-400 flex items-center gap-1">
              <span>✏️</span> Added by <span className="font-medium text-gray-600 dark:text-gray-300">{place.addedBy}</span>
            </div>
          )}
        </motion.div>

        {/* Image gallery (if multiple images) */}
        {resolvedImages.length > 1 && (
          <motion.div variants={itemVariants}>
            <ImageGallery images={resolvedImages} />
          </motion.div>
        )}

        {/* HOW TO REACH — always shown, handles no-data gracefully */}
        <motion.div variants={itemVariants}>
          <NearestStations place={place} />
        </motion.div>

        {/* ANIMATED STEP-BY-STEP ROUTE — running train / car / ferry */}
        <motion.div variants={itemVariants}>
          <RouteJourney place={place} />
        </motion.div>

        {/* JOURNEY ANIMATOR — 3D route animation, always shown */}
        <motion.div variants={itemVariants}>
          <JourneyAnimator place={place} />
        </motion.div>

        {/* Route Timeline */}
        {place.transport && (
          <motion.div variants={itemVariants}>
            <RouteTimeline place={place} />
          </motion.div>
        )}

        {/* Stay / Food / Cost */}
        {(place.stay?.length || place.food?.length || place.estimatedCost) && (
          <motion.div variants={itemVariants}>
            <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">Plan Your Stay</h2>
            <StayFoodCost place={place} />
          </motion.div>
        )}

        {/* Nearby Spots */}
        {(place.nearbySpotIds?.length || place.routeSpots?.length) ? (
          <motion.div variants={itemVariants}>
            <NearbySpots place={place} />
          </motion.div>
        ) : null}

        {/* Map */}
        <motion.div variants={itemVariants}>
          <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <span>🗺️</span> On the Map
          </h2>
          <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm" style={{ height: 280 }}>
            <MapContainer
              center={[place.lat, place.lng]}
              zoom={10}
              style={{ height: '100%', width: '100%' }}
              scrollWheelZoom={false}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[place.lat, place.lng]} icon={getCategoryIcon(place.category)}>
                <Popup>
                  <strong>{place.name}</strong><br />
                  {place.city && `${place.city}, `}{place.country}
                </Popup>
              </Marker>
            </MapContainer>
          </div>
          <div className="flex gap-3 mt-4 flex-wrap">
            <motion.a
              href={`https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-secondary text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-secondary/90 transition-colors shadow-md shadow-secondary/20"
            >
              🧭 Get Directions
            </motion.a>
            <motion.span
              className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 font-mono bg-gray-100 dark:bg-gray-800 px-4 py-2.5 rounded-xl"
            >
              {place.lat.toFixed(4)}, {place.lng.toFixed(4)}
            </motion.span>
          </div>
        </motion.div>

        {/* Contact & Booking */}
        {(place.contact || place.bookingLinks) && (
          <motion.div variants={itemVariants}>
            <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span>🎟️</span> Contact & Book
            </h2>
            <ContactBooking place={place} />
          </motion.div>
        )}

        {/* Help us complete this page */}
        {!place.hasDetailedInfo && (
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-r from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 border border-primary/20 rounded-2xl p-6 text-center"
          >
            <div className="text-3xl mb-2">✏️</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Help us improve this page</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Transport routes, stay options, food spots, and costs for this place haven't been added yet.
              Be the first to contribute!
            </p>
            <Link
              to="/add"
              className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-primary/90 transition-colors"
            >
              ➕ Add Information
            </Link>
          </motion.div>
        )}

        <motion.div variants={itemVariants}>
          <AdSlot slotId={ADSENSE_CONFIG.slots.PLACE_DETAIL} className="w-full" />
        </motion.div>

        {!place.isSeeded && (
          <motion.div variants={itemVariants} className="bg-secondary/10 dark:bg-secondary/5 border border-secondary/20 rounded-2xl p-4 text-sm text-secondary">
            <strong>Local-only:</strong> This place is saved in your browser. Connect the shared database (Phase 2) to share with everyone.
          </motion.div>
        )}

        {/* Community sections */}
        <motion.div variants={itemVariants}>
          <UserReviews placeId={place.id} />
        </motion.div>

        <motion.div variants={itemVariants}>
          <ServiceListings placeId={place.id} />
        </motion.div>

        <motion.div variants={itemVariants}>
          <ExperiencesSection placeId={place.id} />
        </motion.div>

        <motion.div variants={itemVariants}>
          <ConnectedCities placeId={place.id} />
        </motion.div>

        <motion.div variants={itemVariants} className="pt-2 border-t border-gray-100 dark:border-gray-800">
          <Link to="/" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-1">
            ← Back to Discover
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}
