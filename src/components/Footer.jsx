import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🗺️</span>
              <span className="font-display text-lg font-bold text-gray-900 dark:text-white">
                WanderMap
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Discover, save, and share the world's most amazing travel destinations.
              Community-powered, open source.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 uppercase tracking-wide">
              Explore
            </h4>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Discover' },
                { to: '/map', label: 'Map View' },
                { to: '/add', label: 'Add a Place' },
                { to: '/saved', label: 'Saved Places' },
                { to: '/about', label: 'About' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Open source */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3 uppercase tracking-wide">
              Open Source
            </h4>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
              WanderMap is MIT licensed and open to contributions.
            </p>
            <a
              href="https://github.com/wandermap/wandermap"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <span>⭐</span> GitHub Repository
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400 dark:text-gray-500">
          <p>© {year} WanderMap contributors. MIT License.</p>
          <p>Built with ❤️ using React, Vite, Tailwind & Leaflet</p>
        </div>
      </div>
    </footer>
  )
}
