// The folder the site is served from, such as '' or '/design/ever-build-construction'.
// Worked out from this script's own address (one folder down), so one build runs anywhere.
const script = import.meta.url
export const base = new URL('..', script).pathname.replace(/\/$/, '')

// Adds that folder to a site path; '#quote', 'tel:' and the like pass through.
export const url = (to) => (to.startsWith('/') ? base + to : to)
