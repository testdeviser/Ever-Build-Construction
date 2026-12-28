import { useEffect, useRef, useState } from 'react'
import { contact, photo, services } from '../content.js'
import { calm } from '../motion.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'

const HOLD = 6000

// Two headline lines and one background word per service
const slides = {
  building: ['More room,', 'without moving', 'Build'],
  kitchen: ['Kitchens made for', 'real mornings', 'Kitchen'],
  roof: ['A sound roof over', 'every room', 'Roof'],
  garden: ['Make the garden', 'your best room', 'Garden'],
  windows: ['Let the light in,', 'keep the cold out', 'Windows'],
  repairs: ['Small fixes,', 'sorted early', 'Repair'],
}

export default function Hero({ pick }) {
  const [at, setAt] = useState(0)
  const [auto, setAuto] = useState(false)
  const [rest, setRest] = useState(false)
  const box = useRef(null)
  const s = services[at]
  const [lineA, lineB, word] = slides[s.id]
  const go = (n) => { setAuto(false); setAt((n + services.length) % services.length) }

  useEffect(() => { setAuto(!calm()) }, [])
  useEffect(() => {
    if (!auto || rest) return
    const t = setTimeout(() => setAt((n) => (n + 1) % services.length), HOLD)
    return () => clearTimeout(t)
  }, [auto, rest, at])

  // The pointer lights up the grid and nudges the floating pieces
  const follow = (e) => {
    if (calm()) return
    const r = box.current.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    const st = box.current.style
    st.setProperty('--px', `${x}px`)
    st.setProperty('--py', `${y}px`)
    st.setProperty('--mx', (x / r.width - 0.5).toFixed(3))
    st.setProperty('--my', (y / r.height - 0.5).toFixed(3))
  }

  return (
    <section className="hero" id="top" ref={box} onPointerMove={follow}>
      <svg width="0" height="0" aria-hidden="true">
        <clipPath id="gable" clipPathUnits="objectBoundingBox">
          <path d="M.455 .014Q.5 -.012 .545 .014L.955 .245Q1 .272 1 .32V.955Q1 1 .95 1H.05Q0 1 0 .955V.32Q0 .272 .045 .245Z" />
        </clipPath>
      </svg>
      <div className="grid-light" aria-hidden="true" />
      <div className="ghost" key={word} aria-hidden="true">{word}</div>

      <div className="hero-main" onMouseEnter={() => setRest(true)} onMouseLeave={() => setRest(false)}>
        <div className="hero-copy">
          <div className="slide" key={s.id}>
            <h1><span>{lineA}</span> <span className="mark">{lineB}</span></h1>
            <p className="hero-text">{s.text}</p>
          </div>
          <div className="actions">
            <Button tone="lime" href="#quote" onClick={() => pick([s.id])}>Get a free quote</Button>
            <a className="call-link" href={contact.phoneHref}><span className="ring"><Icon name="phone" /></span><span>Talk to us<b>{contact.phone}</b></span></a>
          </div>
          <a className="trades" href="#services">
            <span>{services.map((x, i) => <i key={x.id} className={i === at ? 'on' : ''}><Icon name={x.id} /></i>)}</span>
            <span><b>Six services, one team</b>See everything we do</span>
          </a>
        </div>

        <div className="scene">
          <div className="gable">
            {services.map((x, i) => (
              <img key={x.id} className={i === at ? 'on' : ''} src={photo(x.image, 1200, 1300)} alt={i === at ? x.alt : ''} fetchPriority={i === 0 ? 'high' : 'low'} />
            ))}
          </div>
          <span className="float bubble" key={`b-${s.id}`} aria-hidden="true"><Icon name={s.id} /></span>
          <div className="float includes" key={s.id}>
            <b>What it covers</b>
            <ul>{s.items.map((t) => <li key={t}><Icon name="tick" />{t}</li>)}</ul>
          </div>
          <a className="float stamp" href="#services" aria-label="See all six services">
            <svg viewBox="0 0 140 140" aria-hidden="true">
              <path id="stamp-path" d="M70 70m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" fill="none" />
              <text><textPath href="#stamp-path" textLength="322">Build • Kitchens • Roofs • Gardens • Windows • Repairs • </textPath></text>
            </svg>
            <i><Icon name="arrow" /></i>
          </a>
        </div>
      </div>

      <div className="hero-foot">
        <div className="tabs" role="group" aria-label="Choose a service to preview">
          {services.map((x, i) => (
            <button key={x.id} aria-pressed={i === at} aria-label={x.name} onClick={() => go(i)}>
              {x.short}
              <i className={i === at ? (auto ? `run${rest ? ' hold' : ''}` : 'full') : ''} style={{ '--hold': `${HOLD}ms` }} />
            </button>
          ))}
        </div>
        <div className="arrows">
          <button aria-label="Previous service" onClick={() => go(at - 1)}><Icon name="arrow" /></button>
          <button aria-label="Next service" onClick={() => go(at + 1)}><Icon name="arrow" /></button>
        </div>
        <a className="corner" href="#process">
          <span className="badge"><Icon name="building" /></span>
          <span>Not sure where to start?<b>See how it works</b></span>
        </a>
      </div>
    </section>
  )
}
