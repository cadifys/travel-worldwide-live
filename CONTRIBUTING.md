# Contributing to WanderMap

Thank you for helping make WanderMap better! There are two ways to contribute places, plus code contributions.

## Path A — Add a place in-app

1. Open WanderMap in your browser
2. Click **Add a Place** in the navigation
3. Fill in the 3-step form (Basic Info → Location → Photos)
4. Submit — your place is saved locally in your browser
5. In Phase 2, you'll be able to publish it to the community database

This path requires no coding and no GitHub account.

## Path B — Edit seed-places.json (GitHub PR)

This adds your place permanently to the app for all users.

### Steps

1. Fork the repository on GitHub
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/wandermap.git`
3. Open `src/data/seed-places.json`
4. Add a new entry following this exact schema:

```json
{
  "id": "seed-xx-N",
  "name": "Place Name",
  "country": "Country Name",
  "city": "City or Region",
  "category": "Nature",
  "description": "Two to three sentences describing the place. Make it genuinely useful for a traveler. Include highlights, practical notes, or what makes it unique.",
  "lat": 0.0000,
  "lng": 0.0000,
  "images": [],
  "bestTimeToVisit": "Month–Month",
  "addedBy": "Your GitHub username",
  "isSeeded": true,
  "createdAt": 1700000000000
}
```

**ID format:** `seed-[ISO2-lowercase]-[number]` e.g. `seed-jp-6`

**Valid categories:** `Nature` | `Historical` | `Beach` | `City` | `Food` | `Adventure` | `Cultural` | `Wildlife`

**Coordinates:** Use real coordinates (Google Maps, OpenStreetMap, or `latlong.net`)

5. Run `npm run dev` to test your change locally
6. Open a Pull Request with a clear title like `Add: [Place Name], [Country]`

## PR Guidelines

- One place per PR is preferred (easier to review)
- Descriptions must be 2–3 sentences, genuinely useful for travelers
- Do not include affiliate links or promotional content
- Images are not included in seed data — leave `images: []`
- Coordinates must be accurate (within ~500m of the actual location)

## Code Contributions

- Open an issue first for large features or breaking changes
- Follow the existing code style (no config files — just match surrounding code)
- Components go in `src/components/`, pages in `src/pages/`
- Use Tailwind utility classes; avoid inline styles except for Leaflet map heights
- Use framer-motion for animations
- Dark mode: always add `dark:` variants for backgrounds, text, and borders

## Code Style

- React functional components only
- Tailwind for all styling
- No CSS modules or styled-components
- Keep components small and focused
- Export default at the bottom of each file

## Questions?

Open a GitHub Discussion or an Issue — we're happy to help!
