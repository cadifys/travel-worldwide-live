// Route segments for each detailed place.
// Each entry describes the JOURNEY from the nearest major hub to the destination,
// broken into named stops with transport mode between them.
// Developers: add a new entry using the place's ID from seed-places.json.

export const ROUTE_SEGMENTS = {

  // ── Mount Fuji, Japan ─────────────────────────────────────────────────────
  'seed-jp-1': {
    totalDuration: '3h 30m from Tokyo',
    segments: [
      { from: 'Tokyo Shinjuku', fromCode: 'SJK', to: 'Shin-Fuji', toCode: 'SFJ', mode: 'train', duration: '1h 10m', line: 'Tokaido Shinkansen', distance: '122 km' },
      { from: 'Shin-Fuji', fromCode: 'SFJ', to: 'Fujinomiya 5th Station', mode: 'bus', duration: '50m', line: 'Fuji Kyuko Bus', distance: '32 km' },
    ],
  },

  // ── Colosseum, Rome, Italy ─────────────────────────────────────────────────
  'seed-it-1': {
    totalDuration: '35 min from airport',
    segments: [
      { from: 'Roma Fiumicino (FCO)', fromCode: 'FCO', to: 'Roma Termini', toCode: 'TRM', mode: 'train', duration: '32m', line: 'Leonardo Express', distance: '35 km' },
      { from: 'Roma Termini', fromCode: 'TRM', to: 'Colosseo Station', toCode: 'COL', mode: 'train', duration: '4m', line: 'Metro B', distance: '1.4 km' },
      { from: 'Colosseo Station', to: 'Colosseum', mode: 'walk', duration: '2m', distance: '0.2 km' },
    ],
  },

  // ── Eiffel Tower, Paris, France ────────────────────────────────────────────
  'seed-fr-1': {
    totalDuration: '50 min from CDG',
    segments: [
      { from: 'Charles de Gaulle (CDG)', fromCode: 'CDG', to: 'Gare du Nord', toCode: 'GDN', mode: 'train', duration: '35m', line: 'RER B', distance: '35 km' },
      { from: 'Gare du Nord', fromCode: 'GDN', to: 'Trocadéro', toCode: 'TRO', mode: 'train', duration: '13m', line: 'Metro Line 6', distance: '4 km' },
      { from: 'Trocadéro', to: 'Eiffel Tower', mode: 'walk', duration: '5m', distance: '0.5 km' },
    ],
  },

  // ── Taj Mahal, Agra, India ─────────────────────────────────────────────────
  'seed-in-1': {
    totalDuration: '2h from New Delhi',
    segments: [
      { from: 'New Delhi', fromCode: 'NDLS', to: 'Agra Cantt', toCode: 'AGC', mode: 'train', duration: '1h 40m', line: 'Gatimaan Express (12049)', distance: '195 km' },
      { from: 'Agra Cantt', fromCode: 'AGC', to: 'Agra Fort', toCode: 'AF', mode: 'train', duration: '5m', line: 'Local Train', distance: '3 km' },
      { from: 'Agra Fort', to: 'Taj Mahal East Gate', mode: 'road', duration: '10m', via: 'E-rickshaw / Auto', distance: '1.5 km' },
    ],
  },

  // ── Machu Picchu, Peru ─────────────────────────────────────────────────────
  'seed-pe-1': {
    totalDuration: '5h 30m from Cusco',
    segments: [
      { from: 'Cusco (CUZ)', fromCode: 'CUZ', to: 'Ollantaytambo', toCode: 'OLL', mode: 'bus', duration: '1h 45m', line: 'Shared Bus / Taxi', distance: '72 km' },
      { from: 'Ollantaytambo', fromCode: 'OLL', to: 'Aguas Calientes', toCode: 'AGC', mode: 'train', duration: '1h 30m', line: 'Peru Rail Vistadome', distance: '60 km' },
      { from: 'Aguas Calientes', to: 'Machu Picchu', mode: 'bus', duration: '25m', line: 'Consettur Bus', distance: '8 km' },
    ],
  },

  // ── Great Pyramid of Giza, Egypt ───────────────────────────────────────────
  'seed-eg-1': {
    totalDuration: '50 min from Cairo',
    segments: [
      { from: 'Cairo Int\'l (CAI)', fromCode: 'CAI', to: 'Ramses Square', toCode: 'RAM', mode: 'bus', duration: '40m', line: 'Airport Bus 356', distance: '22 km' },
      { from: 'Ramses Square', to: 'Giza Pyramids', mode: 'road', duration: '35m', via: 'Taxi / Cairo Metro + walk', distance: '14 km' },
    ],
  },

  // ── Grand Canyon, USA ──────────────────────────────────────────────────────
  'seed-us-1': {
    totalDuration: '4h from Phoenix',
    segments: [
      { from: 'Phoenix Sky Harbor (PHX)', fromCode: 'PHX', to: 'Flagstaff', toCode: 'FLG', mode: 'bus', duration: '2h 30m', line: 'Groome/Arizona Shuttle', distance: '230 km' },
      { from: 'Flagstaff', fromCode: 'FLG', to: 'Grand Canyon Visitor Center', mode: 'bus', duration: '1h 20m', line: 'Arizona Shuttle', distance: '88 km' },
    ],
  },

  // ── Christ the Redeemer, Rio, Brazil ───────────────────────────────────────
  'seed-br-3': {
    totalDuration: '1h 30m from airport',
    segments: [
      { from: 'Galeão Int\'l (GIG)', fromCode: 'GIG', to: 'Cinelândia', toCode: 'CIN', mode: 'bus', duration: '50m', line: 'BRT Transcarioca', distance: '40 km' },
      { from: 'Cinelândia', fromCode: 'CIN', to: 'Cosme Velho', toCode: 'CSV', mode: 'train', duration: '15m', line: 'Metro Line 1 + Bus', distance: '5 km' },
      { from: 'Cosme Velho', to: 'Christ the Redeemer', mode: 'train', duration: '20m', line: 'Corcovado Cog Railway', distance: '3.8 km' },
    ],
  },

  // ── Masai Mara, Kenya ──────────────────────────────────────────────────────
  'seed-ke-1': {
    totalDuration: '6h from Nairobi',
    segments: [
      { from: 'Jomo Kenyatta (NBO)', fromCode: 'NBO', to: 'Nairobi CBD', toCode: 'NBI', mode: 'bus', duration: '1h', line: 'Airport Shuttle', distance: '18 km' },
      { from: 'Nairobi CBD', fromCode: 'NBI', to: 'Narok Town', toCode: 'NRK', mode: 'bus', duration: '2h 30m', line: 'Shared Matatu', distance: '150 km' },
      { from: 'Narok Town', to: 'Masai Mara Gate', mode: 'road', duration: '2h', via: '4WD Safari Vehicle', distance: '75 km' },
    ],
  },

  // ── Great Barrier Reef, Cairns, Australia ──────────────────────────────────
  'seed-au-1': {
    totalDuration: '1h from Cairns airport',
    segments: [
      { from: 'Cairns Int\'l (CNS)', fromCode: 'CNS', to: 'Cairns City Marina', toCode: 'CCM', mode: 'bus', duration: '20m', line: 'Taxi / Airport Bus', distance: '8 km' },
      { from: 'Cairns City Marina', to: 'Great Barrier Reef', mode: 'ferry', duration: '2h', line: 'Reef Fleet Boat', distance: '65 km' },
    ],
  },

  // ── Santorini, Greece ──────────────────────────────────────────────────────
  'seed-gr-2': {
    totalDuration: '9h from Athens (ferry)',
    segments: [
      { from: 'Athens (ATH)', fromCode: 'ATH', to: 'Piraeus Port', toCode: 'PIR', mode: 'train', duration: '30m', line: 'Metro Line 1', distance: '12 km' },
      { from: 'Piraeus Port', fromCode: 'PIR', to: 'Thira (Santorini)', toCode: 'JTR', mode: 'ferry', duration: '8h', line: 'Blue Star Ferries / SeaJets', distance: '260 km' },
      { from: 'Athinios Port', to: 'Fira (Oia)', mode: 'bus', duration: '20m', line: 'KTEL Bus', distance: '14 km' },
    ],
  },

  // ── Queenstown, New Zealand ────────────────────────────────────────────────
  'seed-nz-4': {
    totalDuration: '20 min from airport',
    segments: [
      { from: 'Queenstown (ZQN)', fromCode: 'ZQN', to: 'Queenstown City Centre', mode: 'bus', duration: '15m', line: 'Orbus 1', distance: '8 km' },
      { from: 'City Centre', to: 'Remarkables Ski Area', mode: 'bus', duration: '35m', line: 'Ski Bus (seasonal)', distance: '22 km' },
    ],
  },

  // ── Geirangerfjord, Norway ─────────────────────────────────────────────────
  'seed-no-1': {
    totalDuration: '3h from Ålesund',
    segments: [
      { from: 'Ålesund (AES)', fromCode: 'AES', to: 'Stranda', toCode: 'STR', mode: 'bus', duration: '1h 30m', line: 'Nettbuss 640', distance: '75 km' },
      { from: 'Stranda', toCode: 'STR', to: 'Geiranger', mode: 'ferry', duration: '1h 15m', line: 'Fjord1 Ferry', distance: '22 km' },
    ],
  },

  // ── Phi Phi Islands, Thailand ──────────────────────────────────────────────
  'seed-th-2': {
    totalDuration: '2h from Krabi',
    segments: [
      { from: 'Krabi Int\'l (KBV)', fromCode: 'KBV', to: 'Krabi Town Pier', toCode: 'KTP', mode: 'bus', duration: '40m', line: 'Airport Shuttle', distance: '35 km' },
      { from: 'Krabi Town Pier', to: 'Phi Phi Don Island', mode: 'ferry', duration: '1h 30m', line: 'Ferry / Speedboat', distance: '45 km' },
    ],
  },
}
