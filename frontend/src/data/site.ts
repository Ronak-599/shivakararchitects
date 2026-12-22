export const IMG = {
  a: '/assets/images/Image%202025-10-15%20at%201.15.52%20PM.jpeg',
  b: '/assets/images/SHALKE%20(1).jpg',
  c: '/assets/images/WhatsApp%20Image%202026-04-29%20at%202.24.33%20AM.jpeg',
  d: '/assets/images/1_DR.HardeDrawaing(Final).jpg',
  e: '/assets/images/karpe.jpg',
  f: '/assets/images/Pawar%20Brothers-Final.jpg.jpeg',
  g: '/assets/images/GS%20Final%20112.jpg.jpeg',
  h: '/assets/images/WhatsApp%20Image%202026-04-29%20at%2011.12.50%20AM.jpeg',
  i: '/assets/images/image.png',
  j: '/assets/images/image%20(1).png',
  k: '/assets/images/WhatsApp%20Image%202026-04-29%20at%2011.11.48%20AM.jpeg',
  l: '/assets/images/WhatsApp%20Image%202026-04-29%20at%2011.02.18%20AM.jpeg',
  m: '/assets/images/WhatsApp%20Image%202026-04-29%20at%2011.02.44%20AM.jpeg',
  n: '/assets/images/WhatsApp%20Image%202026-04-29%20at%2011.14.56%20AM.jpeg',
  o: '/assets/images/WhatsApp%20Image%202026-04-29%20at%2011.43.24%20AM.jpeg',
  p: '/assets/images/IMG-20240104-WA0066%20(1).jpg',
} as const;

export const FEATURED: readonly string[] = [
  'raigad-residency',
  // add 'ashtavinayak-school' and 'girgune-hospital' here once they exist in backend/src/data/projects.json
  'triplex-row-houses',
  'pawar-brothers-residence',
  'vijay-karpe-complex',
];

// "Current sites" on the home page (add 'dinesh-borker-bungalow', 'tejas-gore-bungalow' once they exist)
export const CURRENT_SITES: readonly string[] = [
  'gade-complex',
  'shelke-jr-residence',
  'jali-courtyard-residence',
];

export const SITE_URL =
  import.meta.env.VITE_SITE_URL || window.location.origin;
