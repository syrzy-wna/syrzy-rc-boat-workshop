export const COLLECTIONS = [
  { id: 'all', label: 'All Boats', count: 3 },
  { id: 'warisan', label: 'Terengganu Warisan', count: 2 },
  { id: 'f1', label: 'F1 Amerika', count: 1 },
  { id: 'workshop23', label: 'Workshop 23', count: 0 }
];

export const SHOP_PACKS = [
  {
    id: 'kolek-single',
    name: 'Kolek Lincang Single',
    price: 12,
    tag: 'Starter Plan Pack',
    boatCount: '1 Boat',
    previewPhoto: './photos/kolek-lincang.jpg',
    description: '80cm Terengganu Kolek Lincang · 26 A4 1:1 sheets · Laser SVG & DXF · RC + Static modes.',
    unlocksBoatIds: ['kolek-lincang'],
    featured: false
  },
  {
    id: 'warisan-8',
    name: 'Warisan 8 Boats',
    price: 49,
    tag: 'Terengganu Collection',
    boatCount: '8 Boats',
    previewPhoto: './photos/payang.jpg',
    description: 'Full Terengganu maritime fleet including Kolek Lincang & Payang (2 prototype boats active now).',
    unlocksBoatIds: ['kolek-lincang', 'payang'],
    featured: false
  },
  {
    id: 'f1-8',
    name: 'F1 Amerika 8 Boats',
    price: 49,
    tag: 'High-Speed Racing',
    boatCount: '8 Boats',
    previewPhoto: './photos/liberty.jpg',
    description: 'American F1 tunnel, vee & hydro fleet including Liberty F1 #1 (prototype boat active now).',
    unlocksBoatIds: ['liberty'],
    featured: false
  },
  {
    id: 'workshop-23',
    name: 'Workshop 23 Boats',
    price: 59,
    tag: 'Scale Utility & Patrol',
    boatCount: '23 Boats',
    previewPhoto: './photos/payang.jpg',
    description: '23 workshop patrol, tug, trawler & workboat plans (full fleet rolling out after 3-boat prototype).',
    unlocksBoatIds: [],
    featured: false
  },
  {
    id: 'mega-39',
    name: 'MEGA Bundle 39 Boats',
    price: 79,
    tag: 'All 3 Collections · Save 54%',
    boatCount: '39 Boats',
    previewPhoto: './photos/liberty.jpg',
    description: 'Unlocks every boat across Terengganu Warisan, F1 Amerika & Workshop 23 — all 3 prototype boats open immediately.',
    unlocksBoatIds: ['kolek-lincang', 'payang', 'liberty'],
    featured: true,
    badge: 'Best Value'
  }
];
