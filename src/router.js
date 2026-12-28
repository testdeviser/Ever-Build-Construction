import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { base } from './base.js'

// The current page's path inside the site, whatever folder it is served from.
const here = () => window.location.pathname.slice(base.length).replace(/index\.html$/, '') || '/'

// Plain links (<a href="/about">) stay plain links; this swaps the page without a reload.
export function usePath() {
  const [path, setPath] = useState(here)

  useEffect(() => {
    const show = () => flushSync(() => setPath(here()))
    const onClick = (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest?.('a[href]')
      if (!a || a.target || a.origin !== window.location.origin) return
      const samePage = a.pathname === window.location.pathname
      if (samePage && a.hash) return
      e.preventDefault()
      if (samePage) {
        window.scrollTo({ top: 0 })
        return
      }
      window.history.pushState(null, '', a.pathname + a.hash)
      show()
      const target = a.hash && document.getElementById(a.hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'instant' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
      document.querySelector('main').focus({ preventScroll: true })
    }
    document.addEventListener('click', onClick)
    window.addEventListener('popstate', show)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('popstate', show)
    }
  }, [])

  return path
}
