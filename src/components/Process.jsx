import { steps } from '../content.js'
import Icon from './Icon.jsx'

const sheets = [
  <div className="chat">
    <p>We would like the kitchen to open onto the garden.</p>
    <p className="us">Good idea. How do you use the room now?</p>
    <p>Mostly for family meals, but it is dark and cramped.</p>
  </div>,
  <div className="doc">
    <b>Your quote</b>
    {['Building work', 'Doors and glazing', 'Kitchen fitting', 'Patio'].map((t, i) => <p key={t}>{t}<i style={{ width: 92 - i * 14 }} /></p>)}
    <p className="total">Total, in writing<Icon name="tick" /></p>
  </div>,
  <div className="doc">
    <b>This week</b>
    {[['Groundwork', 1], ['Walls and roof', 1], ['Wiring and pipes', 0.6], ['Finishing', 0]].map(([t, n]) => (
      <p key={t} className="bar">{t}<i><u style={{ width: `${n * 100}%` }} /></i></p>
    ))}
  </div>,
  <div className="doc">
    <b>Walk-round</b>
    {['Doors open and close', 'Taps, lights and sockets', 'Tiling and paint', 'Outside left tidy'].map((t) => <p key={t} className="check"><span><Icon name="tick" /></span>{t}</p>)}
  </div>,
]

// Cards stick and stack as you scroll.
export default function Process() {
  return (
    <section className="process" id="process">
      <div className="wrap">
        <div className="head" data-in>
          <h2>Four stages, no guessing</h2>
          <p className="lead">You know what happens next, and what you will have in your hands at the end of each stage.</p>
        </div>
        <ol>
          {steps.map((s, i) => (
            <li key={s.title} style={{ '--i': i }}>
              <strong aria-hidden="true">{i + 1}</strong>
              <div className="step-text">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="get"><Icon name="tick" />{s.get}</p>
              </div>
              <div className="sheet" aria-hidden="true">{sheets[i]}<small>Example</small></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
