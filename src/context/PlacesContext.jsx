import { createContext, useContext, useState, useCallback } from 'react'
import seedPlaces from '../data/seed-places.json'
import extendedPlaces from '../data/seed-places-extended.json'
import {
  getFavorites,
  addFavorite,
  removeFavorite,
  getLocalPlaces,
  saveLocalPlaces,
} from '../utils/storage'

const PlacesContext = createContext(null)

export function PlacesProvider({ children }) {
  const [localPlaces, setLocalPlaces] = useState(() => getLocalPlaces())
  const [favorites, setFavorites] = useState(() => getFavorites())

  const allPlaces = [...seedPlaces, ...extendedPlaces, ...localPlaces]

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        removeFavorite(id)
        return prev.filter((f) => f !== id)
      } else {
        addFavorite(id)
        return [...prev, id]
      }
    })
  }, [])

  const addLocalPlace = useCallback((place) => {
    setLocalPlaces((prev) => {
      const updated = [...prev, place]
      saveLocalPlaces(updated)
      return updated
    })
  }, [])

  const getPlaceById = useCallback(
    (id) => allPlaces.find((p) => p.id === id) || null,
    [allPlaces]
  )

  return (
    <PlacesContext.Provider
      value={{ allPlaces, favorites, toggleFavorite, addLocalPlace, getPlaceById }}
    >
      {children}
    </PlacesContext.Provider>
  )
}

export function usePlaces() {
  const ctx = useContext(PlacesContext)
  if (!ctx) throw new Error('usePlaces must be used within PlacesProvider')
  return ctx
}
