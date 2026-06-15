import { useEffect, useRef } from 'react'
import { ADSENSE_CONFIG } from '../config/adsense.config'

export default function AdSlot({ slotId, className = '' }) {
  const adRef = useRef(null)

  useEffect(() => {
    if (ADSENSE_CONFIG.enabled && typeof window !== 'undefined') {
      try {
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      } catch {
        // AdSense not loaded
      }
    }
  }, [])

  if (!ADSENSE_CONFIG.enabled) {
    return (
      <div
        className={`flex items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50 min-h-[90px] ${className}`}
      >
        <span className="text-xs text-gray-400 dark:text-gray-500 select-none">
          Ad · {slotId}
        </span>
      </div>
    )
  }

  return (
    <div className={className}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CONFIG.PUBLISHER_ID}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}
