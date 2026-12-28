import { useEffect } from 'react'

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Adds .seen to every [data-in] element the first time it enters the screen; runs again on each page.
export function useReveals(page) {
  useEffect(() => {
    const items = document.querySelectorAll('[data-in]')
    if (calm()) return
    document.documentElement.classList.add('motion')
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('seen')
        watch.unobserve(e.target)
      }
    }, { rootMargin: '0px' })
    items.forEach((i) => watch.observe(i))
    return () => { watch.disconnect(); document.documentElement.classList.remove('motion') }
  }, [page])
}
