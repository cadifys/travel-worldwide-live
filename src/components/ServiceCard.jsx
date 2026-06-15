import { motion } from 'framer-motion'

const TYPE_META = {
  homestay:  { icon: '🏡', label: 'Homestay',   color: '#E8A838' },
  restaurant:{ icon: '🍽️', label: 'Restaurant', color: '#E76F51' },
  guide:     { icon: '🧭', label: 'Tour Guide', color: '#2A9D8F' },
  activity:  { icon: '🏄', label: 'Activity',   color: '#6366f1' },
  transport: { icon: '🚌', label: 'Transport',  color: '#10b981' },
  shop:      { icon: '🛍️', label: 'Shop',       color: '#f59e0b' },
  wellness:  { icon: '🧘', label: 'Wellness',   color: '#ec4899' },
}

export default function ServiceCard({ service, compact = false }) {
  const meta = TYPE_META[service.type] || TYPE_META.activity

  if (compact) {
    return (
      <motion.div
        whileHover={{ y: -3, boxShadow: `0 8px 32px ${meta.color}22` }}
        className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 flex gap-3"
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: `${meta.color}20` }}
        >
          {meta.icon}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-semibold text-sm text-gray-900 dark:text-white truncate">{service.name}</h4>
            {service.verifiedOwner && (
              <span className="text-xs px-1.5 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 flex-shrink-0">✓ Owner</span>
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">{service.description}</p>
          <p className="text-xs font-semibold mt-1" style={{ color: meta.color }}>{service.priceRange}</p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: `0 16px 48px ${meta.color}22` }}
      className="rounded-3xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden"
    >
      {/* Header strip */}
      <div className="h-2" style={{ background: meta.color }} />

      <div className="p-5">
        {/* Type + verified badge */}
        <div className="flex items-start justify-between mb-3">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ background: `${meta.color}20`, color: meta.color }}
          >
            {meta.icon} {meta.label}
          </span>
          {service.verifiedOwner && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
              ✓ Verified Owner
            </span>
          )}
        </div>

        {/* Name */}
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-1">
          {service.name}
        </h3>

        {/* Price */}
        <p className="text-sm font-semibold mb-3" style={{ color: meta.color }}>
          {service.priceRange}
        </p>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
          {service.description}
        </p>

        {/* Amenities */}
        {service.amenities?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {service.amenities.map((a) => (
              <span
                key={a}
                className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
              >
                {a}
              </span>
            ))}
          </div>
        )}

        {/* Address */}
        {service.address && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 flex items-start gap-1">
            <span>📍</span> {service.address}
          </p>
        )}

        {/* Contact */}
        <div className="border-t border-gray-100 dark:border-gray-700 pt-3 flex flex-wrap gap-3">
          {service.contact?.phone && (
            <a
              href={`tel:${service.contact.phone}`}
              className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
            >
              📞 {service.contact.phone}
            </a>
          )}
          {service.contact?.whatsapp && (
            <a
              href={`https://wa.me/${service.contact.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-green-600 hover:text-green-500 transition-colors"
            >
              💬 WhatsApp
            </a>
          )}
          {service.contact?.email && (
            <a
              href={`mailto:${service.contact.email}`}
              className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
            >
              ✉️ Email
            </a>
          )}
          {service.contact?.website && (
            <a
              href={service.contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline"
            >
              🌐 Website ↗
            </a>
          )}
        </div>

        {/* Added by */}
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-3">
          Added by {service.addedBy} · {service.upvotes} found this helpful
        </p>
      </div>
    </motion.div>
  )
}
