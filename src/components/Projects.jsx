import { useRef, useState } from 'react'
import { photo, projects, services } from '../content.js'
import { calm } from '../motion.js'
import Icon from './Icon.jsx'
import Lightbox from './Lightbox.jsx'
import { url } from '../base.js'

const nameOf = (id) => services.find((s) => s.id === id).name

// A sliding row of finished work; each card opens its photo.
export default function Projects({ pick }) {
  const rail = useRef(null)
  const [edge, setEdge] = useState('start')
  const [open, setOpen] = useState(null)

  const onScroll = () => {
    const r = rail.current
    setEdge(r.scrollLeft < 8 ? 'start' : r.scrollLeft > r.scrollWidth - r.clientWidth - 8 ? 'end' : '')
  }
  const slide = (dir) => {
    const r = rail.current
    const start = parseFloat(getComputedStyle(r).paddingLeft)
    const stops = [...r.children].map((c) => c.offsetLeft - start)
    const next = dir > 0 ? stops.find((x) => x > r.scrollLeft + 8) : stops.findLast((x) => x < r.scrollLeft - 8)
    r.scrollTo({ left: next ?? (dir > 0 ? r.scrollWidth : 0), behavior: calm() ? 'auto' : 'smooth' })
  }

  return (
    <>
      <section className="projects" id="projects">
        <div className="head" data-in>
          <h2>Our <span className="mark">projects</span></h2>
          <p className="lead">A look at the kind of work we do, inside and out.</p>
          <a className="more" href={url('/projects')}>See all projects<Icon name="arrow" /></a>
          <div className="arrows">
            <button aria-label="Previous projects" disabled={edge === 'start'} onClick={() => slide(-1)}><Icon name="arrow" /></button>
            <button aria-label="More projects" disabled={edge === 'end'} onClick={() => slide(1)}><Icon name="arrow" /></button>
          </div>
        </div>
        <div className="rail" ref={rail} onScroll={onScroll}>
          {projects.map((p, i) => (
            <button key={p.title} onClick={() => setOpen(i)}>
              <span className="project-photo">
                <img src={photo(p.image, 1200, 900)} alt={p.alt} loading="lazy" />
                {p.sample && <em>Sample project</em>}
                <span className="project-ask">View photo<Icon name="arrow" /></span>
              </span>
              <b>{p.title}</b>
              <span>{nameOf(p.service)}</span>
            </button>
          ))}
        </div>
      </section>
      <Lightbox list={projects} at={open} setAt={setOpen} pick={pick} to="#quote" />
    </>
  )
}
