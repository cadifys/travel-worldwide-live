import L from 'leaflet'

const CATEGORY_EMOJIS = {
  Nature: '🌿',
  Historical: '🏛️',
  Beach: '🏖️',
  City: '🏙️',
  Food: '🍜',
  Adventure: '🧗',
  Cultural: '🎭',
  Wildlife: '🦁',
}

const CATEGORY_COLORS = {
  Nature: '#2A9D8F',
  Historical: '#8B5E3C',
  Beach: '#E8A838',
  City: '#6366F1',
  Food: '#E76F51',
  Adventure: '#EF4444',
  Cultural: '#A855F7',
  Wildlife: '#F59E0B',
}

export function getCategoryIcon(category) {
  const emoji = CATEGORY_EMOJIS[category] || '📍'
  const color = CATEGORY_COLORS[category] || '#E8A838'

  return L.divIcon({
    className: '',
    html: `
      <div style="
        background-color: ${color};
        width: 36px;
        height: 36px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <span style="
          transform: rotate(45deg);
          font-size: 16px;
          line-height: 1;
          display: block;
          margin-top: 2px;
        ">${emoji}</span>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  })
}
