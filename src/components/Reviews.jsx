import { useState } from 'react'
import { photo, reviews, services } from '../content.js'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'

const of = (id) => services.find((s) => s.id === id)

function Keys() {
  return (
    <svg className="keys" viewBox="0 0 130 190" aria-hidden="true">
      <circle cx="66" cy="66" r="17" fill="none" stroke="#8b9a91" strokeWidth="5" />
      <g fill="#c9d4cd" stroke="#0c2219" strokeWidth="3" strokeLinejoin="round">
        <path transform="rotate(38 66 66)" d="M60 56V22H50V12H60V6H72V56A15 15 0 1 1 60 56Z" />
        <path transform="rotate(-24 66 66)" d="M60 56V6H72V14H82V24H72V56A15 15 0 1 1 60 56Z" />
      </g>
      <g transform="rotate(12 66 82)">
        <path d="M66 80 98 104V170Q98 180 88 180H44Q34 180 34 170V104Z" fill="#174c37" stroke="#0c2219" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="66" cy="99" r="6" fill="#d8f53d" />
        <path d="M52 122H80V129H52ZM52 136H72V143H52ZM52 150H80V157H52Z" fill="#fff" />
      </g>
    </svg>
  )
}

// A sign-off sheet on a clipboard, one page per customer.
export default function Reviews() {
  const [at, setAt] = useState(0)
  const r = reviews[at]
  const s = of(r.service)
  const go = (n) => setAt((n + reviews.length) % reviews.length)

  return (
    <section className="reviews" id="reviews">
      <div className="reviews-grid">
        <div data-in>
          <h2>The last page is always <span className="mark">yours to sign</span></h2>
          <p className="lead">Every job ends with a walk-round together.</p>
          <div className="signers" role="group" aria-label="Choose a review">
            {reviews.map((x, i) => (
              <button key={x.service} aria-pressed={i === at} onClick={() => setAt(i)}>
                <i><Icon name={x.service} /></i>
                <b>{of(x.service).name}</b>
              </button>
            ))}
          </div>
        </div>

        <div className="board">
          <div className="board-back">
            <i className="clip" aria-hidden="true" />
            <i className="page under-2" /><i className="page under-1" />
            <figure className="page" key={at} aria-live="polite">
              <div className="snap"><img src={photo(s.image, 420, 420)} alt={s.alt} /></div>
              <div className="page-head"><Logo /><p>Job sign-off, sheet <b>{at + 1}</b> of {reviews.length}</p></div>
              <div className="stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, i) => <svg key={i} viewBox="0 0 24 24" className={i < r.stars ? 'on' : ''}><path d="m12 2 3 6.600 7.200.8-5.400 4.900 1.500 7.100L12 17.800 5.700 21.400l1.500-7.100L1.800 9.400 9 8.600Z" /></svg>)}
              </div>
              <blockquote>{r.quote}</blockquote>
              <ul>{r.ticks.map((t, i) => <li key={t} style={{ '--i': i }}><span><Icon name="tick" /></span>{t}</li>)}</ul>
              <figcaption>
                <div>
                  <span className="sign">Customer signature</span>
                  <b>{r.name}</b>{r.place}
                </div>
                <span className="rubber">{r.sample ? 'Sample review' : 'Signed off'}</span>
              </figcaption>
            </figure>
          </div>
          <button className="turn prev" aria-label="Previous review" onClick={() => go(at - 1)}><Icon name="arrow" /></button>
          <button className="turn next" aria-label="Next review" onClick={() => go(at + 1)}><Icon name="arrow" /></button>
          <Keys />
        </div>
      </div>
    </section>
  )
}
