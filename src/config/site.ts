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

// Home page projects: these always show, even when they aren't marked featured in admin.
export const ALWAYS_ON_HOME: string[] = ['EHCo'];

// These come first on the home page, in this order. Other featured projects follow.
export const HOME_ORDER: string[] = ['Spark', 'Trailguide', 'EHCo'];
