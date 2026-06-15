import { Link } from 'react-router-dom'
import AdSlot from '../components/AdSlot'
import { ADSENSE_CONFIG } from '../config/adsense.config'

const TECH_STACK = [
  { name: 'React 19', desc: 'UI framework', icon: '⚛️' },
  { name: 'Vite', desc: 'Build tool', icon: '⚡' },
  { name: 'Tailwind CSS', desc: 'Styling', icon: '🎨' },
  { name: 'Leaflet / OSM', desc: 'Maps', icon: '🗺️' },
  { name: 'Framer Motion', desc: 'Animations', icon: '✨' },
  { name: 'IndexedDB (idb)', desc: 'Local image storage', icon: '💾' },
  { name: 'Supabase', desc: 'Backend — coming Phase 2', icon: '🔮' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 dark:from-primary/5 dark:via-secondary/5 dark:to-accent/5 py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-6xl mb-4">🗺️</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            WanderMap
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Discover, save, and share the world's most amazing places —
            community-powered and fully open source.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* What is WanderMap */}
        <section>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-4">
            What is WanderMap?
          </h2>
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              WanderMap is a free, open-source travel discovery app that helps you explore the
              world's most remarkable destinations. Browse 60+ curated places across 15 countries,
              view them on an interactive map, add your own discoveries, and build a personal
              collection of saved spots.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Unlike commercial travel apps, WanderMap stores your data locally in your browser —
              no account required, no tracking, no paywalls. In Phase 2, optional cloud sync via
              Supabase will let you share your additions with the community.
            </p>
          </div>
        </section>

        {/* How to contribute */}
        <section>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">
            How to Contribute
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <div className="text-3xl mb-3">📝</div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg mb-2">
                Path A — In-App Form
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                Use the "Add a Place" form to contribute a new destination. Fill in the details,
                drop a pin on the map, and upload photos. Your place is saved locally and will
                sync to the community database in Phase 2.
              </p>
              <Link
                to="/add"
                className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Add a Place →
              </Link>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
              <div className="text-3xl mb-3">🔧</div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg mb-2">
                Path B — GitHub PR
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                Edit <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-xs">src/data/seed-places.json</code> directly
                and open a Pull Request. Follow the JSON schema in CONTRIBUTING.md. All merged
                entries become part of the app for everyone.
              </p>
              <a
                href="https://github.com/wandermap/wandermap"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
              >
                View on GitHub →
              </a>
            </div>
          </div>
        </section>

        {/* Tech stack */}
        <section>
          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {TECH_STACK.map((tech) => (
              <div
                key={tech.name}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 text-center"
              >
                <div className="text-2xl mb-2">{tech.icon}</div>
                <div className="font-medium text-sm text-gray-900 dark:text-gray-100">{tech.name}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{tech.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Open source */}
        <section>
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/5 dark:to-secondary/5 rounded-2xl p-8 border border-primary/20 dark:border-primary/10 text-center">
            <div className="text-4xl mb-4">⭐</div>
            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Open Source — MIT License
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-lg mx-auto">
              WanderMap is free software. Fork it, extend it, self-host it, or contribute back.
              The MIT License means you can use it for any purpose.
            </p>
            <a
              href="https://github.com/wandermap/wandermap"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              ⭐ Star on GitHub
            </a>
          </div>
        </section>

        <AdSlot slotId={ADSENSE_CONFIG.slots.ABOUT} className="my-8" />
      </div>
    </div>
  )
}
