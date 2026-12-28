import { useState } from 'react'
import { faqs, guides, photo } from '../content.js'
import { guideUrl } from '../routes.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import { url } from '../base.js'

// Questions on the left; the short answer, the detail and a next step on the right.
export default function Questions({ pick }) {
  const [at, setAt] = useState(0)
  const f = faqs[at]
  const hasGuide = f.guide !== undefined

  return (
    <section className="faq wrap" id="questions">
      <div className="head" data-in>
        <h2>Questions <span className="mark">homeowners ask</span></h2>
        <p className="lead">Planning rules differ across the UK, so check with your council before work starts.</p>
      </div>
      <div className="faq-grid" data-in>
        <div className="asks" role="group" aria-label="Choose a question">
          {faqs.map((x, i) => (
            <button key={x.q} aria-pressed={i === at} onClick={() => setAt(i)} style={{ order: i * 2 }}>{x.q}<Icon name="arrow" /></button>
          ))}
        </div>
        <div className="answer" style={{ order: at * 2 + 1 }}>
          <div className="answer-text" key={at} aria-live="polite">
            <strong>{f.short}</strong>
            <p>{f.a}</p>
            {hasGuide
              ? <Button tone="lime" href={url(guideUrl(guides[f.guide]))}>Read the full guide</Button>
              : <Button tone="lime" href="#quote" onClick={() => pick(f.pick ?? [])}>{f.next}</Button>}
          </div>
          <div className="answer-photo" aria-hidden="true">
            {faqs.map((x, i) => <img key={x.q} className={i === at ? 'on' : ''} src={photo(x.image, 640, 900)} alt="" loading="lazy" />)}
          </div>
        </div>
      </div>
    </section>
  )
}
