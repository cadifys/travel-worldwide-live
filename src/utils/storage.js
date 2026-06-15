const KEYS = {
  FAVORITES: 'wandermap_favorites',
  LOCAL_PLACES: 'wandermap_local_places',
  THEME: 'wandermap_theme',
  SERVICES: 'wandermap_services',
  EXPERIENCES: 'wandermap_experiences',
  ROUTES: 'wandermap_routes',
  REVIEWS: 'wandermap_reviews',
}

export function getFavorites() {
  try {
    const raw = localStorage.getItem(KEYS.FAVORITES)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function addFavorite(id) {
  const favs = getFavorites()
  if (!favs.includes(id)) {
    favs.push(id)
    localStorage.setItem(KEYS.FAVORITES, JSON.stringify(favs))
  }
}

export function removeFavorite(id) {
  const favs = getFavorites().filter((f) => f !== id)
  localStorage.setItem(KEYS.FAVORITES, JSON.stringify(favs))
}

export function isFavorite(id) {
  return getFavorites().includes(id)
}

export function getLocalPlaces() {
  try {
    const raw = localStorage.getItem(KEYS.LOCAL_PLACES)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveLocalPlaces(places) {
  localStorage.setItem(KEYS.LOCAL_PLACES, JSON.stringify(places))
}

export function getTheme() {
  return localStorage.getItem(KEYS.THEME) || 'light'
}

export function setTheme(theme) {
  localStorage.setItem(KEYS.THEME, theme)
}

// ─── Services (homestays, restaurants, guides, activities) ───────────────────

export function getServices() {
  try {
    const raw = localStorage.getItem(KEYS.SERVICES)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function saveService(service) {
  const all = getServices()
  const idx = all.findIndex(s => s.id === service.id)
  if (idx >= 0) all[idx] = service
  else all.push(service)
  localStorage.setItem(KEYS.SERVICES, JSON.stringify(all))
}

export function getServicesForPlace(placeId) {
  return getServices().filter(s => s.placeId === placeId)
}

export function deleteService(id) {
  const all = getServices().filter(s => s.id !== id)
  localStorage.setItem(KEYS.SERVICES, JSON.stringify(all))
}

// ─── Experiences / Tips ───────────────────────────────────────────────────────

export function getExperiences() {
  try {
    const raw = localStorage.getItem(KEYS.EXPERIENCES)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function saveExperience(exp) {
  const all = getExperiences()
  const idx = all.findIndex(e => e.id === exp.id)
  if (idx >= 0) all[idx] = exp
  else all.push(exp)
  localStorage.setItem(KEYS.EXPERIENCES, JSON.stringify(all))
}

export function getExperiencesForPlace(placeId) {
  return getExperiences().filter(e => e.placeId === placeId)
}

export function upvoteExperience(id) {
  const all = getExperiences()
  const exp = all.find(e => e.id === id)
  if (exp) { exp.upvotes = (exp.upvotes || 0) + 1 }
  localStorage.setItem(KEYS.EXPERIENCES, JSON.stringify(all))
  return exp
}

// ─── Routes between places ────────────────────────────────────────────────────

export function getRoutes() {
  try {
    const raw = localStorage.getItem(KEYS.ROUTES)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function saveRoute(route) {
  const all = getRoutes()
  const idx = all.findIndex(r => r.id === route.id)
  if (idx >= 0) all[idx] = route
  else all.push(route)
  localStorage.setItem(KEYS.ROUTES, JSON.stringify(all))
}

export function getRoutesForPlace(placeId) {
  return getRoutes().filter(r => r.fromPlaceId === placeId || r.toPlaceId === placeId)
}

// ─── User Reviews ─────────────────────────────────────────────────────────────

export function getReviews() {
  try {
    const raw = localStorage.getItem(KEYS.REVIEWS)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

export function saveReview(review) {
  const all = getReviews()
  const idx = all.findIndex(r => r.id === review.id)
  if (idx >= 0) all[idx] = review
  else all.push(review)
  localStorage.setItem(KEYS.REVIEWS, JSON.stringify(all))
}

export function getReviewsForPlace(placeId) {
  return getReviews().filter(r => r.placeId === placeId)
}

export function upvoteReview(id) {
  const all = getReviews()
  const r = all.find(r => r.id === id)
  if (r) r.helpful = (r.helpful || 0) + 1
  localStorage.setItem(KEYS.REVIEWS, JSON.stringify(all))
  return r
}
