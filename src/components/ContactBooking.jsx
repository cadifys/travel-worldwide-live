import { motion } from 'framer-motion'

export default function ContactBooking({ place }) {
  const contact = place?.contact
  const bookingLinks = place?.bookingLinks

  if (!contact && !bookingLinks) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {/* Contact Card */}
      {contact && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <span>📞</span> Contact & Info
          </h3>
          <div className="space-y-3">
            {contact.touristOffice && (
              <div className="flex items-start gap-3 text-sm">
                <span className="text-lg leading-none mt-0.5">🏛️</span>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Tourist Office</div>
                  <div className="text-gray-700 dark:text-gray-200 font-medium">{contact.touristOffice}</div>
                </div>
              </div>
            )}
            {contact.phone && (
              <div className="flex items-start gap-3 text-sm">
                <span className="text-lg leading-none mt-0.5">📞</span>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Phone</div>
                  <a href={`tel:${contact.phone}`} className="text-primary font-medium hover:underline">
                    {contact.phone}
                  </a>
                </div>
              </div>
            )}
            {contact.website && (
              <div className="flex items-start gap-3 text-sm">
                <span className="text-lg leading-none mt-0.5">🌐</span>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Official Website</div>
                  <a
                    href={contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium hover:underline break-all"
                  >
                    {contact.website.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </div>
            )}
            {contact.email && (
              <div className="flex items-start gap-3 text-sm">
                <span className="text-lg leading-none mt-0.5">✉️</span>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Email</div>
                  <a href={`mailto:${contact.email}`} className="text-primary font-medium hover:underline">
                    {contact.email}
                  </a>
                </div>
              </div>
            )}
            {contact.emergencyNumber && (
              <div className="flex items-start gap-3 text-sm">
                <span className="text-lg leading-none mt-0.5">🚨</span>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">Emergency</div>
                  <span className="text-red-600 dark:text-red-400 font-medium">{contact.emergencyNumber}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Booking Card */}
      {bookingLinks && (
        <div className="bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-2xl border border-primary/20 dark:border-primary/20 p-5">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <span>🎟️</span> Book Your Trip
          </h3>
          <div className="space-y-3">
            {bookingLinks.flights && (
              <motion.a
                href={bookingLinks.flights}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, boxShadow: '0 4px 20px rgba(232,168,56,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-xl px-4 py-3 border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-primary transition-colors cursor-pointer"
              >
                <span className="text-xl">✈️</span>
                <div>
                  <div className="font-semibold">Find Flights</div>
                  <div className="text-xs text-gray-400">Search on Google Flights</div>
                </div>
                <span className="ml-auto text-gray-400">↗</span>
              </motion.a>
            )}
            {bookingLinks.trains && (
              <motion.a
                href={bookingLinks.trains}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, boxShadow: '0 4px 20px rgba(42,157,143,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-xl px-4 py-3 border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-secondary transition-colors cursor-pointer"
              >
                <span className="text-xl">🚂</span>
                <div>
                  <div className="font-semibold">Book Trains</div>
                  <div className="text-xs text-gray-400">Rail passes & tickets</div>
                </div>
                <span className="ml-auto text-gray-400">↗</span>
              </motion.a>
            )}
            {bookingLinks.hotels && (
              <motion.a
                href={bookingLinks.hotels}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, boxShadow: '0 4px 20px rgba(231,111,81,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-xl px-4 py-3 border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-accent transition-colors cursor-pointer"
              >
                <span className="text-xl">🏨</span>
                <div>
                  <div className="font-semibold">Find Hotels</div>
                  <div className="text-xs text-gray-400">Search on Booking.com</div>
                </div>
                <span className="ml-auto text-gray-400">↗</span>
              </motion.a>
            )}
          </div>
        </div>
      )}
    </motion.div>
  )
}
