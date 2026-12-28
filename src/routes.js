import { guides, services } from './content.js'

const brand = 'Ever Build Construction'

export const nav = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/projects', 'Projects'],
  ['/blog', 'Blog'],
  ['/contact', 'Contact us'],
]

export const serviceUrl = (s) => `/services/${s.slug}`
export const guideUrl = (g) => `/blog/${g.slug}`

// Every page with its browser title and search description. The build also writes one HTML file per page from this list.
export const pages = [
  { path: '/', page: 'home', title: `${brand} | Building and home improvement, UK`, text: 'Building and renovations, kitchens and bathrooms, roofing and lofts, gardens and driveways, windows, repairs and maintenance for UK homes.' },
  { path: '/about', page: 'about', title: `About us | ${brand}`, text: 'One team for building, kitchens, roofs, gardens, windows and repairs. See how we work, from the first talk to the final walk-round.' },
  { path: '/services', page: 'services', title: `Our services | ${brand}`, text: 'Six home improvement services from one team, from extensions and kitchens to roofs, driveways, windows and repairs.' },
  ...services.map((s) => ({ path: serviceUrl(s), page: 'service', item: s, title: `${s.name} | ${brand}`, text: s.text })),
  { path: '/projects', page: 'projects', title: `Our projects | ${brand}`, text: 'A look at the kind of building and home improvement work we do, inside and out.' },
  { path: '/blog', page: 'blog', title: `Blog and home guides | ${brand}`, text: 'Short, plain guides to planning permission, kitchens, roofs and front gardens for homeowners.' },
  ...guides.map((g) => ({ path: guideUrl(g), page: 'guide', item: g, title: `${g.title} | ${brand}`, text: g.intro })),
  { path: '/contact', page: 'contact', title: `Contact us | ${brand}`, text: 'Ask for a free quote or talk your project through with Ever Build Construction.' },
]

export const missing = { page: 'missing', title: `Page not found | ${brand}`, text: '' }
export const find = (path) => pages.find((p) => p.path === (path.replace(/\/+$/, '') || '/')) ?? missing
