import { useEffect, useRef, useState } from 'react'
import { photo, services } from '../content.js'
import { serviceUrl } from '../routes.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import { url } from '../base.js'

// What each photo shows: [label, x%, y%, label side]. Update these if a photo changes.
const spots = {
  building: [['Plastered wall', 19, 30, 'r'], ['Cut to size', 51, 67, 'l']],
  kitchen: [['Glazed wall units', 22, 30, 'r'], ['Tiled splashback', 63, 50, 'r'], ['New worktop', 30, 68, 'r']],
  roof: [['Ridge line', 80, 45, 'l'], ['Safety harness', 33, 39, 'l'], ['Roof covering', 82, 62, 'l']],
  garden: [['Patio doors', 54, 28, 'r'], ['Planting', 12, 47, 'r'], ['Level paving', 60, 71, 'r']],
  windows: [['Shaped to the roof', 60, 17, 'l'], ['Matching frames', 50, 43, 'r'], ['Plaster made good', 12, 60, 'r']],
  repairs: [['Sound timber', 14, 53, 'r'], ['Measured first', 51, 62, 'r']],
}

// Which service is often done at the same time
const pairs = { building: 'windows', kitchen: 'building', roof: 'repairs', garden: 'building', windows: 'repairs', repairs: 'roof' }
const byId = (id) => services.find((s) => s.id === id)

export default function Services({ picked, setPicked }) {
  const [{ at, was }, setView] = useState({ at: 0, was: 0 })
  const list = useRef(null)
  const panel = useRef(null)
  const now = services[at]
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const show = (i) => list.current.children[Math.max(0, Math.min(services.length - 1, i))].scrollIntoView()

  // How far the pinned panel has travelled past the list decides the live ticket
  useEffect(() => {
    const onScroll = () => {
      const l = list.current.getBoundingClientRect()
      const p = panel.current.getBoundingClientRect()
      const done = (p.top - l.top) / Math.max(1, l.height - p.height)
      const next = Math.max(0, Math.min(services.length - 1, Math.floor(done * services.length)))
      setView((v) => (v.at === next ? v : { at: next, was: v.at }))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="head" data-in>
          <h2>Six services, from <span className="mark">ridge tile to driveway</span></h2>
          <p className="lead">Scroll through each one. Add what you need and it goes straight into your quote request.</p>
        </div>

        <div className="svc">
          <div className="viewer" ref={panel}>
            <div className="viewer-top">
              <span className="badge"><Icon name={now.id} /></span>
              <b>Service {at + 1} of {services.length}</b>
              <div className="steps" aria-hidden="true">{services.map((s, i) => <i key={s.id} className={i === at ? 'on' : ''} />)}</div>
            </div>
            <div className="viewer-photo">
              <div className="cover">
                {services.map((s, i) => (
                  <img key={s.id} className={i === at ? 'on' : i === was ? 'was' : ''} src={photo(s.image, 1300, 1100)} alt={i === at ? s.alt : ''} loading="lazy" />
                ))}
                <div className="spots" key={now.id}>
                  {spots[now.id].map(([label, x, y, side], i) => (
                    <span key={label} className={`spot ${side}`} style={{ left: `${x}%`, top: `${y}%`, '--i': i }}><i /><b>{label}</b></span>
                  ))}
                </div>
              </div>
              <div className="viewer-name" key={now.id}>{now.name}</div>
            </div>
            <div className="viewer-foot">
              <p aria-live="polite">{picked.length ? <><b>{picked.length} {picked.length === 1 ? 'service' : 'services'}</b> in your quote</> : 'Nothing in your quote yet'}</p>
              {picked.length > 0 && <Button tone="lime" href="#quote">Finish quote</Button>}
              <div className="arrows">
                <button aria-label="Previous service" disabled={at === 0} onClick={() => show(at - 1)}><Icon name="arrow" /></button>
                <button aria-label="Next service" disabled={at === services.length - 1} onClick={() => show(at + 1)}><Icon name="arrow" /></button>
              </div>
            </div>
          </div>

          <div className="jobs-list" ref={list}>
            {services.map((s, i) => {
              const added = picked.includes(s.id)
              const pair = byId(pairs[s.id])
              return (
                <article className={`job${i === at ? ' live' : ''}${added ? ' added' : ''}`} key={s.id} id={s.id} style={{ '--i': i }}>
                  <img className="job-photo" src={photo(s.image, 900, 560)} alt="" loading="lazy" />
                  <div className="job-main">
                    <span className="job-icon"><Icon name={s.id} /></span>
                    <h3><a href={url(serviceUrl(s))}>{s.name}<Icon name="arrow" /></a></h3>
                    <p>{s.text}</p>
                    <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
                    {added && <span className="stamped" aria-hidden="true"><Icon name="tick" />Added</span>}
                  </div>
                  <div className="job-foot">
                    <a href={`#${pair.id}`}>Goes well with<b>{pair.name}</b></a>
                    <button aria-pressed={added} aria-label={`${added ? 'Remove' : 'Add'} ${s.name} ${added ? 'from' : 'to'} your quote`} onClick={() => toggle(s.id)}>
                      <span>{added ? 'Remove' : 'Add to quote'}</span><i />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
