import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import 'leaflet.markercluster/dist/MarkerCluster.Default.css'
import 'leaflet.markercluster'
import { Link } from 'react-router-dom'
import { usePlaces } from '../context/PlacesContext'
import { getCategoryIcon } from '../components/MapPin'
import { COUNTRIES, CATEGORIES } from '../utils/countries'
import FilterChips from '../components/FilterChips'

// Fix Leaflet icons
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow })

function MarkerClusterLayer({ places }) {
  const map = useMap()
  const clusterRef = useRef(null)

  useEffect(() => {
    if (clusterRef.current) {
      map.removeLayer(clusterRef.current)
    }
    const cluster = L.markerClusterGroup({
      chunkedLoading: true,
      maxClusterRadius: 60,
    })
    clusterRef.current = cluster

    places.forEach((place) => {
      const marker = L.marker([place.lat, place.lng], {
        icon: getCategoryIcon(place.category),
      })
      marker.bindPopup(`
        <div style="font-family: Inter, sans-serif; min-width: 160px;">
          <strong style="font-size: 14px;">${place.name}</strong><br/>
          <span style="color: #6b7280; font-size: 12px;">${place.category} · ${place.country}</span><br/>
          <a href="/place/${place.id}" style="color: #E8A838; font-size: 12px; font-weight: 600; text-decoration: none; display: inline-block; margin-top: 6px;">View Details →</a>
        </div>
      `)
      cluster.addLayer(marker)
    })

    map.addLayer(cluster)
    return () => {
      map.removeLayer(cluster)
    }
  }, [map, places])

  return null
}

export default function MapView() {
  const { allPlaces } = usePlaces()
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedCountries, setSelectedCountries] = useState([])
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filteredPlaces = allPlaces.filter((p) => {
    const byCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category)
    const byCountry = selectedCountries.length === 0 || selectedCountries.includes(p.country)
    return byCategory && byCountry
  })

  const toggleCategory = (c) =>
    setSelectedCategories((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    )
  const toggleCountry = (c) =>
    setSelectedCountries((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    )
  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedCountries([])
  }
  const hasFilters = selectedCategories.length > 0 || selectedCountries.length > 0

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 64px)' }}>
      {/* Top bar */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-2 flex items-center justify-between gap-4 flex-shrink-0 z-10">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            🗺️ {filteredPlaces.length} places
          </span>
          <button
            onClick={() => setFiltersOpen((v) => !v)}
            className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border transition-colors ${
              filtersOpen || hasFilters
                ? 'bg-primary text-white border-primary'
                : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-primary'
            }`}
          >
            ⚙️ Filters {hasFilters && `(${selectedCategories.length + selectedCountries.length})`}
          </button>
          {hasFilters && (
            <button onClick={clearFilters} className="text-xs text-accent hover:underline">
              Clear
            </button>
          )}
        </div>
        <Link
          to="/"
          className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
        >
          ← Discover
        </Link>
      </div>

      {/* Filter panel */}
      {filtersOpen && (
        <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 py-3 flex-shrink-0 space-y-2">
          <FilterChips
            options={CATEGORIES}
            selected={selectedCategories}
            onToggle={toggleCategory}
            label="Category"
          />
          <FilterChips
            options={COUNTRIES.map((c) => c.name)}
            selected={selectedCountries}
            onToggle={toggleCountry}
            label="Country"
          />
        </div>
      )}

      {/* Map */}
      <div className="flex-1 relative">
        <MapContainer
          center={[20, 0]}
          zoom={2}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MarkerClusterLayer places={filteredPlaces} />
        </MapContainer>
      </div>
    </div>
  )
}
