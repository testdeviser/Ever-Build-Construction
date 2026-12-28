import { useState } from 'react'
import Cta from '../components/Cta.jsx'
import Icon from '../components/Icon.jsx'
import Lightbox from '../components/Lightbox.jsx'
import PageHead from '../components/PageHead.jsx'
import { photo, projects, services } from '../content.js'

const nameOf = (id) => services.find((s) => s.id === id).name

export default function Projects({ pick }) {
  const [only, setOnly] = useState('')
  const [open, setOpen] = useState(null)
  const shown = only ? projects.filter((p) => p.service === only) : projects

  return (
    <>
      <PageHead
        trail={[[null, 'Projects']]}
        lines={['Our', 'projects']}
        text="A look at the kind of work we do, inside and out. See something close to your own plans? Ask us for one like it."
      >
        <div className="chips" role="group" aria-label="Filter projects">
          <button aria-pressed={!only} onClick={() => setOnly('')}>All</button>
          {services.map((s) => <button key={s.id} aria-pressed={only === s.id} onClick={() => setOnly(s.id)}><Icon name={s.id} />{s.short}</button>)}
        </div>
      </PageHead>

      <section className="wrap" aria-label="Projects">
        <p className="hidden" role="status">{shown.length} projects shown</p>
        <div className={`works${only ? ' few' : ''}`} key={only}>
          {shown.map((p, i) => (
            <button key={p.title} onClick={() => setOpen(i)}>
              <span className="project-photo">
                <img src={photo(p.image, 1200, 800)} alt={p.alt} loading="lazy" />
                {p.sample && <em>Sample project</em>}
                <span className="project-ask">View photo<Icon name="arrow" /></span>
              </span>
              <b>{p.title}</b>
              <span>{nameOf(p.service)}</span>
            </button>
          ))}
        </div>
      </section>
      <Lightbox list={shown} at={open} setAt={setOpen} pick={pick} />
      <Cta />
    </>
  )
}
