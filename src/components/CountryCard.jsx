import { motion } from 'framer-motion'

export default function CountryCard({ country, placeCount, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(0,0,0,0.12)' }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="w-full text-left bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-sm hover:border-primary/30 transition-colors group"
    >
      <div className="text-4xl mb-3">{country.flag}</div>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-base leading-tight">
          {country.name}
        </h3>
        <span className="flex-shrink-0 bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full">
          {placeCount}
        </span>
      </div>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
        {country.description}
      </p>
    </motion.button>
  )
}
