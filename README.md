# WanderMap

> Discover, save, and share the world's most amazing travel destinations.

WanderMap is a free, open-source travel discovery app built with React, Vite, and Leaflet. Browse 60+ curated places across 15 countries, explore them on an interactive map, add your own discoveries, and build a personal list of saved spots — no account required.

![WanderMap Screenshot](screenshot.png)
<!-- Replace with actual screenshot after first run -->

## Features

- **60+ curated destinations** across 15 countries with real coordinates and travel tips
- **Interactive world map** with clustered pins and category icons (powered by Leaflet + OpenStreetMap)
- **Search & filter** by country, category, or keyword
- **Add your own places** with a 3-step form, location picker, and photo upload
- **Save favourites** — stored locally in your browser, no account needed
- **Dark mode** — fully themed, persisted to localStorage
- **Image compression** — photos auto-compressed to ≤500KB via browser-image-compression
- **AdSense ready** — drop in your publisher ID to monetise
- **Open source** — MIT licensed, contributions welcome

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Build tool |
| Tailwind CSS v4 | Styling |
| react-router-dom v7 | Routing |
| Leaflet + react-leaflet | Maps |
| leaflet.markercluster | Map clustering |
| Framer Motion | Animations |
| idb (IndexedDB) | Local image storage |
| browser-image-compression | Client-side image optimisation |
| Supabase *(Phase 2)* | Cloud sync & community database |

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install

```bash
git clone https://github.com/wandermap/wandermap.git
cd wandermap
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/wandermap/wandermap)

Or manually:

```bash
npm install -g vercel
vercel
```

## AdSense Setup

1. Get approved at [Google AdSense](https://www.google.com/adsense/)
2. Open `src/config/adsense.config.js`
3. Replace `REPLACE_ME` values:

```js
export const ADSENSE_CONFIG = {
  PUBLISHER_ID: 'ca-pub-XXXXXXXXXXXXXXXX',  // <- your publisher ID
  slots: {
    HOME_FEED: '1234567890',    // <- your slot ID for home feed
    PLACE_DETAIL: '0987654321', // <- your slot ID for place detail
  },
  enabled: true,  // <- set to true
}
```

4. Add the AdSense script to `index.html`:

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
```

## Supabase Setup (Phase 2)

Phase 2 will add community sync so user-added places can be shared globally.

1. Create a project at [supabase.com](https://supabase.com)
2. Copy your project URL and anon key
3. Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

4. Fill in your credentials:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Contributing

Contributions are welcome! There are two ways:

1. **In-app form**: Use the "Add a Place" feature in the app
2. **GitHub PR**: Edit `src/data/seed-places.json` directly

See [CONTRIBUTING.md](CONTRIBUTING.md) for full guidelines.

## License

MIT License — see [LICENSE](LICENSE) for details.

---

Built with love by the WanderMap community. Star the repo if you find it useful!
