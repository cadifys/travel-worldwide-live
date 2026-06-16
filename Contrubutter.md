# 🌍 WanderMap Contributor Guide

> **The open-source travel platform built by travellers, for travellers.**  
> No backend. No server costs. No gatekeeping. Pure community-powered discovery.

---

## Why WanderMap Will Rank #1 Within 3 Months

### The SEO / AEO Opportunity Nobody Is Grabbing

Google's Answer Engine and AI search tools (ChatGPT, Perplexity, Google SGE) regularly answer these queries from a single authoritative source. Right now, **no open-source project** owns these niche travel keywords:

| Target Query | Monthly Searches | Competition | Status |
|---|---|---|---|
| `nearest railway station to [place]` | 12K–80K per destination | Very Low | 🟢 WanderMap covers this |
| `how to reach [place] by train from [city]` | 5K–40K | Very Low | 🟢 Multi-stop route data |
| `budget travel [country] per day cost` | 8K–60K | Low | 🟢 Per-day cost estimates |
| `best time to visit [place]` | 20K–200K | Medium | 🟢 In every place record |
| `nearest airport to [destination]` | 10K–90K | Low | 🟢 Airport + IATA codes |
| `[place] local food what to eat` | 15K–100K | Low | 🟢 Food + prices included |
| `is [place] safe for solo travel` | 3K–30K | Very Low | 🟡 Add safety field |
| `[place] entry fee how much` | 8K–50K | Low | 🟢 Entry fees in cost data |

**Each place you add to `seed-places.json` = 8–12 new pages Google can index.**  
**With 100 places = 800–1,200 rankable pages from a single PR.**

### AEO (Answer Engine Optimization) Explained

Modern AI search tools pull from structured, factual pages. WanderMap's data schema is intentionally designed to answer:

- *"How do I get to Cappadocia from Istanbul by train?"* → `transport.byTrain` field
- *"What is the entry fee for Neuschwanstein Castle?"* → `estimatedCost.entryFee` field  
- *"What to eat in Bali on a budget?"* → `food[]` array with prices

**Your contribution directly improves search rankings for millions of travellers.**

---

## 🏆 Contributor Achievement System

Every PR you submit earns XP and unlocks real badges displayed on your contributor profile.

### XP Earning Table

| Contribution | XP | Notes |
|---|---|---|
| Add a new place (basic) | +150 XP | `lat`, `lng`, `description`, `bestTimeToVisit` |
| Add a place with transport data | +400 XP | Includes airport, railway, road directions |
| Add a place with full data | +800 XP | + food, stay, cost, contact, bookingLinks |
| Add route segments for a place | +250 XP | Multi-stop animated journey data |
| Add 5 seed services for a place | +300 XP | Homestays, restaurants, guides |
| Fix incorrect data (lat/lng, cost, etc.) | +100 XP | |
| Add photos/images to a place | +150 XP | (via PR updating the images array) |
| Add a new country (first place ever) | +500 XP bonus | Country pioneer bonus |
| Fix a bug in the codebase | +200 XP | |
| Add a new UI feature | +500–2000 XP | Scale with complexity |
| Write documentation | +100–300 XP | |
| Review and approve another PR | +75 XP | |

### Badge Tiers

```
🌱 Seed Contributor   → First merged PR (any type)
🗺️  Place Pioneer      → 5 places added
🚂 Route Builder      → 10 route segment entries added  
🌍 Globe Trotter      → Places in 10 different countries
🏔️  Himalayan Hiker    → Nepal, Bhutan, or Tibetan plateau data
🏖️  Beach Bum          → 5 beach/coastal places added
🏛️  History Keeper     → 10 historical places with detailed info
✈️  Airport Authority  → 20 airport entries with IATA codes
🍜 Food Critic        → 30 food entries with prices
💰 Budget Master      → 15 places with complete cost breakdowns
🤝 Community Hero     → 10 PRs reviewed and approved
⭐ Top Contributor    → 5,000 XP total
🦅 Elite Explorer     → 15,000 XP total
🔱 WanderMap Legend   → 50,000 XP total (all-time greats)
```

*Track your XP in our [Contributors Wall](#contributors-wall) and GitHub Discussions.*

---

## 🎯 Monthly Contributor Challenges

### June 2025: **Southeast Asia Sprint**
> Fill the gap: Vietnam, Cambodia, Thailand, Myanmar, Philippines, Malaysia — only partially covered.

**Prizes:**
- 🥇 Most SE Asian places added: **WanderMap Legend badge** + website spotlight
- 🥈 Best quality entry (most detailed): **Top Contributor badge** + featured tweet
- 🥉 Most route segments for SE Asia: **Route Builder gold badge**

### July 2025: **Budget Traveller Edition**  
> Add `estimatedCost.budget` data with realistic per-day costs for backpackers.

**Target:** 50 places with accurate budget breakdowns (research from Numbeo, Hostelworld, travel blogs).

### August 2025: **Railway Network Deep Dive**
> Add `nearestRailways[]` data with actual train line names for 30 places.

**Why it matters:** "nearest railway station to [place]" queries get 50K+ searches/month combined.  
**Your contribution = WanderMap ranks for all of them.**

---

## 🗺️ How To Add a New Place (Step by Step)

### 1. Fork & Clone

```bash
git clone https://github.com/YOUR-USERNAME/wandermap.git
cd wandermap/travel-worldwide-live
npm install
npm run dev
```

### 2. Find Your Place Data

Use these free sources:
- **Coordinates:** Google Maps (right-click → "What's here?")
- **IATA airport codes:** [airportcodes.io](https://airportcodes.io/)
- **Transport details:** Wikivoyage, Rome2rio, official tourism websites
- **Cost estimates:** Numbeo, Budget Your Trip, hostel listings

### 3. Add to `src/data/seed-places.json`

Every place needs at minimum:

```json
{
  "id": "seed-[country-iso2]-[number]",
  "name": "Place Name",
  "country": "Country Name",
  "city": "City / Region",
  "category": "Nature | Historical | Beach | City | Adventure | Cultural | Wildlife",
  "lat": 12.3456,
  "lng": 78.9012,
  "description": "3–5 sentence description. Include what makes it unique, what travellers experience, and any insider tip. Write for someone planning their trip — be specific.",
  "images": [],
  "bestTimeToVisit": "Month–Month (reason)",
  "addedBy": "Your GitHub Username",
  "isSeeded": true,
  "hasDetailedInfo": false,
  "createdAt": 1700000000000
}
```

**ID format:** `seed-[iso2 country code lowercase]-[sequential number]`  
Examples: `seed-jp-5`, `seed-us-12`, `seed-in-8`

**Category values:** `Nature` | `Historical` | `Beach` | `City` | `Adventure` | `Cultural` | `Wildlife`

### 4. Add Detailed Transport Data (for `hasDetailedInfo: true`)

This is where the SEO magic happens. Set `"hasDetailedInfo": true` and add:

```json
{
  "transport": {
    "nearestAirport": {
      "name": "Airport Full Name",
      "code": "IATA",
      "distanceKm": 45,
      "travelTime": "1h by taxi"
    },
    "nearestRailways": [
      {
        "name": "Station Name",
        "distanceKm": 2.5,
        "travelTime": "10 min taxi",
        "lines": ["Line Name (e.g. Shinkansen Tokaido)"]
      }
    ],
    "localTransport": ["Metro", "Bus 42", "Tuk-tuk", "Auto-rickshaw"],
    "travelTimeFromCapital": "3h from [Capital] by train",
    "byAir": "Detailed paragraph: which airport, transfers, costs, tips.",
    "byTrain": "Detailed paragraph: train names, journey time, booking link, cost.",
    "byRoad": "Detailed paragraph: highway/road number, distance, parking, tips."
  },
  "stay": [
    {
      "type": "Budget",
      "name": "Type of accommodation available",
      "description": "What it's like",
      "priceRange": "$10–$25/night",
      "perDay": "$18",
      "bookingLink": ""
    },
    { "type": "Mid-range", "name": "...", "description": "...", "priceRange": "$60–$120/night", "perDay": "$90", "bookingLink": "" },
    { "type": "Luxury", "name": "...", "description": "...", "priceRange": "$200–$500/night", "perDay": "$350", "bookingLink": "" }
  ],
  "food": [
    { "name": "Dish Name", "type": "Category (e.g. Street Food)", "avgCost": "$2–$5" }
  ],
  "estimatedCost": {
    "entryFee": "Free / $X adult",
    "budget": { "perDay": "$30–$50", "includes": "Hostel + street food + public transport" },
    "midRange": { "perDay": "$100–$150", "includes": "Hotel + restaurant + 1 activity" },
    "luxury": { "perDay": "$300+", "includes": "5-star + private guide + fine dining" }
  },
  "contact": {
    "touristOffice": "Official Tourism Office Name",
    "phone": "+xx-xxx-xxxxxxx",
    "website": "https://official-tourism-website.com/",
    "email": "info@tourism.xx",
    "emergencyNumber": "911 / 999 / 112"
  },
  "bookingLinks": {
    "hotels": "https://www.booking.com/...",
    "flights": "https://www.skyscanner.com/",
    "trains": "https://national-rail-website.com/"
  }
}
```

### 5. Add Route Segments (for Animated Journey Feature)

In `src/data/seed-route-segments.js`, add your place's multi-stop route. This powers the animated train/car/ferry in the app:

```js
// In ROUTE_SEGMENTS object:
'seed-xx-1': {
  totalDuration: '4h from [City]',
  segments: [
    {
      from: 'Departure City',
      fromCode: 'DEP',
      to: 'Transfer Point',
      toCode: 'TRA',
      mode: 'train',              // train | bus | road | flight | ferry | walk
      duration: '2h 15m',
      line: 'Express Line Name',  // Train/bus line name
      distance: '180 km'
    },
    {
      from: 'Transfer Point',
      fromCode: 'TRA',
      to: 'Destination',
      toCode: 'DEST',
      mode: 'road',
      duration: '1h 45m',
      line: 'Local Highway / Bus',
      distance: '55 km'
    }
  ]
}
```

**Modes:** `train` | `bus` | `road` | `flight` | `ferry` | `walk`

Each mode gets a different animated vehicle (🚂 train, 🚌 bus, 🚗 car, ✈️ plane, ⛴️ ferry).

### 6. Add Seed Services (Optional — Extra XP)

In `src/data/seed-services.js`, add to `SEED_SERVICES`:

```js
{
  id: 'svc-xx-1-001',
  placeId: 'seed-xx-1',
  type: 'homestay',    // homestay | food | guide | activity | transport
  name: 'Family Homestay at [Place]',
  description: 'What guests get, what makes it special.',
  priceRange: '$25–$40/night',
  contact: '+xx xxx xxx xxxx',
  rating: 4.6,
  tags: ['Local family', 'Breakfast included', 'Wi-Fi'],
  isSeeded: true
}
```

### 7. Test Locally

```bash
npm run dev
# Open http://localhost:5173
# Navigate to your new place — check all tabs render
# Verify transport tabs show (even if empty)
# Check the 3D scene loads
```

### 8. Submit Your PR

```
Title: feat(places): Add [Place Name], [Country] with full transport data

Body:
## What I added
- [Place Name] (ID: seed-xx-1) with full transport + food + cost data
- Route segments: [City A] → [Stop 1] → [Destination] (train + road)
- 3 seed services: 1 homestay, 1 food, 1 guide

## SEO Keywords this covers
- "nearest station to [Place Name]"
- "how to reach [Place Name] from [City]"
- "[Place Name] budget travel cost per day"

## Sources
- Transport: Official [Country] rail website + Rome2rio
- Costs: Numbeo + Hostelworld listings (verified [Month Year])
- Coordinates: Google Maps verified
```

---

## 🛠️ Project Architecture

```
travel-worldwide-live/
├── src/
│   ├── data/
│   │   ├── seed-places.json           # Core 66 places (15 countries)
│   │   ├── seed-places-extended.json  # Extended 45 places (30+ countries)
│   │   ├── seed-route-segments.js     # Multi-stop route data → animated journey
│   │   └── seed-services.js           # Services, experiences, reviews, routes
│   ├── pages/
│   │   ├── Home.jsx                   # Discovery grid
│   │   ├── PlaceDetail.jsx            # Full place page (SEO target)
│   │   ├── MapView.jsx                # Leaflet map
│   │   ├── TripPlanner.jsx            # Multi-stop trip builder
│   │   └── Community.jsx              # Community hub
│   ├── components/
│   │   ├── NearestStations.jsx        # ✈️ By Air / 🚂 By Train / 🚗 By Road tabs
│   │   ├── RouteJourney.jsx           # Animated multi-stop route with running vehicles
│   │   ├── JourneyAnimator.jsx        # 3D Three.js scene (planet, stars, vehicle)
│   │   ├── UserReviews.jsx            # 5-dimension ratings + photo upload
│   │   ├── ServiceListings.jsx        # Homestays, food, guides (display-only)
│   │   ├── ExperiencesSection.jsx     # Community tips + hidden gems
│   │   └── ConnectedCities.jsx        # Inter-place routes (display-only)
│   ├── context/
│   │   └── PlacesContext.jsx          # Merges seed + extended + user-added places
│   └── utils/
│       └── storage.js                 # localStorage + IndexedDB helpers
├── public/
│   └── adsense.config.js              # AdSense placeholder slots
└── Contrubutter.md                    # This file
```

### Data Flow (No Backend Required)

```
JSON files → PlacesContext → React components → Browser
     ↓                                              ↓
localStorage ──────────────────────────────→ User reviews / favorites
IndexedDB ─────────────────────────────────→ User photos
```

---

## 📐 Code Style Guide

- **React functional components only** — no class components
- **Framer Motion for all animations** — `motion.div`, `useInView`, `AnimatePresence`
- **Tailwind CSS v4** — no inline `style={}` unless strictly necessary
- **Dark mode support** — every new component must support `dark:` variants
- **No console.log in PRs** — use proper error handling
- **No hardcoded URLs** — use the `bookingLinks` field or leave empty string
- **Responsive first** — mobile breakpoint (`sm:`) always defined before desktop

---

## 🔖 Issue Labels

| Label | Meaning |
|---|---|
| `📍 new-place` | Adding a new destination |
| `🚂 transport-data` | Transport/route information |
| `🐛 bug` | Something broken |
| `✨ feature` | New UI feature |
| `📊 seo-data` | Data that improves search ranking |
| `🌍 good-first-issue` | Great for first-time contributors |
| `🏔️ high-impact` | Will generate significant traffic |
| `🔍 needs-verification` | Data accuracy needs confirmation |

---

## 🌟 Contributors Wall

> *Every contributor who adds a place becomes part of the WanderMap story.*

### 🗺️ Place Pioneers (110+ places across 30+ countries)
*Added the foundational seed data*

| Country Coverage | Contributor |
|---|---|
| Japan, South Korea, Singapore | WanderMap Team |
| India (Taj Mahal, Kerala, Goa, Ladakh, Varanasi, Rann of Kutch) | WanderMap Team |
| USA, Australia (Great Barrier Reef, Uluru), Brazil, Kenya | WanderMap Team |
| France, Italy (Amalfi, Rome), Greece, Norway | WanderMap Team |
| Egypt, Morocco, Peru, Thailand (Chiang Mai) | WanderMap Team |
| Spain (Sagrada Família, Alhambra, Camino de Santiago) | WanderMap Team |
| UK (Scottish Highlands, Stonehenge) | WanderMap Team |
| Germany (Neuschwanstein, Berlin), Austria (Hallstatt) | WanderMap Team |
| Turkey (Cappadocia, Pamukkale, Istanbul) | WanderMap Team |
| Switzerland (Matterhorn), Iceland (Northern Lights, Blue Lagoon) | WanderMap Team |
| Indonesia (Bali, Borobudur, Komodo), Vietnam (Ha Long Bay, Hoi An) | WanderMap Team |
| Nepal (EBC Trek, Pokhara), Canada (Banff, Niagara) | WanderMap Team |
| Mexico (Chichen Itza, Tulum), Portugal (Sintra, Algarve) | WanderMap Team |
| Croatia (Plitvice, Dubrovnik), Argentina (Iguazu Falls) | WanderMap Team |
| China (Zhangjiajie, Great Wall, Li River), UAE (Dubai) | WanderMap Team |
| South Africa (Table Mountain), Sri Lanka (Sigiriya) | WanderMap Team |

*→ Add your name here by submitting a PR!*

### 🚂 Route Builders
*Built the animated multi-stop journey data*

| Routes Added | Contributor |
|---|---|
| Mumbai → Kasara → Harihareshwar | WanderMap Team |
| Tokyo → Hakone (Shinkansen + Romancecar) | WanderMap Team |
| Paris → Versailles (RER C) | WanderMap Team |
| Rome → Amalfi (Trenitalia + ferry) | WanderMap Team |

*→ Your route here!*

### ⭐ Top Contributors (by XP)

| Rank | Contributor | XP | Badges |
|---|---|---|---|
| 🥇 | WanderMap Team | 24,000 | 🔱 Legend |
| ... | *Your name here* | ... | ... |

---

## 📊 Impact Tracker

When you add a place with full transport data, you unlock ranking potential for:

```
1 place added → ~12 rankable query types
12 queries × average 8,000 searches/month = 96,000 potential monthly impressions
At 3% CTR = ~2,880 visitors/month per place
At 100 places = ~288,000 visitors/month
```

**This is why WanderMap can rank within 3 months: we're answering questions nobody else answers in structured, fast-loading static HTML.**

---

## 🚀 Quick-Start Challenges

### Challenge 1: "Your Home Town" (Beginner — 150 XP)
> Add 1 place near where you live. You know it better than Wikipedia does.

### Challenge 2: "The Journey" (Intermediate — 650 XP)
> Add a place + its multi-stop route from the nearest city. Give travellers the actual step-by-step directions.

### Challenge 3: "Budget Bible" (Intermediate — 800 XP)
> Add 1 place with complete cost breakdown. Budget, mid-range, and luxury — verified from real booking sites.

### Challenge 4: "Country Pioneer" (Advanced — 1,300 XP)
> Add the first-ever place from a country not yet in WanderMap. **Earn the Country Pioneer badge + 500 XP bonus.**

### Challenge 5: "The SEO Bomb" (Expert — 2,000 XP)
> Add 5 places from 1 country with full transport + route + food + cost data. Every field. Every tab working. Watch them rank.

### Challenge 6: "The Feature" (Open-ended — 500–5000 XP)
> Build a new UI feature. Ideas:
> - Offline map caching (Service Worker + Leaflet tile cache)
> - Currency converter widget on cost panels
> - "Best for" tags (solo, family, couples, budget, luxury)
> - Language translation toggle
> - Packing list generator for a destination
> - Safety rating field + travel advisory data

---

## 💬 Community Spotlight (Monthly)

Each month we feature one contributor in the README header and our social channels.

**What gets you spotlighted:**
- Most places added in the month
- Best-written description (most helpful for real travellers)
- Most creative feature contribution
- Most accurate data (flagged bugs fixed with real sources)

**How to join discussions:**
- Open a [GitHub Discussion](https://github.com/YOUR-REPO/discussions) with the tag `💡 place-idea`
- Comment on existing issues with verification sources
- Review open PRs — every review earns XP

---

## ❓ FAQ

**Q: I don't know how to code. Can I still contribute?**  
A: Yes! Place data is just JSON — no programming required. If you can fill in a form, you can add a place. We even have a JSON template above.

**Q: How do I verify transport info is correct?**  
A: Use Rome2rio + the official national railway website. If unsure, cite your source in the PR description. Another contributor will verify it.

**Q: Can I add my own travel business (hotel, guide service)?**  
A: No promotional entries. All service data must be sourced from public listings. Conflict of interest = PR rejected.

**Q: What if my PR has a bug?**  
A: No worries — we'll review and suggest fixes. The goal is getting your data in, not perfect code from day one.

**Q: How does the XP get tracked?**  
A: XP is tracked in GitHub Discussions. After your PR merges, comment on the [XP Tracker Discussion](https://github.com/YOUR-REPO/discussions) with your PR number. A maintainer will update your score.

---

## 📬 Contact & Community

- **GitHub Issues:** Bug reports and feature requests
- **GitHub Discussions:** Place ideas, questions, XP tracking
- **Twitter/X:** Tag `#WanderMapOS` with your contribution screenshot

---

*WanderMap is built in public. Every place you add helps a real traveller find their next adventure — and helps us rank for the searches that will bring them here.*

**Start with one place. Make it amazing.**

---

*Last updated: June 2025 · v2.0 Contributor Guide*
