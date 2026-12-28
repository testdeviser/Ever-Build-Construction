import { useEffect, useRef } from 'react'
import { photo, services } from '../content.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import { url } from '../base.js'

// A large photo over the page. `at` is the open project's place in `list`, or null when closed.
// `to` is where "Ask for one like this" leads.
export default function Lightbox({ list, at, setAt, pick, to = '/contact' }) {
  const box = useRef(null)
  const open = at !== null
  const p = list[at ?? 0]
  const go = (n) => setAt((at + n + list.length) % list.length)
  const close = () => box.current.close()

  useEffect(() => { if (open) box.current.showModal() }, [open])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  return (
    <dialog className="lightbox" ref={box} aria-label="Project photo" onClose={() => setAt(null)} onKeyDown={onKeyDown} onClick={(e) => e.target === box.current && close()}>
      {open && (
        <figure>
          <div className="lightbox-photo">
            <img key={p.title} src={photo(p.image, 1800, 1200)} alt={p.alt} />
            {p.sample && <em>Sample project</em>}
            {list.length > 1 && (
              <div className="arrows">
                <button aria-label="Previous project" onClick={() => go(-1)}><Icon name="arrow" /></button>
                <button aria-label="Next project" onClick={() => go(1)}><Icon name="arrow" /></button>
              </div>
            )}
            <button className="lightbox-close" aria-label="Close photo" onClick={close} />
          </div>
          <figcaption>
            <div aria-live="polite"><b>{p.title}</b><span>{services.find((s) => s.id === p.service).name}</span></div>
            <small>{at + 1} of {list.length}</small>
            <Button href={url(to)} onClick={() => { pick([p.service]); close() }}>Ask for one like this</Button>
          </figcaption>
        </figure>
      )}
    </dialog>
  )
}
