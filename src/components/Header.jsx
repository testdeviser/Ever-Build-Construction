import { useEffect, useRef, useState } from 'react'
import { contact } from '../content.js'
import { nav } from '../routes.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import { url } from '../base.js'

// One bar for every screen; below 1200px the links fold into a menu (see responsive.css).
export default function Header({ now, path }) {
  const [open, setOpen] = useState(false)
  const bar = useRef(null)
  const toggle = useRef(null)
  const quote = now.page === 'home' || now.page === 'contact' ? '#quote' : '/contact'
  const current = (href) => (now.path === href ? 'page' : href !== '/' && now.path?.startsWith(`${href}/`) ? 'true' : undefined)

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (!bar.current.contains(e.target)) setOpen(false) }
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current.focus()
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="top" ref={bar}>
      <a href={url('/')} aria-label="Ever Build Construction, home"><Logo /></a>
      <div className={`menu${open ? ' open' : ''}`} id="menu" onClick={(e) => e.target.closest('a') && setOpen(false)}>
        <nav aria-label="Main">
          {nav.map(([href, text]) => <a key={href} href={url(href)} aria-current={current(href)}>{text}</a>)}
        </nav>
        <div className="menu-more"><Button href={url(quote)}>Get a free quote</Button></div>
      </div>
      <a className="call-link" href={contact.phoneHref} aria-label={`Talk to us, ${contact.phone}`}><span className="ring"><Icon name="phone" /></span><span>Talk to us<b>{contact.phone}</b></span></a>
      <Button href={url(quote)}>Get a free quote</Button>
      <button className="menu-button" ref={toggle} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /></button>
    </header>
  )
}
