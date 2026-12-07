// Personal details used across the site. Change them here instead of in each component.
export const SITE = {
  name: 'Rhenel Jhon Sajol',
  email: 'sajol.rhenel123@gmail.com',
  phone: '09536145105',
  location: 'Cagayan de Oro, Philippines',
  github: 'https://github.com/Tetsuuya',
  linkedin: 'https://www.linkedin.com/in/rhenel-jhon-sajol-360275324/',
  instagram: 'https://www.instagram.com/rhnl.s/',
} as const;

// Home page projects: featured ones come first, then the newest, until the grid is full.
export const HOME_PROJECTS = 6;

// These always count as featured, even when they aren't marked featured in admin.
export const ALWAYS_ON_HOME: string[] = ['EHCo'];

// These come before the others, in this order.
export const HOME_ORDER: string[] = ['Spark', 'Trailguide', 'EHCo'];

// One short line for each home page card. Projects not listed here show the first sentence from admin.
export const HOME_TEXT: Record<string, string> = {
  Trailguide: 'Chat assistant for USTP students and staff.',
  EHCo: 'Audio compressor using Huffman, DCT and RLE.',
  Spark: 'Anonymous voice chat with random people.',
  'Video Compressor - API': 'Compresses videos and hosts them on a CDN.',
  'Dubber (Video Dubbing API)': 'Dubs videos into other languages.',
  'Web Screen Capture - API': 'Records any website as a video.',
  'Hi-Lite Studio': 'Backend for a studio’s portfolio and bookings.',
  Librix: 'Online bookstore with Stripe payments.',
  Quantora: 'Inventory system connected to Shopify.',
  USAD: 'AI traffic management using a camera.',
  'VoiceLogger Bot': 'Logs voice notes to Google Sheets.',
  Nava: 'Simple note-taking app.',
  Kangina: 'Backend for an online restaurant.',
};
