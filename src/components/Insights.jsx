import { guides } from '../content.js'
import GuideCard from './GuideCard.jsx'

export default function Insights() {
  return (
    <section className="insights wrap" id="insights">
      <div className="head" data-in>
        <h2>Read up before <span className="mark">you build</span></h2>
        <p className="lead">Short, plain guides to the questions that come up before most jobs.</p>
      </div>
      <div className="guides">{guides.map((g, i) => <GuideCard key={g.slug} guide={g} i={i} />)}</div>
    </section>
  )
}
