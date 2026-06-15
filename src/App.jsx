import { BrowserRouter, Routes, Route } from 'react-router-dom'
import 'leaflet/dist/leaflet.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import MapView from './pages/MapView'
import AddPlace from './pages/AddPlace'
import Favorites from './pages/Favorites'
import About from './pages/About'
import PlaceDetail from './pages/PlaceDetail'
import TripPlanner from './pages/TripPlanner'
import Community from './pages/Community'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/add" element={<AddPlace />} />
            <Route path="/saved" element={<Favorites />} />
            <Route path="/about" element={<About />} />
            <Route path="/place/:id" element={<PlaceDetail />} />
            <Route path="/trip-planner" element={<TripPlanner />} />
            <Route path="/community" element={<Community />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
